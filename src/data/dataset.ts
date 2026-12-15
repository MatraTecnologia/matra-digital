// Conjunto de dados ativo da análise: Simulação (fictícia) ou Dados reais (Kiwify + Meta). Nunca misturados.
import type { OrderEvent, SpendRow, Claim, OrderStatus } from '../lib/hermes';
import { SIM_CAMPAIGNS, SIM_PAGES, SIM_PRODUCTS, SIM_START, SIM_END, SHARED_BUDGET, SIM_SYNC, simDataset, SimCampaign, SimPage, SimProduct } from './simulation';

export type Dataset = {
  id: string; kind: 'sim' | 'real'; start: string; end: string; spend: SpendRow[]; events: OrderEvent[];
  pages: SimPage[]; products: SimProduct[]; campaigns: SimCampaign[]; shared: { id: string; nome: string } | null; syncLabel: string;
};
let simCache: Dataset | null = null;
export function simDS(): Dataset {
  if (!simCache) { const d = simDataset(); simCache = { id: 'sim', kind: 'sim', start: SIM_START, end: SIM_END, spend: d.spend, events: d.events, pages: SIM_PAGES, products: SIM_PRODUCTS, campaigns: SIM_CAMPAIGNS, shared: SHARED_BUDGET, syncLabel: SIM_SYNC }; }
  return simCache;
}
let active: Dataset | null = null;
let real: Dataset | null = null;
export const ds = (): Dataset => active ?? simDS();
const EMPTY_REAL: Dataset = { id: 'real-vazio', kind: 'real', start: '2026-01-01', end: '2026-01-01', spend: [], events: [], pages: [], products: [], campaigns: [], shared: null, syncLabel: '' };
export function setActive(kind: 'sim' | 'real') { active = kind === 'real' ? real ?? EMPTY_REAL : simDS(); }
export function setReal(d: Dataset | null) { real = d; if (active?.kind === 'real') active = d ?? EMPTY_REAL; }
export const realDS = () => real;

// ---------- Construção da base real (usada pelo servidor e pelo cliente) ----------
export type DbOrder = { order_id: string; parent_order_id: string | null; status: string; product_id: string | null; product_name: string | null; created_at: string | null; approved_at: string | null; net_cents: number | null; gross_cents: number | null; fee_cents: number | null; payment_method: string | null; utm_source: string | null; utm_medium: string | null; utm_campaign: string | null; utm_content: string | null; utm_term: string | null };
export type DbInsight = { date: string; ad_id: string; campaign_id: string; campaign_name: string; adset_id: string; adset_name: string; ad_name: string; spend_cents: number; impressions: number; link_clicks: number; landing_views: number; initiated: number };
export type DbObject = { id: string; level: string; parent_id: string | null; campaign_id: string | null; name: string; status: string | null; effective_status: string | null; daily_budget_cents: number | null };
export type DbSetting = { campaign_id: string; product_id: string | null; loss_limit_cents: number | null; cpa_ref_cents: number | null };
export type DbProduct = { id: string; name: string; niche: string | null; subcategory: string | null };
export type RealInput = { orders: DbOrder[]; insights: DbInsight[]; objects: DbObject[]; settings: DbSetting[]; products: DbProduct[]; lastSync: string; today: string };

const ORGANIC_SOURCES = ['ig', 'instagram', 'tiktok', 'tt', 'bio', 'linkbio', 'organico', 'orgânico', 'organic', 'youtube', 'yt', 'shorts', 'reels', 'stories', 'whatsapp', 'wpp', 'linktree'];
const ORGANIC_MEDIUM = ['organico', 'orgânico', 'organic', 'social', 'bio', 'perfil'];
export function spDate(iso: string | null): string {
  if (!iso) return '1970-01-01';
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(iso));
}
export function mapStatus(s: string, pm: string | null): OrderStatus {
  const x = s.toLowerCase();
  if (['paid', 'approved', 'authorized', 'complete', 'completed'].includes(x)) return 'aprovado';
  if (['refunded', 'refund_requested', 'pending_refund'].includes(x)) return 'reembolsado';
  if (['chargedback', 'chargeback'].includes(x)) return 'estornado';
  if (['refused', 'canceled', 'cancelled'].includes(x)) return 'cancelado';
  return pm === 'boleto' ? 'boleto_gerado' : 'pix_pendente';
}

