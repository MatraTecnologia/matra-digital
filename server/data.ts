// Leitura da base real para o painel e para o Hermes.
import { db, kvGet } from './db';
import type { RealInput } from '../src/data/dataset';
import { spDate } from '../src/data/dataset';
import { loadScope } from './scope';

export async function loadRealInput(days = 120): Promise<RealInput> {
  const since = new Date(Date.now() - days * 864e5).toISOString();
  const sinceDate = since.slice(0, 10);
  const sc = await loadScope();
  const P = sc.productIds, C = sc.campaignIds;
  const [orders, insights, objects, settings, k, m] = await Promise.all([
    db()(`select order_id, parent_order_id, status, product_id, product_name, created_at, approved_at, net_cents, gross_cents, fee_cents, payment_method, utm_source, utm_medium, utm_campaign, utm_content, utm_term from orders where coalesce(approved_at, created_at) >= $1 and product_id = any($2)`, [since, P]),
    db()(`select to_char(date, 'YYYY-MM-DD') as date, ad_id, campaign_id, campaign_name, adset_id, adset_name, ad_name, spend_cents, impressions, link_clicks, landing_views, initiated from meta_insights where date >= $1 and campaign_id = any($2)`, [sinceDate, C]),
    db()('select id, level, parent_id, campaign_id, name, status, effective_status, daily_budget_cents from meta_objects where id = any($1) or campaign_id = any($1)', [C]),
    db()('select campaign_id, product_id, loss_limit_cents, cpa_ref_cents from campaign_settings where campaign_id = any($1)', [C]),
    kvGet<{ at: string }>('kiwify_last_sync'), kvGet<{ at: string }>('meta_last_sync'),
  ]);
  const iso = (v: any) => (v instanceof Date ? v.toISOString() : v ?? null);
  const last = [k?.at, m?.at].filter(Boolean).sort().pop() ?? '';
  return {
    orders: orders.map((o: any) => ({ ...o, created_at: iso(o.created_at), approved_at: iso(o.approved_at) })), insights: insights as any, objects: objects as any,
    // Campanha sem produto escolhido usa o produto principal da operação (o nome da campanha diz qual é).
    settings: [...(settings as any[]).map(s => ({ ...s, product_id: s.product_id ?? sc.campaignProduct[s.campaign_id] ?? null })),
      ...Object.entries(sc.campaignProduct).filter(([cid]) => !(settings as any[]).some(s => s.campaign_id === cid)).map(([campaign_id, product_id]) => ({ campaign_id, product_id, loss_limit_cents: null, cpa_ref_cents: null }))],
    products: sc.produtos.filter(p => p.incluido).map(p => ({ id: p.id, name: p.nome, niche: p.nicho, subcategory: p.operacao ?? p.subcategoria })),
    lastSync: last, today: spDate(new Date().toISOString()),
  };
}
