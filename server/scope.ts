// Escopo da Matra Digital: a conta Kiwify e a conta de anúncios são da empresa inteira (SpotForm, Zuno, clientes...).
// Aqui se decide quais produtos e campanhas são da operação de infoprodutos. Regra automática + ajuste manual em Configurações.
import { db } from './db';

export type OpRule = { operation: string; niche: string; subcategory: string; product: RegExp; campaign: RegExp };
export const RULES: OpRule[] = [
  { operation: 'Run5K', niche: 'Esportes', subcategory: 'Corrida', product: /run\s*-?\s*5\s*k|\b5\s*km\b|corredor/i, campaign: /run\s*-?\s*5\s*k/i },
  { operation: 'Ironman', niche: 'Esportes', subcategory: 'Ironman', product: /iron\s*-?\s*man/i, campaign: /iron\s*-?\s*man/i },
  { operation: 'Futsal', niche: 'Esportes', subcategory: 'Futsal', product: /futsal/i, campaign: /futsal/i },
];
/** Campanhas de infoproduto seguem o padrão "INFO - ...". */
export const INFO_CAMPAIGN = /^\s*\[?\s*INFO\b/i;

export const ruleForProduct = (name: string | null) => RULES.find(r => r.product.test(name ?? '')) ?? null;
export const ruleForCampaign = (name: string | null) => (INFO_CAMPAIGN.test(name ?? '') ? RULES.find(r => r.campaign.test(name ?? '')) ?? null : null);

export type ScopeProduct = { id: string; nome: string; incluido: boolean; auto: boolean; operacao: string | null; nicho: string | null; subcategoria: string | null; pedidos: number; aprovados: number; liquidoCents: number; ultimaVenda: string | null; principal: boolean };
export type ScopeCampaign = { id: string; nome: string; incluido: boolean; auto: boolean; operacao: string | null; produtoId: string | null; produtoAuto: boolean; gasto30dCents: number; status: string | null };
export type Scope = { produtos: ScopeProduct[]; campanhas: ScopeCampaign[]; productIds: string[]; campaignIds: string[]; campaignProduct: Record<string, string> };

let mem: { at: number; v: Scope } | null = null;
export const invalidateScope = () => { mem = null; };

export async function loadScope(): Promise<Scope> {
  if (mem && Date.now() - mem.at < 15_000) return mem.v;
  const iso = (v: any) => (v instanceof Date ? v.toISOString() : v ?? null);
  const [prods, camps] = await Promise.all([
    db()(`select p.id, p.name, p.niche, p.subcategory, p.included, p.operation,
            count(o.order_id)::int as pedidos, count(o.order_id) filter (where o.status in ('paid','approved') and o.parent_order_id is null)::int as aprovados,
            coalesce(sum(o.net_cents) filter (where o.status in ('paid','approved')),0)::int as liquido, max(coalesce(o.approved_at, o.created_at)) as ultima
          from products p left join orders o on o.product_id = p.id group by p.id order by max(coalesce(o.approved_at, o.created_at)) desc nulls last`),
    db()(`with c as (select campaign_id as id, max(campaign_name) as name, coalesce(sum(spend_cents) filter (where date >= current_date - 30),0)::int as gasto from meta_insights group by campaign_id
             union all select id, name, 0 from meta_objects where level = 'campaign')
          select c.id, max(c.name) as name, sum(c.gasto)::int as gasto, max(mo.effective_status) as status, max(s.product_id) as product_id, bool_or(s.included) as inc_t, bool_and(s.included) as inc_all, count(s.included)::int as inc_n
          from c left join campaign_settings s on s.campaign_id = c.id left join meta_objects mo on mo.id = c.id where c.id is not null group by c.id order by sum(c.gasto) desc`),
  ]);
  const produtos: ScopeProduct[] = prods.map((p: any) => {
    const rule = ruleForProduct(p.name);
    const auto = p.included == null;
    return { id: p.id, nome: p.name, incluido: auto ? !!rule : !!p.included, auto, operacao: p.operation ?? rule?.operation ?? null,
      nicho: p.niche ?? rule?.niche ?? null, subcategoria: p.subcategory ?? rule?.subcategory ?? null,
      pedidos: p.pedidos, aprovados: p.aprovados, liquidoCents: p.liquido, ultimaVenda: iso(p.ultima), principal: false };
  });
  // Produto principal de cada operação: o de mais vendas aprovadas (os demais são complementos e order bumps).
  const main = new Map<string, ScopeProduct>();
  for (const p of produtos) if (p.incluido && p.operacao) { const m = main.get(p.operacao); if (!m || p.aprovados > m.aprovados) main.set(p.operacao, p); }
  for (const m of main.values()) m.principal = true;
  const campanhas: ScopeCampaign[] = camps.map((c: any) => {
    const rule = ruleForCampaign(c.name);
    const auto = c.inc_n === 0;
    const incluido = auto ? INFO_CAMPAIGN.test(c.name ?? '') : !!c.inc_all;
    const manualProd = c.product_id && produtos.some(p => p.id === c.product_id) ? c.product_id : null;
    const prod = manualProd ? produtos.find(p => p.id === manualProd)! : rule ? main.get(rule.operation) : undefined;
    return { id: c.id, nome: c.name ?? c.id, incluido, auto, operacao: prod?.operacao ?? rule?.operation ?? null, produtoId: prod?.id ?? null, produtoAuto: !manualProd, gasto30dCents: c.gasto, status: c.status };
  });
  const v: Scope = {
    produtos, campanhas,
    productIds: produtos.filter(p => p.incluido).map(p => p.id),
    campaignIds: campanhas.filter(c => c.incluido).map(c => c.id),
    campaignProduct: Object.fromEntries(campanhas.filter(c => c.incluido && c.produtoId).map(c => [c.id, c.produtoId!])),
  };
  mem = { at: Date.now(), v };
  return v;
}

export async function setProductScope(id: string, p: { incluido?: boolean | null; operacao?: string | null }) {
  const sets: string[] = []; const args: unknown[] = [id];
  if (p.incluido !== undefined) { args.push(p.incluido); sets.push(`included = $${args.length}`); }
  if (p.operacao !== undefined) { args.push(p.operacao || null); sets.push(`operation = $${args.length}`); }
  if (!sets.length) return 0;
  const r = await db()(`update products set ${sets.join(', ')}, updated_at = now() where id = $1 returning id`, args);
  invalidateScope(); return r.length;
}
export async function setCampaignScope(id: string, p: { incluido?: boolean | null; produtoId?: string | null }, by: string) {
  await db()(`insert into campaign_settings (campaign_id, updated_by) values ($1, $2) on conflict (campaign_id) do nothing`, [id, by]);
  if (p.incluido !== undefined) await db()('update campaign_settings set included = $2, updated_by = $3, updated_at = now() where campaign_id = $1', [id, p.incluido, by]);
  if (p.produtoId !== undefined) await db()('update campaign_settings set product_id = $2, updated_by = $3, updated_at = now() where campaign_id = $1', [id, p.produtoId || null, by]);
  invalidateScope();
}