export function buildReal(inp: RealInput): Dataset {
  const ads = new Map<string, { campaign: string; adset: string }>();
  for (const i of inp.insights) ads.set(i.ad_id, { campaign: i.campaign_id, adset: i.adset_id });
  for (const o of inp.objects) if (o.level === 'ad' && o.campaign_id) ads.set(o.id, { campaign: o.campaign_id, adset: o.parent_id ?? '' });
  const campIds = new Set([...inp.insights.map(i => i.campaign_id), ...inp.objects.filter(o => o.level === 'campaign').map(o => o.id)]);
  const adsets = new Map(inp.objects.filter(o => o.level === 'adset').map(o => [o.id, o.campaign_id ?? '']));
  const campByName = new Map<string, string>();
  for (const i of inp.insights) campByName.set(i.campaign_name.toLowerCase(), i.campaign_id);
  for (const o of inp.objects) if (o.level === 'campaign') campByName.set(o.name.toLowerCase(), o.id);

  const claimFor = (o: DbOrder, ts: string, productId: string): Claim | null => {
    for (const v of [o.utm_content, o.utm_term]) if (v && ads.has(v)) { const a = ads.get(v)!; return { campaignId: a.campaign, adsetId: a.adset, adId: v, ts, source: 'utm', productId }; }
    if (o.utm_term && adsets.has(o.utm_term)) return { campaignId: adsets.get(o.utm_term)!, adsetId: o.utm_term, ts, source: 'utm', productId };
    if (o.utm_campaign && campIds.has(o.utm_campaign)) return { campaignId: o.utm_campaign, ts, source: 'utm', productId };
    if (o.utm_campaign && campByName.has(o.utm_campaign.toLowerCase())) return { campaignId: campByName.get(o.utm_campaign.toLowerCase())!, ts, source: 'utm', productId };
    return null;
  };
  // Adicionais (order bump) com pedido-pai entram no mesmo checkout.
  const byId = new Map(inp.orders.map(o => [o.order_id, o]));
  const children = new Map<string, DbOrder[]>();
  for (const o of inp.orders) if (o.parent_order_id && byId.has(o.parent_order_id)) { const l = children.get(o.parent_order_id) ?? []; l.push(o); children.set(o.parent_order_id, l); }
  const events: OrderEvent[] = [];
  for (const o of inp.orders) {
    if (o.parent_order_id && byId.has(o.parent_order_id)) continue;
    const ts = o.approved_at ?? o.created_at ?? new Date(0).toISOString();
    const productId = o.product_id ?? 'sem-produto';
    const kids = (children.get(o.order_id) ?? []).filter(k => mapStatus(k.status, k.payment_method) === 'aprovado');
    const claim = claimFor(o, ts, productId);
    const src = (o.utm_source ?? '').toLowerCase(), med = (o.utm_medium ?? '').toLowerCase();
    const organic = !claim && (ORGANIC_SOURCES.includes(src) || ORGANIC_MEDIUM.includes(med));
    events.push({
      eventId: o.order_id, orderId: o.order_id, ts, date: spDate(ts), productId, status: mapStatus(o.status, o.payment_method),
      grossCents: o.gross_cents ?? o.net_cents ?? 0, feeCents: o.fee_cents ?? 0, netCents: o.net_cents,
      bumpGrossCents: kids.reduce((a, k) => a + (k.gross_cents ?? k.net_cents ?? 0), 0), bumpFeeCents: kids.reduce((a, k) => a + (k.fee_cents ?? 0), 0), bumpNetCents: kids.reduce((a, k) => a + (k.net_cents ?? 0), 0),
      claims: claim ? [claim] : [], organicPageId: organic ? `org-${src || med}` : undefined, base: 'real',
    });
  }
  const spend: SpendRow[] = inp.insights.map(i => ({ date: String(i.date).slice(0, 10), campaignId: i.campaign_id, adsetId: i.adset_id, adId: i.ad_id, cents: i.spend_cents, impressions: i.impressions, clicks: i.link_clicks, visits: i.landing_views, initiated: i.initiated }));
  const products: SimProduct[] = inp.products.map(p => ({ id: p.id, nome: p.name, nicho: p.niche ?? 'Sem nicho', subcategoria: p.subcategory ?? 'Sem subcategoria', operacao: [p.niche, p.subcategory].filter(Boolean).join(' · ') || p.name, cpaRefCents: null, checkout: 'ok' }));
  if (events.some(e => e.productId === 'sem-produto')) products.push({ id: 'sem-produto', nome: 'Sem produto', nicho: 'Sem nicho', subcategoria: '—', operacao: '—', cpaRefCents: null, checkout: 'ok' });
  const settings = new Map(inp.settings.map(s => [s.campaign_id, s]));
  // Produto de cada campanha: configuração manual ou o mais frequente nas vendas atribuídas.
  const votes = new Map<string, Map<string, number>>();
  for (const e of events) for (const c of e.claims) { const m = votes.get(c.campaignId) ?? new Map(); m.set(e.productId, (m.get(e.productId) ?? 0) + 1); votes.set(c.campaignId, m); }
  const allDates = [...spend.map(s => s.date), ...events.map(e => e.date)].filter(d => d > '2000').sort();
  const yesterday = new Date(Date.parse(inp.today + 'T12:00:00Z') - 864e5).toISOString().slice(0, 10);
  const end = yesterday, start = (allDates[0] && allDates[0] < end ? allDates[0] : end);
  const campaigns: SimCampaign[] = [...campIds].map(id => {
    const ins = inp.insights.filter(i => i.campaign_id === id);
    const obj = inp.objects.find(o => o.id === id);
    const st = settings.get(id);
    const voted = [...(votes.get(id) ?? new Map()).entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
    const productId = st?.product_id ?? voted ?? 'sem-produto';
    const first = ins.map(i => String(i.date).slice(0, 10)).sort()[0] ?? start;
    const adsetIds = [...new Set([...ins.map(i => i.adset_id), ...inp.objects.filter(o => o.level === 'adset' && o.campaign_id === id).map(o => o.id)])];
    return {
      id, nome: obj?.name ?? ins[0]?.campaign_name ?? id, productId, pageId: '', startOffset: Math.max(0, Math.round((Date.parse(first) - Date.parse(start)) / 864e5)),
      diaCents: obj?.daily_budget_cents ?? 0, roas: 0, limitePerdaCents: st?.loss_limit_cents ?? null, mudancas: [],
      adsets: adsetIds.map(sid => {
        const o = inp.objects.find(x => x.id === sid);
        const adIds = [...new Set([...ins.filter(i => i.adset_id === sid).map(i => i.ad_id), ...inp.objects.filter(x => x.level === 'ad' && x.parent_id === sid).map(x => x.id)])];
        return { id: sid, nome: o?.name ?? ins.find(i => i.adset_id === sid)?.adset_name ?? sid, publico: '—', aprendizado: o?.effective_status ?? '—',
          ads: adIds.map(aid => { const ao = inp.objects.find(x => x.id === aid); const nm = ao?.name ?? ins.find(i => i.ad_id === aid)?.ad_name ?? aid; return { id: aid, nome: nm, creativeId: 'cr-' + aid, creativeNome: nm, hook: nm }; }) };
      }),
    };
  });
  for (const p of products) { const st = inp.settings.find(s => s.product_id === p.id && s.cpa_ref_cents); if (st) p.cpaRefCents = st.cpa_ref_cents; }
  const orgPages = [...new Set(events.map(e => e.organicPageId).filter(Boolean) as string[])];
  const pages: SimPage[] = orgPages.map(id => ({ id, nome: 'Orgânico: ' + id.slice(4), nicho: '—', followers: 0, productIds: [...new Set(events.filter(e => e.organicPageId === id).map(e => e.productId))] }));
  return { id: 'real-' + inp.lastSync, kind: 'real', start, end, spend, events, pages, products, campaigns, shared: null, syncLabel: inp.lastSync };
}

export const dsCampaign = (id: string) => ds().campaigns.find(c => c.id === id);
export const dsProduct = (id: string) => ds().products.find(p => p.id === id);
export const dsPage = (id: string) => ds().pages.find(p => p.id === id);
export function dsCampaignOfAd(adId: string) {
  for (const c of ds().campaigns) for (const s of c.adsets) for (const a of s.ads) if (a.id === adId) return { c, s, a };
  return null;
}

export const isData = (b: string) => b === 'simulacao' || b === 'reais';
export const dataLabel = () => (ds().kind === 'real' ? 'Dados reais' : 'Simulação');
