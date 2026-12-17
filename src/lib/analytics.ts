// Camada de leitura da base Simulação: agrega pedidos e gasto com as funções do Hermes.
import { ds, dsCampaign as simCampaign, dsProduct as simProduct, dsCampaignOfAd as campaignOfAd } from '../data/dataset';
import { normalizeOrders, aggregate, metrics, compensation, Metrics, Order, attribute, netTotal, windowRange, decisao, fragilidade, metaAtingida, ATTRIBUTION_RULE } from './hermes';
import { addDays, brlFmt, daysBetween, rangeDays } from './format';

const normCache = new Map<string, ReturnType<typeof normalizeOrders>>();
export function simOrders() { const d = ds(); if (!normCache.has(d.id)) normCache.set(d.id, normalizeOrders(d.events)); return normCache.get(d.id)!; }

export type SimFilter = { dsid?: string; from: string; to: string; nicho?: string; pageId?: string; productId?: string; canal?: 'todos' | 'pago' | 'organico' | 'desconhecida' };

export function productScope(f: SimFilter): Set<string> {
  let ps = ds().products;
  if (f.nicho) ps = ps.filter(p => p.nicho === f.nicho);
  if (f.productId) ps = ps.filter(p => p.id === f.productId);
  if (f.pageId) { const pg = ds().pages.find(p => p.id === f.pageId); if (pg) ps = ps.filter(p => pg.productIds.includes(p.id)); }
  return new Set(ps.map(p => p.id));
}
export function campaignScope(f: SimFilter): Set<string> {
  const ps = productScope(f);
  return new Set(ds().campaigns.filter(c => ps.has(c.productId) && (!f.pageId || c.pageId === f.pageId)).map(c => c.id));
}
const scopeHasShared = (f: SimFilter) => !!ds().shared && !f.productId && !f.pageId && (!f.nicho || f.nicho === 'Esportes');

export type Totals = { G: number; R: number; N: number; T: number; organico: number; desconhecida: number; recompra: number; semAlocacao: number; pedidosAprovados: number; m: Metrics };
export function totals(f: SimFilter): Totals {
  const { orders } = simOrders();
  const { spend } = ds();
  const cs = campaignScope(f);
  const ps = productScope(f);
  const camp = aggregate(orders, spend, { from: f.from, to: f.to, campaignIds: cs, productIds: ps });
  const all = aggregate(orders, [], { from: f.from, to: f.to, productIds: ps });
  const semAlocacao = scopeHasShared(f) ? spend.filter(s => s.campaignId === ds().shared?.id && s.date >= f.from && s.date <= f.to).reduce((a, s) => a + s.cents, 0) : 0;
  const G = camp.total.G + semAlocacao;
  const pedidosAprovados = orders.filter(o => o.status === 'aprovado' && o.date >= f.from && o.date <= f.to && ps.has(o.productId)).length;
  let T = all.total.T;
  const organico = all.total.organico, desconhecida = all.total.desconhecida;
  if (f.canal === 'pago') T = camp.total.R + camp.total.recompra;
  if (f.canal === 'organico') T = organico;
  if (f.canal === 'desconhecida') T = desconhecida;
  return { G, R: camp.total.R, N: camp.total.N, T, organico, desconhecida, recompra: all.total.recompra, semAlocacao, pedidosAprovados, m: metrics(G, camp.total.R, camp.total.N, T) };
}

