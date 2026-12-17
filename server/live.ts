// Painel ao vivo: visitantes do GA4 (tempo real), pedidos de hoje da Kiwify e gasto de mídia de hoje da Meta.
import { db, kvGet, kvSet, runSync } from './db';
import { kiwifyConfigured, syncSales } from './kiwify';
import { metaConfigured, syncInsights } from './meta';
import { gaConfigured, gaLive, gaProperties, type GaLive } from './ga4';
import { geocodeBuyer } from './geo';
import { loadScope } from './scope';
import { spDate, mapStatus } from '../src/data/dataset';
import type { LiveSnapshot, LiveOrder } from '../src/lib/live';

const LIVE_TTL = 20_000, TODAY_TTL = 5 * 60_000;
/** Início do dia de hoje em São Paulo, em ISO (UTC). São Paulo não tem horário de verão desde 2019: UTC−3. */
export const spDayStart = (now = new Date()) => new Date(`${spDate(now.toISOString())}T00:00:00-03:00`).toISOString();
const ORGANIC = ['instagram', 'ig', 'tiktok', 'bio', 'organico', 'orgânico', 'youtube', 'stories'];
export const channelOf = (o: { utm_source: string | null; utm_medium: string | null; utm_content: string | null }) => {
  const s = (o.utm_source ?? '').toLowerCase(), m = (o.utm_medium ?? '').toLowerCase();
  if (m === 'pago' || m === 'paid' || m === 'cpc' || ['fb', 'facebook', 'meta', 'ig_ads'].includes(s) || /^\d{6,}$/.test(o.utm_content ?? '')) return 'pago';
  if (ORGANIC.includes(s) || m === 'organico' || m === 'social') return 'organico';
  return 'desconhecida';
};

async function gaCached(): Promise<(GaLive & { at: string; cached: boolean }) | null> {
  if (!gaConfigured()) return null;
  const now = Date.now();
  const hit = await kvGet<{ at: number; data: GaLive }>('ga4_live');
  if (hit && now - hit.at < LIVE_TTL) return { ...hit.data, at: new Date(hit.at).toISOString(), cached: true };
  const today = await kvGet<{ at: number; data: GaLive['today'] }>('ga4_today');
  const needToday = !today || now - today.at > TODAY_TTL;
  const data = await gaLive(fetch, { withToday: needToday });
  if (needToday && data.today && !data.errors.length) await kvSet('ga4_today', { at: now, data: data.today });
  else if (!needToday) data.today = today!.data;
  if (!data.errors.length || !hit) await kvSet('ga4_live', { at: now, data });
  return { ...data, at: new Date(now).toISOString(), cached: false };
}

/** Mantém o dia atualizado enquanto alguém olha o painel: Kiwify a cada 1 min (além do webhook, que é instantâneo) e mídia da Meta a cada 5 min. */
const REFRESH = { kiwify: 60_000, meta: 5 * 60_000 };
async function throttled(k: keyof typeof REFRESH, fn: () => Promise<unknown>) {
  const last = await kvGet<{ at: number }>(`live_refresh:${k}`);
  if (last && Date.now() - last.at < REFRESH[k]) return;
  await kvSet(`live_refresh:${k}`, { at: Date.now() });
  try { await fn(); } catch (e: any) { console.error('[live]', k, e?.message); }
}
export async function refreshIfStale() {
  const jobs: Promise<unknown>[] = [];
  if (kiwifyConfigured()) jobs.push(throttled('kiwify', () => runSync('kiwify', () => syncSales(1))));
  if (metaConfigured()) jobs.push(throttled('meta', () => runSync('meta', () => syncInsights(1))));
  await Promise.race([Promise.allSettled(jobs), new Promise(r => setTimeout(r, 20_000))]);
}

