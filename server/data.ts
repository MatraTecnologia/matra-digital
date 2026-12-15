// Leitura da base real para o painel e para o Hermes.
import { db, kvGet } from './db';
import type { RealInput } from '../src/data/dataset';
import { spDate } from '../src/data/dataset';

export async function loadRealInput(days = 120): Promise<RealInput> {
  const since = new Date(Date.now() - days * 864e5).toISOString();
  const sinceDate = since.slice(0, 10);
  const [orders, insights, objects, settings, products, k, m] = await Promise.all([
    db()(`select order_id, parent_order_id, status, product_id, product_name, created_at, approved_at, net_cents, gross_cents, fee_cents, payment_method, utm_source, utm_medium, utm_campaign, utm_content, utm_term from orders where coalesce(approved_at, created_at) >= $1`, [since]),
    db()(`select to_char(date, 'YYYY-MM-DD') as date, ad_id, campaign_id, campaign_name, adset_id, adset_name, ad_name, spend_cents, impressions, link_clicks, landing_views, initiated from meta_insights where date >= $1`, [sinceDate]),
    db()('select id, level, parent_id, campaign_id, name, status, effective_status, daily_budget_cents from meta_objects'),
    db()('select campaign_id, product_id, loss_limit_cents, cpa_ref_cents from campaign_settings'),
    db()('select id, name, niche, subcategory from products'),
    kvGet<{ at: string }>('kiwify_last_sync'), kvGet<{ at: string }>('meta_last_sync'),
  ]);
  const iso = (v: any) => (v instanceof Date ? v.toISOString() : v ?? null);
  const last = [k?.at, m?.at].filter(Boolean).sort().pop() ?? '';
  return {
    orders: orders.map((o: any) => ({ ...o, created_at: iso(o.created_at), approved_at: iso(o.approved_at) })), insights: insights as any, objects: objects as any, settings: settings as any, products: products as any,
    lastSync: last, today: spDate(new Date().toISOString()),
  };
}