export type CampRow = { id: string; nome: string; productId: string; produto: string; pageId: string; m: Metrics; maduro: boolean; diasVeiculacao: number; decisao: string; limite: number | null; saldoVida: number; inicio: string };
export function campaignRows(f: SimFilter): CampRow[] {
  const { orders } = simOrders();
  const { spend } = ds();
  const cs = campaignScope(f);
  const { groups } = aggregate(orders, spend, { from: f.from, to: f.to, campaignIds: cs }, c => c.campaignId);
  const life = aggregate(orders, spend, { from: ds().start, to: ds().end, campaignIds: cs }, c => c.campaignId).groups;
  return ds().campaigns.filter(c => cs.has(c.id)).map(c => {
    const g = groups.get(c.id) ?? { G: 0, R: 0, N: 0, T: 0 } as any;
    const lv = life.get(c.id) ?? { G: 0, R: 0 } as any;
    const inicio = addDays(ds().start, c.startOffset);
    const diasVeiculacao = spend.filter(s => s.campaignId === c.id && s.date >= f.from && s.date <= f.to && s.adId === c.adsets[0].ads[0].id).length;
    const maduro = daysBetween(inicio, f.to) + 1 >= 7 && diasVeiculacao >= 3;
    const m = metrics(g.G, g.R, g.N);
    return { id: c.id, nome: c.nome, productId: c.productId, produto: (simProduct(c.productId)?.nome ?? c.productId), pageId: c.pageId, m, maduro, diasVeiculacao, decisao: decisao(m, maduro), limite: c.limitePerdaCents, saldoVida: lv.R - lv.G, inicio };
  });
}

export function adRows(campaignId: string, f: SimFilter) {
  const { orders } = simOrders();
  const { spend } = ds();
  const { groups } = aggregate(orders, spend, { from: f.from, to: f.to, campaignIds: new Set([campaignId]) }, c => c.adId ?? '');
  const c = simCampaign(campaignId)!;
  return c.adsets.flatMap(s => s.ads.map(a => {
    const g = groups.get(a.id) ?? { G: 0, R: 0, N: 0 } as any;
    const rows = spend.filter(x => x.adId === a.id && x.date >= f.from && x.date <= f.to);
    const fun = rows.reduce((acc, x) => ({ imp: acc.imp + x.impressions, clicks: acc.clicks + x.clicks, visits: acc.visits + x.visits, initiated: acc.initiated + x.initiated }), { imp: 0, clicks: 0, visits: 0, initiated: 0 });
    return { adset: s, ad: a, m: metrics(g.G, g.R, g.N), fun };
  }));
}

export type ProductRow = { id: string; nome: string; pagina: string; G: number; R: number; N: number; T: number; m: Metrics; qualidade: 'Confiável' | 'Provisória' | 'Sem UTM'; acao: string; target: string; cobertura: number | null };
/** Parte das vendas aprovadas que chegou com UTM de anúncio. Sem isso, ROAS pago não é medível (só a relação receita total ÷ gasto). */
export const MIN_COBERTURA = 0.6;
export const UTM_META = 'utm_source=FB&utm_campaign={{campaign.id}}&utm_medium={{adset.id}}&utm_content={{ad.id}}&utm_term={{placement}}';
export function utmCoverage(f: { from: string; to: string }, productId?: string) {
  const { orders } = simOrders();
  const ap = orders.filter(o => o.status === 'aprovado' && o.date >= f.from && o.date <= f.to && (!productId || o.productId === productId) && !o.repurchase);
  const pago = ap.filter(o => attribute(o).kind === 'pago').length;
  return { total: ap.length, pago, pct: ap.length ? pago / ap.length : null };
}
const semUtm = (f: { from: string; to: string }, productId?: string) => { if (ds().kind !== 'real') return false; const c = utmCoverage(f, productId); return c.total > 0 && (c.pct ?? 0) < MIN_COBERTURA; };
export function productRows(f: SimFilter): ProductRow[] {
  const ps = productScope(f);
  const camps = campaignRows(f);
  return ds().products.filter(p => ps.has(p.id)).map(p => {
    const t = totals({ ...f, productId: p.id, nicho: undefined, pageId: undefined });
    const cr = camps.filter(c => c.productId === p.id);
    const pior = cr.filter(c => c.m.G > 0).sort((a, b) => a.m.saldoMidia - b.m.saldoMidia)[0];
    const cob = utmCoverage(f, p.id);
    const sem = ds().kind === 'real' && cob.total > 0 && (cob.pct ?? 0) < MIN_COBERTURA && cr.some(c => c.m.G > 0);
    const qualidade = sem ? 'Sem UTM' : p.checkout === 'falha' || cr.some(c => !c.maduro) ? 'Provisória' : 'Confiável';
    const acao = sem ? 'Colocar UTMs nos anúncios' : p.checkout === 'falha' ? 'Verificar checkout' : pior && pior.m.band === 'perda' ? `Revisar ${pior.nome.split('|')[1]?.trim() ?? pior.nome}` : pior ? pior.decisao : 'Sem campanhas';
    return { id: p.id, nome: p.nome, pagina: ds().pages.filter(pg => pg.productIds.includes(p.id)).map(pg => pg.nome.replace(' (Sim.)', '')).join(', '), G: t.G - t.semAlocacao, R: t.R, N: t.N, T: t.T, m: metrics(t.G - t.semAlocacao, t.R, t.N, t.T), qualidade, acao, target: pior?.id ?? '', cobertura: cob.pct };
  });
}