export async function liveSnapshot(now = new Date(), opts: { refresh?: boolean } = {}): Promise<LiveSnapshot> {
  if (opts.refresh) await refreshIfStale();
  const since = spDayStart(now), today = spDate(now.toISOString());
  const sc = await loadScope();
  const [rows, spend, metaLast, kLast] = await Promise.all([
    db()(`select order_id, parent_order_id, status, product_name, payment_method, created_at, approved_at, net_cents, utm_source, utm_medium, utm_content, buyer_city, buyer_state, buyer_country
          from orders where coalesce(approved_at, created_at) >= $1 and product_id = any($2) order by coalesce(approved_at, created_at) desc limit 500`, [since, sc.productIds]),
    db()(`select coalesce(sum(spend_cents),0)::int as spend from meta_insights where date = $1 and campaign_id = any($2)`, [today, sc.campaignIds]),
    kvGet<{ at: string }>('meta_last_sync'), kvGet<{ at: string }>('kiwify_last_sync'),
  ]);
  const iso = (v: any) => (v instanceof Date ? v.toISOString() : v ?? null);
  const orders: LiveOrder[] = rows.map((o: any): LiveOrder => {
    const st = mapStatus(o.status, o.payment_method);
    const g = geocodeBuyer(o.buyer_city, o.buyer_state, o.buyer_country);
    return { id: o.order_id, bump: !!o.parent_order_id, status: st, produto: o.product_name ?? 'Produto', em: iso(o.approved_at) ?? iso(o.created_at), liquido: st === 'aprovado' ? o.net_cents ?? 0 : 0,
      canal: channelOf(o) as LiveOrder['canal'], cidade: o.buyer_city, uf: o.buyer_state, lat: g?.lat ?? null, lon: g?.lon ?? null, precisao: g?.precision ?? null };
  });
  const ap = orders.filter(o => o.status === 'aprovado');
  const byHour = Array(24).fill(0).map((_, h) => ({ h, pedidos: 0, liquido: 0 }));
  for (const o of ap) { const h = Number(new Date(o.em!).toLocaleString('en-US', { timeZone: 'America/Sao_Paulo', hour: '2-digit', hourCycle: 'h23' })); if (byHour[h]) { byHour[h].pedidos += o.bump ? 0 : 1; byHour[h].liquido += o.liquido; } }
  let ga: Awaited<ReturnType<typeof gaCached>> = null, gaErro: string | null = null;
  try { ga = await gaCached(); } catch (e: any) { gaErro = e.message; }
  return {
    agora: now.toISOString(), hoje: today,
    kiwify: {
      liquido: ap.reduce((a, o) => a + o.liquido, 0), aprovados: ap.filter(o => !o.bump).length, bumps: ap.filter(o => o.bump).length,
      pendentes: orders.filter(o => o.status === 'pix_pendente' || o.status === 'boleto_gerado').length, reembolsos: orders.filter(o => o.status === 'reembolsado' || o.status === 'estornado').length,
      porCanal: (['pago', 'organico', 'desconhecida'] as const).map(c => ({ canal: c, pedidos: ap.filter(o => !o.bump && o.canal === c).length, liquido: ap.filter(o => o.canal === c).reduce((a, o) => a + o.liquido, 0) })),
      porHora: byHour, recentes: orders.slice(0, 40), ultimaSync: kLast?.at ?? null,
    },
    meta: { gastoHoje: Number(spend[0]?.spend ?? 0), ultimaSync: metaLast?.at ?? null },
    ga: ga ? { ...ga, configurado: true as const } : { configurado: false as const, propriedades: gaProperties().length },
    gaErro,
  };
}

/** Assinatura barata do que mudou: pedidos de hoje, última leitura da Meta e do GA4. */
async function fingerprint(since: string) {
  const [r] = await db()(`select (select count(*)::int from orders where coalesce(approved_at, created_at) >= $1) as n, (select updated_at from kv where k = 'scope_rev') as sc,
    (select max(updated_at) from orders) as m, (select updated_at from kv where k = 'meta_last_sync') as meta, (select updated_at from kv where k = 'ga4_live') as ga`, [since]);
  return JSON.stringify(r);
}
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));
/** Fluxo contínuo (Server-Sent Events): confere o banco a cada segundo e empurra o painel quando algo muda.
 *  Fecha sozinho antes do limite da função; o navegador reconecta em 1 s. */
export function liveStream(req: Request, opts: { maxMs?: number; tickMs?: number } = {}): Response {
  const enc = new TextEncoder(); const maxMs = opts.maxMs ?? 50_000, tickMs = opts.tickMs ?? 1000;
  let closed = false;
  const stream = new ReadableStream({
    async start(ctl) {
      const send = (ev: string, data: unknown) => { if (!closed) ctl.enqueue(enc.encode(`event: ${ev}\ndata: ${JSON.stringify(data)}\n\n`)); };
      req.signal?.addEventListener('abort', () => { closed = true; });
      ctl.enqueue(enc.encode('retry: 1000\n\n'));
      const t0 = Date.now(); let last = '', lastFull = 0;
      try {
        while (!closed && Date.now() - t0 < maxMs) {
          const now = new Date(); const fp = await fingerprint(spDayStart(now));
          if (fp !== last || Date.now() - lastFull >= LIVE_TTL) { last = fp; lastFull = Date.now(); send('snapshot', await liveSnapshot(now)); }
          else send('tick', { agora: now.toISOString() });
          void refreshIfStale();
          await sleep(tickMs);
        }
      } catch (e: any) { send('erro', { erro: e?.message ?? 'erro' }); }
      if (!closed) { closed = true; try { ctl.close(); } catch { /* já fechado */ } }
    },
    cancel() { closed = true; },
  });
  return new Response(stream, { headers: { 'content-type': 'text/event-stream; charset=utf-8', 'cache-control': 'no-store, no-transform', 'x-accel-buffering': 'no' } });
}
