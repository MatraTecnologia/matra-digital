// Kiwify: OAuth (client_credentials), vendas, webhook com assinatura HMAC-SHA1 e registro do webhook.
// Contrato conferido em docs.kiwify.com.br (oauth, sales/list, sales/single, webhooks/create, webhooks/receiving).
import { createHmac } from 'node:crypto';
import { db, kvGet, kvSet, HttpError, audit } from './db';
import { safeEq } from './auth';
import { getSecret } from './secrets';

const BASE = 'https://public-api.kiwify.com/v1';
export const kiwifyConfigured = () => !!(process.env.KIWIFY_CLIENT_ID && process.env.KIWIFY_CLIENT_SECRET && process.env.KIWIFY_ACCOUNT_ID);
export const WEBHOOK_TRIGGERS = ['compra_aprovada', 'compra_recusada', 'compra_reembolsada', 'chargeback', 'pix_gerado', 'boleto_gerado'];

async function token(): Promise<string> {
  const cached = await kvGet<{ token: string; exp: number }>('kiwify_token');
  if (cached && cached.exp > Date.now() + 60_000) return cached.token;
  if (!kiwifyConfigured()) throw new HttpError(503, 'Kiwify não configurada (KIWIFY_CLIENT_ID, KIWIFY_CLIENT_SECRET, KIWIFY_ACCOUNT_ID)');
  const r = await fetch(`${BASE}/oauth/token`, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: process.env.KIWIFY_CLIENT_ID!, client_secret: process.env.KIWIFY_CLIENT_SECRET! }) });
  const j: any = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) throw new HttpError(502, `Kiwify OAuth falhou: ${j.message ?? r.status}`);
  const ttl = Number(j.expires_in) || 86400;
  await kvSet('kiwify_token', { token: j.access_token, exp: Date.now() + ttl * 1000 });
  return j.access_token;
}
export async function kfetch(path: string, init: RequestInit = {}, retry = true): Promise<any> {
  const r = await fetch(`${BASE}${path}`, { ...init, headers: { ...(init.headers ?? {}), authorization: `Bearer ${await token()}`, 'x-kiwify-account-id': process.env.KIWIFY_ACCOUNT_ID!, accept: 'application/json', ...(init.body ? { 'content-type': 'application/json' } : {}) } });
  if (r.status === 401 && retry) { await kvSet('kiwify_token', { token: '', exp: 0 }); return kfetch(path, init, false); }
  const j: any = await r.json().catch(() => ({}));
  if (!r.ok) throw new HttpError(r.status === 429 ? 429 : 502, `Kiwify ${path}: ${j.message ?? j.error ?? r.status}`);
  return j;
}

// Valores monetários: inteiros. A Kiwify não documenta a unidade; padrão centavos, ajustável por KIWIFY_AMOUNT_UNIT=reais.
const cents = (v: unknown): number | null => {
  if (v == null || v === '') return null;
  const n = Number(v); if (!Number.isFinite(n)) return null;
  return process.env.KIWIFY_AMOUNT_UNIT === 'reais' ? Math.round(n * 100) : Math.round(n);
};
const ts = (v: unknown) => (v ? new Date(String(v).replace(' ', 'T')).toISOString() : null);