export function dailySeries(f: SimFilter) {
  const { orders } = simOrders();
  const { spend } = ds();
  const cs = campaignScope(f);
  const ps = productScope(f);
  const shared = scopeHasShared(f);
  return rangeDays(f.from, f.to).map(d => {
    const G = spend.filter(s => s.date === d && (cs.has(s.campaignId) || (shared && s.campaignId === ds().shared?.id))).reduce((a, s) => a + s.cents, 0);
    const T = orders.filter(o => o.date === d && ps.has(o.productId)).reduce((a, o) => a + netTotal(o), 0);
    return { date: d, G, T };
  });
}

export function comp(f: SimFilter) {
  const rows = campaignRows(f);
  const t = totals(f);
  return compensation(rows.map(r => ({ id: r.id, label: r.nome, G: r.m.G, R: r.m.R })), t.semAlocacao, brlFmt);
}

export function previousRange(from: string, to: string) {
  const n = daysBetween(from, to) + 1;
  return { from: addDays(from, -n), to: addDays(from, -1) };
}

export function ordersInScope(f: SimFilter, extra?: { campaignId?: string }) {
  const { orders } = simOrders();
  const ps = productScope(f);
  return orders.filter(o => o.date >= f.from && o.date <= f.to && ps.has(o.productId)).map(o => ({ o, a: attribute(o) }))
    .filter(x => !extra?.campaignId || (x.a.kind === 'pago' && x.a.claim.campaignId === extra.campaignId))
    .filter(x => !f.canal || f.canal === 'todos' || x.a.kind === f.canal);
}

