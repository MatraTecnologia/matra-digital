// Gerenciador de Anúncios (Meta Marketing API): insights por anúncio/dia, objetos e execução de ações aprovadas.
import { db, kvSet, HttpError, audit } from './db';

const ver = () => process.env.META_API_VERSION || 'v26.0';
export const metaConfigured = () => !!(process.env.META_ACCESS_TOKEN && process.env.META_AD_ACCOUNT_IDS);
export const metaWriteEnabled = () => process.env.META_WRITE_ENABLED === 'true';
const accounts = () => (process.env.META_AD_ACCOUNT_IDS ?? '').split(',').map(s => s.trim()).filter(Boolean).map(a => (a.startsWith('act_') ? a : `act_${a}`));

export async function testMeta() {
  const out = [] as { conta: string; nome?: string; moeda?: string; status?: number; erro?: string }[];
  for (const acc of accounts()) { try { const j = await graph(acc, { fields: 'name,currency,account_status' }); out.push({ conta: acc, nome: j.name, moeda: j.currency, status: j.account_status }); } catch (e: any) { out.push({ conta: acc, erro: e.message }); } }
  return out;
}
async function graph(path: string, params: Record<string, string> = {}, method: 'GET' | 'POST' = 'GET'): Promise<any> {
  if (!metaConfigured()) throw new HttpError(503, 'Meta não configurada (META_ACCESS_TOKEN, META_AD_ACCOUNT_IDS)');
  const url = path.startsWith('https://') ? new URL(path) : new URL(`https://graph.facebook.com/${ver()}/${path}`);
  const body = new URLSearchParams({ ...params, access_token: process.env.META_ACCESS_TOKEN! });
  const r = method === 'GET' ? await fetch(path.startsWith('https://') ? url : `${url}?${body}`) : await fetch(url, { method: 'POST', body });
  const j: any = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new HttpError(502, `Meta: ${j.error?.message ?? r.status}`);
  return j;
}
async function* paged(path: string, params: Record<string, string>) {
  let j = await graph(path, params);
  for (let i = 0; i < 100; i++) { for (const x of j.data ?? []) yield x; if (!j.paging?.next) break; j = await graph(j.paging.next); }
}
const act = (actions: any[] | undefined, types: string[]) => Math.max(0, ...((actions ?? []).filter(a => types.includes(a.action_type)).map(a => Math.round(Number(a.value) || 0))));
const cents = (v: unknown) => Math.round((Number(v) || 0) * 100);

export async function syncInsights(days = 7) {
  const until = new Date(); const since = new Date(Date.now() - days * 864e5);
  const tr = JSON.stringify({ since: since.toISOString().slice(0, 10), until: until.toISOString().slice(0, 10) });
  let rows = 0;
  for (const acc of accounts()) {
    for await (const x of paged(`${acc}/insights`, { level: 'ad', time_increment: '1', time_range: tr, limit: '500', fields: 'date_start,account_id,campaign_id,campaign_name,adset_id,adset_name,ad_id,ad_name,spend,impressions,clicks,inline_link_clicks,actions' })) {
      await db()(`insert into meta_insights (date, ad_id, account_id, campaign_id, campaign_name, adset_id, adset_name, ad_name, spend_cents, impressions, clicks, link_clicks, landing_views, initiated, pixel_purchases, updated_at)
        values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15, now())
        on conflict (date, ad_id) do update set campaign_id = excluded.campaign_id, campaign_name = excluded.campaign_name, adset_id = excluded.adset_id, adset_name = excluded.adset_name, ad_name = excluded.ad_name,
          spend_cents = excluded.spend_cents, impressions = excluded.impressions, clicks = excluded.clicks, link_clicks = excluded.link_clicks, landing_views = excluded.landing_views, initiated = excluded.initiated, pixel_purchases = excluded.pixel_purchases, updated_at = now()`,
        [x.date_start, x.ad_id, x.account_id, x.campaign_id, x.campaign_name, x.adset_id, x.adset_name, x.ad_name, cents(x.spend), Number(x.impressions) || 0, Number(x.clicks) || 0, Number(x.inline_link_clicks) || 0,
          act(x.actions, ['landing_page_view']), act(x.actions, ['initiate_checkout', 'omni_initiated_checkout', 'offsite_conversion.fb_pixel_initiate_checkout']), act(x.actions, ['purchase', 'omni_purchase', 'offsite_conversion.fb_pixel_purchase'])]);
      rows++;
    }
  }
  const objs = await syncObjects();
  await kvSet('meta_last_sync', { at: new Date().toISOString(), days, rows, objs });
  return { linhas: rows, objetos: objs, contas: accounts().length };
}

async function syncObjects() {
  let n = 0;
  const up = (o: any, level: string, acc: string, parent: string | null, campaign: string | null) => db()(`insert into meta_objects (id, level, account_id, parent_id, campaign_id, name, status, effective_status, daily_budget_cents, lifetime_budget_cents, objective, updated_at)
    values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11, now()) on conflict (id) do update set name = excluded.name, status = excluded.status, effective_status = excluded.effective_status,
    daily_budget_cents = excluded.daily_budget_cents, lifetime_budget_cents = excluded.lifetime_budget_cents, objective = excluded.objective, parent_id = excluded.parent_id, campaign_id = excluded.campaign_id, updated_at = now()`,
    [o.id, level, acc, parent, campaign, o.name, o.status, o.effective_status, o.daily_budget ? Number(o.daily_budget) : null, o.lifetime_budget ? Number(o.lifetime_budget) : null, o.objective ?? null]);
  for (const acc of accounts()) {
    for await (const c of paged(`${acc}/campaigns`, { fields: 'id,name,status,effective_status,daily_budget,lifetime_budget,objective', limit: '200' })) { await up(c, 'campaign', acc, null, c.id); n++; }
    for await (const s of paged(`${acc}/adsets`, { fields: 'id,name,campaign_id,status,effective_status,daily_budget,lifetime_budget', limit: '200' })) { await up(s, 'adset', acc, s.campaign_id, s.campaign_id); n++; }
    for await (const a of paged(`${acc}/ads`, { fields: 'id,name,adset_id,campaign_id,status,effective_status', limit: '200' })) { await up(a, 'ad', acc, a.adset_id, a.campaign_id); n++; }
  }
  return n;
}

/** Executa uma ação já aprovada. Só roda com META_WRITE_ENABLED=true; caso contrário fica registrada sem efeito. */
export async function executeAction(a: { id: string; kind: string; target_id: string; payload: any }, author: string) {
  if (!metaWriteEnabled()) return { executada: false, resultado: 'Aprovada, mas a execução está desativada (META_WRITE_ENABLED não é true). Nenhuma alteração foi feita na conta.' };
  let params: Record<string, string>;
  if (a.kind === 'pausar') params = { status: 'PAUSED' };
  else if (a.kind === 'ativar') params = { status: 'ACTIVE' };
  else if (a.kind === 'verba') { const v = Number(a.payload?.daily_budget_cents); if (!Number.isInteger(v) || v <= 0) throw new HttpError(400, 'Verba inválida'); params = { daily_budget: String(v) }; }
  else throw new HttpError(400, 'Tipo de ação desconhecido');
  const r = await graph(a.target_id, params, 'POST');
  await audit(author, `Executar ${a.kind} na Meta`, a.target_id, '', '', JSON.stringify(params), r.success ? 'Real: aplicado na conta' : 'Real: resposta sem sucesso');
  return { executada: !!r.success, resultado: r.success ? 'Aplicada na conta de anúncios.' : 'A Meta não confirmou a alteração.' };
}