export type NormOrder = {
  order_id: string; parent_order_id: string | null; status: string; product_id: string | null; product_name: string | null;
  created_at: string | null; approved_at: string | null; refunded_at: string | null; net_cents: number | null; gross_cents: number | null; fee_cents: number | null;
  payment_method: string | null; utm_source: string | null; utm_medium: string | null; utm_campaign: string | null; utm_content: string | null; utm_term: string | null; src: string | null; sck: string | null;
  buyer_city: string | null; buyer_state: string | null; buyer_country: string | null;
};
/** Aceita o item de /sales (API) ou o corpo do webhook. Dados pessoais do comprador não são copiados para colunas. */
export function normalizeSale(s: any): NormOrder | null {
  const id = s?.id ?? s?.order_id; if (!id) return null;
  const t = s.tracking ?? s.TrackingParameters ?? {};
  const pay = s.payment ?? {};
  const com = s.Commissions ?? {};
  // Na listagem da API o net_amount do topo pode vir 0 enquanto payment.net_amount traz o valor: o detalhado vale mais.
  const net = cents(pay.net_amount ?? com.my_commission ?? s.net_amount);
  const gross = cents(pay.charge_amount ?? com.charge_amount ?? s.charge_amount);
  const fee = cents(pay.fee);
  // Só a localização aproximada do comprador (cidade, UF, país) para o mapa ao vivo; nome, e-mail, documento e endereço não são lidos.
  const cu = s.customer ?? s.Customer ?? {}; const ad = cu.address ?? {};
  const loc = (v: unknown, max: number) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : null);
  return {
    order_id: String(id), parent_order_id: s.parent_order_id ?? s.parent_order ?? null, status: String(s.status ?? s.order_status ?? 'desconhecido'),
    product_id: s.product?.id ?? s.Product?.product_id ?? null, product_name: s.product?.name ?? s.Product?.product_name ?? null,
    created_at: ts(s.created_at), approved_at: ts(s.approved_date), refunded_at: ts(s.refunded_at),
    net_cents: net, gross_cents: gross, fee_cents: fee ?? (gross != null && net != null ? gross - net : null), payment_method: s.payment_method ?? null,
    utm_source: t.utm_source ?? null, utm_medium: t.utm_medium ?? null, utm_campaign: t.utm_campaign ?? null, utm_content: t.utm_content ?? null, utm_term: t.utm_term ?? null, src: t.src ?? null, sck: t.sck ?? null,
    buyer_city: loc(ad.city ?? cu.city, 80), buyer_state: loc(ad.state ?? cu.state, 40), buyer_country: loc(cu.country ?? ad.country, 40),
  };
}
/** Remove dados pessoais antes de guardar o bruto. */
function scrub(s: any) { const c = structuredClone(s ?? {}); delete c.customer; delete c.Customer; delete c.card_last_digits; delete c.card_last4digits; if (c.affiliate_commission) delete c.affiliate_commission.email; return c; }

export async function upsertOrder(o: NormOrder, source: 'api' | 'webhook', raw: any) {
  await db()(`insert into orders (order_id, parent_order_id, status, product_id, product_name, created_at, approved_at, refunded_at, net_cents, gross_cents, fee_cents, payment_method, utm_source, utm_medium, utm_campaign, utm_content, utm_term, src, sck, source, raw, buyer_city, buyer_state, buyer_country, updated_at)
    values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24, now())
    on conflict (order_id) do update set parent_order_id = coalesce(excluded.parent_order_id, orders.parent_order_id), status = excluded.status,
      product_id = coalesce(excluded.product_id, orders.product_id), product_name = coalesce(excluded.product_name, orders.product_name),
      created_at = coalesce(orders.created_at, excluded.created_at), approved_at = coalesce(excluded.approved_at, orders.approved_at), refunded_at = coalesce(excluded.refunded_at, orders.refunded_at),
      net_cents = coalesce(excluded.net_cents, orders.net_cents), gross_cents = coalesce(excluded.gross_cents, orders.gross_cents), fee_cents = coalesce(excluded.fee_cents, orders.fee_cents),
      payment_method = coalesce(excluded.payment_method, orders.payment_method), utm_source = coalesce(excluded.utm_source, orders.utm_source), utm_medium = coalesce(excluded.utm_medium, orders.utm_medium),
      utm_campaign = coalesce(excluded.utm_campaign, orders.utm_campaign), utm_content = coalesce(excluded.utm_content, orders.utm_content), utm_term = coalesce(excluded.utm_term, orders.utm_term),
      src = coalesce(excluded.src, orders.src), sck = coalesce(excluded.sck, orders.sck), source = case when excluded.source = 'api' then 'api' else orders.source end, raw = excluded.raw,
      buyer_city = coalesce(excluded.buyer_city, orders.buyer_city), buyer_state = coalesce(excluded.buyer_state, orders.buyer_state), buyer_country = coalesce(excluded.buyer_country, orders.buyer_country), updated_at = now()`,
    [o.order_id, o.parent_order_id, o.status, o.product_id, o.product_name, o.created_at, o.approved_at, o.refunded_at, o.net_cents, o.gross_cents, o.fee_cents, o.payment_method, o.utm_source, o.utm_medium, o.utm_campaign, o.utm_content, o.utm_term, o.src, o.sck, source, JSON.stringify(scrub(raw)), o.buyer_city, o.buyer_state, o.buyer_country]);
  if (o.product_id) await db()('insert into products (id, name) values ($1, $2) on conflict (id) do update set name = coalesce(excluded.name, products.name), updated_at = now()', [o.product_id, o.product_name ?? o.product_id]);
}