// ---------- Recomendações do Hermes (Simulação) ----------
export type Rec = {
  id: string; severidade: 'critica' | 'alta' | 'media' | 'info'; impactoCents: number; titulo: string; evidencia: string[];
  acao: string; aprovacao: boolean; tipo: string; alvo: { view: string; campaignId?: string; productId?: string; adId?: string; from: string; to: string };
  base: 'simulacao' | 'informados' | 'reais';
};
const B = (): 'simulacao' | 'reais' => (ds().kind === 'real' ? 'reais' : 'simulacao');
const SEV = { critica: 0, alta: 1, media: 2, info: 3 } as const;
const recCache = new Map<string, Rec[]>();
export function simRecs(): Rec[] { const k = ds().id; if (!recCache.has(k)) recCache.set(k, computeRecs()); return recCache.get(k)!; }
function computeRecs(): Rec[] {
  const recs: Rec[] = [];
  const last = ds().end;
  const w7 = windowRange(last, 7), w14 = windowRange(last, 14), w3 = windowRange(last, 3);
  const life = { from: ds().start, to: ds().end };
  const rows7 = campaignRows(w7);
  const rowsLife = campaignRows(life);
  const semUtmProd = new Set(ds().products.filter(p => semUtm(w7, p.id) || semUtm(life, p.id)).map(p => p.id));
  if (semUtmProd.size) {
    const cob = utmCoverage(w7);
    for (const p of ds().products.filter(x => semUtmProd.has(x.id))) {
      const t = totals({ ...w7, productId: p.id });
      if (t.G === 0) continue;
      const rel = t.T / t.G;
      recs.push({ id: 'utm-' + p.id, severidade: 'alta', impactoCents: t.G, titulo: `${p.nome}: ROAS pago não medível — vendas sem UTM`,
        evidencia: [`7 dias: gasto ${brlFmt(t.G)}, receita total do produto ${brlFmt(t.T)} (relação ${rel.toFixed(2).replace('.', ',')}x, mistura pago e orgânico)`, `Só ${cob.pago} de ${cob.total} vendas aprovadas da operação chegaram com UTM de anúncio`],
        acao: `No Gerenciador, em cada anúncio: Parâmetros de URL = ${UTM_META}. A régua de ROAS por campanha volta a valer quando a maioria das vendas vier com UTM.`,
        aprovacao: false, tipo: 'Qualidade de dados', alvo: { view: 'trafego', productId: p.id, ...w7 }, base: B() });
    }
  }
  for (const p of ds().products) if (p.checkout === 'falha') {
    const exp = rows7.filter(r => r.productId === p.id).reduce((a, r) => a + r.m.G, 0) / 7;
    recs.push({ id: 'checkout-' + p.id, severidade: 'critica', impactoCents: Math.round(exp), titulo: `Checkout de ${p.nome} indisponível`, evidencia: [p.checkoutNota ?? '', `Gasto médio diário exposto: ${brlFmt(Math.round(exp))}`], acao: 'Conferir link e pagamento; pausar anúncios depende de aprovação', aprovacao: true, tipo: 'Alerta imediato', alvo: { view: 'trafego', productId: p.id, from: w3.from, to: w3.to }, base: B() });
  }
  for (const r of rowsLife) {
    const c = simCampaign(r.id)!;
    if (semUtmProd.has(c.productId)) continue;
    if (r.limite == null && r.m.G > 0) recs.push({ id: 'lim-' + r.id, severidade: 'media', impactoCents: Math.max(0, -r.saldoVida), titulo: `${r.nome}: limite de perda pendente`, evidencia: [`Gasto desde o início: ${brlFmt(r.m.G)}`, `Saldo da mídia acumulado: ${brlFmt(r.saldoVida)}`, 'Sem teto aprovado não há como avaliar exposição'], acao: 'Definir limite de perda aprovado', aprovacao: true, tipo: 'Alerta imediato', alvo: { view: 'trafego', campaignId: r.id, from: life.from, to: life.to }, base: B() });
    else if (r.limite != null && -r.saldoVida >= r.limite) recs.push({ id: 'lim-' + r.id, severidade: 'critica', impactoCents: -r.saldoVida, titulo: `${r.nome}: limite de perda atingido`, evidencia: [`Perda acumulada ${brlFmt(-r.saldoVida)} ≥ limite aprovado ${brlFmt(r.limite)}`, `ROAS desde o início: ${r.m.roas ? (r.m.roas.n / r.m.roas.d).toFixed(2).replace('.', ',') + 'x' : '—'}`], acao: 'Revisar a campanha; pausar depende de aprovação', aprovacao: true, tipo: 'Alerta imediato', alvo: { view: 'trafego', campaignId: r.id, from: life.from, to: life.to }, base: B() });
    const prod = simProduct(c.productId)!;
    if (r.m.N === 0 && r.m.G > 0) {
      if (prod.cpaRefCents) {
        if (r.m.G >= 3 * prod.cpaRefCents) recs.push({ id: 'cpa3-' + r.id, severidade: 'alta', impactoCents: r.m.G, titulo: `${r.nome}: sem pedido pago após 3× o CPA-alvo`, evidencia: [`Gasto ${brlFmt(r.m.G)} ≥ 3 × ${brlFmt(prod.cpaRefCents)}`], acao: 'Conferir entrega, checkout, pagamentos e atraso de atribuição (sem pausa automática)', aprovacao: false, tipo: 'Alerta preventivo', alvo: { view: 'trafego', campaignId: r.id, from: life.from, to: life.to }, base: B() });
      } else recs.push({ id: 'cpa3-' + r.id, severidade: 'info', impactoCents: r.m.G, titulo: `${r.nome}: sem pedidos e sem CPA de referência`, evidencia: [`Gasto ${brlFmt(r.m.G)}, 0 pedidos confirmados`, 'Sem histórico comparável ou referência aprovada: gatilho de 3× CPA não aplicado'], acao: 'Aprovar uma referência de CPA para o produto', aprovacao: true, tipo: 'Observação', alvo: { view: 'trafego', campaignId: r.id, from: life.from, to: life.to }, base: B() });
    }
  }
  const t3 = totals(w3);
  if (t3.T > 0 && t3.desconhecida / t3.T > 0.08) recs.push({ id: 'atrib', severidade: 'media', impactoCents: t3.desconhecida, titulo: 'Receita sem origem nos últimos 3 dias', evidencia: [`${brlFmt(t3.desconhecida)} de ${brlFmt(t3.T)} (${((100 * t3.desconhecida) / t3.T).toFixed(1).replace('.', ',')}%) sem origem`, 'Não é rateada entre campanhas'], acao: 'Conferir parâmetros dos links e eventos do checkout', aprovacao: false, tipo: 'Qualidade de dados', alvo: { view: 'vendas', from: w3.from, to: w3.to }, base: B() });
  for (const r of rows7) {
    if (!r.maduro || r.m.G === 0 || semUtmProd.has(r.productId)) continue;
    if (r.m.band === 'perda') recs.push({ id: 'roas-' + r.id, severidade: 'alta', impactoCents: -r.m.saldoMidia, titulo: `${r.nome}: perda após mídia em 7 dias`, evidencia: [`Gasto ${brlFmt(r.m.G)}, receita atribuída ${brlFmt(r.m.R)}, ${r.m.N} pedidos`, `ROAS ${(r.m.roas!.n / r.m.roas!.d).toFixed(2).replace('.', ',')}x — faixa Perda`, 'Atribuição indica crédito, não causa: verificar sobreposição com outras campanhas do produto'], acao: 'Priorizar revisão: público e criativo, um teste por vez', aprovacao: true, tipo: 'Revisão principal (7 dias)', alvo: { view: 'trafego', campaignId: r.id, from: w7.from, to: w7.to }, base: B() });
    else if (!r.m.meta) recs.push({ id: 'roas-' + r.id, severidade: 'media', impactoCents: Math.round(r.m.faltaMeta), titulo: `${r.nome}: abaixo da meta de 1,50x`, evidencia: [`ROAS ${(r.m.roas!.n / r.m.roas!.d).toFixed(2).replace('.', ',')}x — faixa ${r.m.band}`, `Faltam ${brlFmt(Math.round(r.m.faltaMeta))} de receita atribuída para a meta`], acao: 'Rodar um teste por vez (gancho ou oferta)', aprovacao: false, tipo: 'Revisão principal (7 dias)', alvo: { view: 'trafego', campaignId: r.id, from: w7.from, to: w7.to }, base: B() });
  }
  // Consistência em 14 dias (duas semanas não sobrepostas)
  const wA = windowRange(addDays(last, -7), 7);
  const rowsA = campaignRows(wA);
  const { orders } = simOrders();
  for (const r of rows7) {
    const a = rowsA.find(x => x.id === r.id);
    if (!a || !r.m.meta || !a.m.meta) continue;
    const vendas = orders.filter(o => o.status === 'aprovado' && o.date >= w14.from && o.date <= w14.to).map(o => ({ o, at: attribute(o) })).filter(x => x.at.kind === 'pago' && x.at.claim.campaignId === r.id && !x.o.repurchase).map(x => netTotal(x.o));
    const G14 = r.m.G + a.m.G;
    const fragil = fragilidade(vendas, G14) || vendas.length < 15;
    recs.push({ id: 'exp-' + r.id, severidade: 'info', impactoCents: r.m.saldoMidia + a.m.saldoMidia, titulo: fragil ? `${r.nome}: meta em duas semanas, volume frágil` : `${r.nome}: candidata à expansão`, evidencia: [`Semana anterior ${(a.m.roas!.n / a.m.roas!.d).toFixed(2).replace('.', ',')}x e última semana ${(r.m.roas!.n / r.m.roas!.d).toFixed(2).replace('.', ',')}x`, `${vendas.length} vendas pagas em 14 dias`, fragil ? 'Retirar a maior venda ou o baixo volume pode mudar a conclusão' : 'Retirar a maior venda não muda o atingimento da meta', 'Custos de ferramentas, equipe e impostos ainda não rateados'], acao: fragil ? 'Acompanhar mais uma semana' : 'Propor aumento gradual de verba (aprovação)', aprovacao: !fragil, tipo: 'Consistência (14 dias)', alvo: { view: 'trafego', campaignId: r.id, from: w14.from, to: w14.to }, base: B() });
  }
  // Funil por anúncio
  for (const c of ds().campaigns) for (const row of adRows(c.id, w3)) {
    const { fun, ad } = row;
    if (fun.clicks > 30 && fun.visits / fun.clicks < 0.5) recs.push({ id: 'fun-' + ad.id, severidade: 'alta', impactoCents: row.m.G, titulo: `${ad.nome}: cliques sem visitas válidas`, evidencia: [`${fun.clicks} cliques e ${fun.visits} visitas em 3 dias (${Math.round((100 * fun.visits) / fun.clicks)}%)`, `Mudança registrada: ${c.mudancas.map(m => m.texto).join('; ') || '—'}`, 'Hipótese: link ou carregamento da página'], acao: 'Conferir link e tempo de carregamento', aprovacao: false, tipo: 'Gargalo de funil', alvo: { view: 'trafego', campaignId: c.id, adId: ad.id, from: w3.from, to: w3.to }, base: B() });
  }
  // Criativo vencedor
  const allAds = ds().campaigns.flatMap(c => adRows(c.id, w7).map(a => ({ ...a, cid: c.id, cnome: c.nome }))).filter(a => a.m.N >= 3).sort((a, b) => b.m.saldoMidia - a.m.saldoMidia);
  const ads = allAds;
  if (ads[0] && ads[0].m.meta) recs.push({ id: 'var-' + ads[0].ad.id, severidade: 'info', impactoCents: ads[0].m.saldoMidia, titulo: `${ads[0].ad.nome}: criativo vencedor (${ads[0].cnome})`, evidencia: [`ROAS ${(ads[0].m.roas!.n / ads[0].m.roas!.d).toFixed(2).replace('.', ',')}x em 7 dias, ${ads[0].m.N} pedidos`, `Gancho: "${ads[0].ad.hook}"`], acao: 'Gerar 3 variações no estúdio', aprovacao: false, tipo: 'Aprendizado', alvo: { view: 'trafego', campaignId: ads[0].cid, adId: ads[0].ad.id, from: w7.from, to: w7.to }, base: B() });
  return recs.sort((a, b) => SEV[a.severidade] - SEV[b.severidade] || b.impactoCents - a.impactoCents);
}

export function informedRecs(): Rec[] {
  return [
    { id: 'inf-origem', severidade: 'alta', impactoCents: 21021, titulo: 'ROAS pago não confirmado para Run e Iron', evidencia: ['Pedidos não separados por origem (pago, orgânico, sem origem)', 'Índices de 1,20x e 1,41x são relações globais'], acao: 'Exportar pedidos do checkout com origem e associar às campanhas', aprovacao: false, tipo: 'Qualidade de dados', alvo: { view: 'vendas', productId: 'run', from: '', to: '' }, base: 'informados' },
    { id: 'inf-iron-datas', severidade: 'media', impactoCents: 9200, titulo: 'Confirmar o período da Iron', evidencia: ['Sem datas, a Iron fica fora de qualquer filtro de período', 'A soma de R$ 210,21 não é um fechamento semanal reconciliado'], acao: 'Informar data inicial e final dos totais da Iron', aprovacao: false, tipo: 'Qualidade de dados', alvo: { view: 'visao-geral', productId: 'iron', from: '', to: '' }, base: 'informados' },
    { id: 'inf-limite', severidade: 'media', impactoCents: 0, titulo: 'Limite de perda pendente em Run e Iron', evidencia: ['Nenhum teto aprovado cadastrado'], acao: 'Definir limite de perda por campanha', aprovacao: true, tipo: 'Alerta imediato', alvo: { view: 'trafego', from: '', to: '' }, base: 'informados' },
  ];
}

export { ATTRIBUTION_RULE, metaAtingida, campaignOfAd };
export type { Order };