const day = (d: Date) => d.toISOString().slice(0, 10);
/** Teste de leitura: token + uma página de vendas dos últimos 30 dias, sem gravar nada. */
export async function testKiwify() {
  await kvSet('kiwify_token', { token: '', exp: 0 });
  const qs = new URLSearchParams({ start_date: day(new Date(Date.now() - 30 * 864e5)), end_date: day(new Date()), page_size: '1', page_number: '1' });
  const j = await kfetch(`/sales?${qs}`);
  return { vendas30d: Number(j.pagination?.count ?? (j.data ?? j.sales ?? []).length) };
}
/** Busca vendas por janela (máx. 90 dias por chamada) e grava. Idempotente por order_id. */
export async function syncSales(days = 7) {
  // end_date da Kiwify não inclui o próprio dia: pede até amanhã para trazer as vendas de hoje.
  const end = new Date(Date.now() + 864e5); const start = new Date(Date.now() - Math.min(days, 89) * 864e5);
  let page = 1, total = 0, pages = 0;
  for (; pages < 50; pages++, page++) {
    const qs = new URLSearchParams({ start_date: day(start), end_date: day(end), page_size: '100', page_number: String(page), view_full_sale_details: 'true' });
    const j = await kfetch(`/sales?${qs}`);
    const rows: any[] = j.data ?? j.sales ?? j.results ?? [];
    for (const s of rows) { const o = normalizeSale(s); if (o) { await upsertOrder(o, 'api', s); total++; } }
    const count = Number(j.pagination?.count ?? 0), size = Number(j.pagination?.page_size ?? 100);
    if (!rows.length || (count && page * size >= count)) break;
  }
  await kvSet('kiwify_last_sync', { at: new Date().toISOString(), days, total });
  return { vendas: total, paginas: pages + 1, de: day(start), ate: day(end) };
}

export async function verifySignature(raw: string, signature: string | null) {
  const tokenW = await getSecret('KIWIFY_WEBHOOK_TOKEN');
  if (!tokenW || !signature) return false;
  const want = createHmac('sha1', tokenW).update(raw, 'utf8').digest('hex');
  return safeEq(want, signature.toLowerCase());
}
export async function handleWebhook(req: Request) {
  const raw = await req.text();
  const sig = new URL(req.url).searchParams.get('signature');
  const ok = await verifySignature(raw, sig);
  let body: any = null; try { body = JSON.parse(raw); } catch { /* corpo inválido */ }
  await db()('insert into order_events (order_id, event_type, status, signature_ok, raw) values ($1,$2,$3,$4,$5)', [body?.order_id ?? null, body?.webhook_event_type ?? null, body?.order_status ?? null, ok, JSON.stringify(scrub(body))]);
  if (!ok) throw new HttpError(401, 'Assinatura inválida');
  if (!body?.order_id) return { recebido: true, ignorado: 'sem order_id' };
  // A API é a fonte da verdade; o webhook só dispara a atualização. Sem credenciais da API, usa o corpo do webhook.
  if (kiwifyConfigured()) {
    try { const s = await kfetch(`/sales/${encodeURIComponent(body.order_id)}`); const o = normalizeSale(s); if (o) { await upsertOrder(o, 'api', s); return { recebido: true, fonte: 'api' }; } } catch { /* cai para o corpo */ }
  }
  const o = normalizeSale(body); if (o) await upsertOrder(o, 'webhook', body);
  return { recebido: true, fonte: 'webhook' };
}

export async function registerWebhook(origin: string, author: string) {
  const url = `${origin}/api/webhooks/kiwify`;
  const list = await kfetch('/webhooks');
  const items: any[] = list.data ?? list.webhooks ?? (Array.isArray(list) ? list : []);
  const body = { name: 'Matra Digital', url, products: 'all', triggers: WEBHOOK_TRIGGERS, token: await getSecret('KIWIFY_WEBHOOK_TOKEN') };
  const existing = items.find(w => w.url === url);
  const res = existing ? await kfetch(`/webhooks/${existing.id}`, { method: 'PUT', body: JSON.stringify(body) }) : await kfetch('/webhooks', { method: 'POST', body: JSON.stringify(body) });
  await kvSet('kiwify_webhook', { id: res.id ?? existing?.id, url, at: new Date().toISOString() });
  await audit(author, existing ? 'Atualizar webhook Kiwify' : 'Registrar webhook Kiwify', url, '', '', WEBHOOK_TRIGGERS.join(','), 'Real');
  return { id: res.id ?? existing?.id, url, atualizado: !!existing };
}
