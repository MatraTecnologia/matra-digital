// Financeiro, participação e metas — funções puras, valores em centavos.

export type CostCategory = 'variaveis' | 'ferramentas' | 'equipe' | 'tributos' | 'outros';
export const COST_LABEL: Record<CostCategory, string> = {
  variaveis: 'Custos variáveis', ferramentas: 'Ferramentas', equipe: 'Equipe', tributos: 'Tributos informados', outros: 'Outros custos',
};
export type Rateio = 'direto' | 'receita' | 'gasto' | 'igual';
export const RATEIO_LABEL: Record<Rateio, string> = { direto: 'Direto no produto', receita: 'Proporcional à receita líquida', gasto: 'Proporcional ao gasto de mídia', igual: 'Igual entre produtos ativos' };
export type Cost = { id: string; base: 'informados' | 'simulacao' | 'reais'; category: CostCategory; label: string; cents: number; from: string; to: string; rateio: Rateio; productId?: string };

export type DreLine = { key: string; label: string; cents: number | null; sign: 1 | -1 | 0; status: 'ok' | 'pendente' | 'informativo'; note?: string };
export type DreInput = {
  bruto: number | null; taxas: number | null; liquidoInformado: boolean; liquido: number; midia: number;
  costs: Cost[]; requiredCategories?: CostCategory[];
};
export function buildDRE(i: DreInput) {
  const lines: DreLine[] = [];
  lines.push({ key: 'bruto', label: 'Receita bruta', cents: i.bruto, sign: 0, status: i.bruto == null ? 'pendente' : 'informativo', note: i.bruto == null ? 'Checkout informou apenas o líquido' : undefined });
  lines.push({
    key: 'taxas', label: 'Taxas do checkout', cents: i.taxas, sign: 0,
    status: i.taxas == null ? 'pendente' : 'informativo',
    note: i.liquidoInformado ? 'Já deduzidas pelo checkout — não descontadas de novo' : 'Deduzidas para chegar ao líquido',
  });
  lines.push({ key: 'liquido', label: 'Receita líquida de checkout', cents: i.liquido, sign: 1, status: 'ok' });
  lines.push({ key: 'midia', label: 'Mídia (gasto efetivo)', cents: i.midia, sign: -1, status: 'ok' });
  const req = i.requiredCategories ?? ['variaveis', 'ferramentas', 'equipe', 'tributos', 'outros'];
  let pend = 0;
  let total = i.liquido - i.midia;
  for (const cat of ['variaveis', 'ferramentas', 'equipe', 'tributos', 'outros'] as CostCategory[]) {
    const cs = i.costs.filter(c => c.category === cat);
    if (!cs.length) {
      const pendente = req.includes(cat);
      if (pendente) pend++;
      lines.push({ key: cat, label: COST_LABEL[cat], cents: null, sign: -1, status: pendente ? 'pendente' : 'ok', note: pendente ? 'Sem lançamento no período' : 'Sem custo' });
    } else {
      const v = cs.reduce((a, c) => a + c.cents, 0);
      total -= v;
      lines.push({ key: cat, label: COST_LABEL[cat], cents: v, sign: -1, status: 'ok', note: cs.length + (cs.length === 1 ? ' lançamento' : ' lançamentos') });
    }
  }
  return { lines, saldoAposMidia: i.liquido - i.midia, resultado: total, pendentes: pend, provisorio: pend > 0 };
}

/** Rateio de um custo compartilhado entre produtos; preserva centavos (maior resto). */
export function ratear(cents: number, pesos: Record<string, number>): Record<string, number> {
  const ks = Object.keys(pesos);
  const soma = ks.reduce((a, k) => a + Math.max(0, pesos[k]), 0);
  const out: Record<string, number> = {};
  if (!ks.length) return out;
  if (soma <= 0) return Object.fromEntries(ks.map(k => [k, 0]));
  const raw = ks.map(k => ({ k, v: (cents * Math.max(0, pesos[k])) / soma }));
  let rest = cents - raw.reduce((a, r) => a + Math.floor(r.v), 0);
  raw.sort((a, b) => (b.v % 1) - (a.v % 1));
  for (const r of raw) { out[r.k] = Math.floor(r.v) + (rest > 0 ? 1 : 0); if (rest > 0) rest--; }
  return out;
}

// ---------- Participação (simulação, nunca movimenta dinheiro) ----------
export type Participant = { id: string; name: string; mode: 'pct' | 'fixo' | 'indefinido'; value: number /* pct em centésimos de % ou centavos */ };
export type ParticipationResult =
  | { status: 'a-definir'; msg: string }
  | { status: 'sem-base'; msg: string }
  | { status: 'bloqueado'; msg: string }
  | { status: 'ok'; rows: { id: string; name: string; cents: number }[]; retido: number; msg: string };

export function simulateParticipation(base: number | null, ps: Participant[]): ParticipationResult {
  const defined = ps.filter(p => p.mode !== 'indefinido');
  if (base == null) return { status: 'a-definir', msg: 'A definir: base acordada ainda não escolhida.' };
  if (!defined.length) return { status: 'a-definir', msg: 'A definir: nenhuma regra de participação cadastrada.' };
  if (base <= 0) return { status: 'sem-base', msg: 'Sem base positiva no período: nada a distribuir. Prejuízo não é distribuído como ganho.' };
  const pctSum = defined.filter(p => p.mode === 'pct').reduce((a, p) => a + p.value, 0); // centésimos de %
  if (pctSum > 10000) return { status: 'bloqueado', msg: `Bloqueado: percentuais somam ${(pctSum / 100).toFixed(2).replace('.', ',')}%, acima de 100% da base.` };
  const fixo = defined.filter(p => p.mode === 'fixo').reduce((a, p) => a + p.value, 0);
  const pctCents = defined.filter(p => p.mode === 'pct').map(p => Math.floor((base * p.value) / 10000));
  const totalPct = pctCents.reduce((a, b) => a + b, 0);
  if (fixo + totalPct > base) return { status: 'bloqueado', msg: 'Bloqueado: a divisão proposta supera a base disponível.' };
  let i = 0;
  const rows = defined.map(p => ({ id: p.id, name: p.name, cents: p.mode === 'fixo' ? p.value : pctCents[i++] }));
  const retido = base - rows.reduce((a, r) => a + r.cents, 0);
  const pendentes = ps.length - defined.length;
  return { status: 'ok', rows, retido, msg: `Simulação: ${rows.length} participante(s) com regra${pendentes ? `, ${pendentes} a definir` : ''}. Nenhum valor é movimentado.` };
}

// ---------- Metas ----------
export type PageGoal = { pageId: string; name: string; followers: number | null; target: number };
/** Cada página avalia sozinha; uma página acima da meta não compensa outra abaixo. */
export function pageGoals(pages: PageGoal[]) {
  const rows = pages.map(p => ({ ...p, status: p.followers == null ? 'sem-dado' as const : p.followers >= p.target ? 'atingida' as const : 'abaixo' as const }));
  return { rows, atingidas: rows.filter(r => r.status === 'atingida').length, total: rows.length, todas: rows.every(r => r.status === 'atingida') };
}

export type Scenario = { paginas: number; vendasDiaPorPagina: number; ticketCents: number; fatiaOrganica: number; roasPago: number; custosFixosCents: number; dias: number };
export function projectScenario(s: Scenario) {
  const pedidos = s.paginas * s.vendasDiaPorPagina * s.dias;
  const receita = Math.round(pedidos * s.ticketCents);
  const paga = Math.round(receita * (1 - s.fatiaOrganica));
  const midia = s.roasPago > 0 ? Math.round(paga / s.roasPago) : 0;
  const saldo = receita - midia;
  return { pedidos, receita, paga, organica: receita - paga, midia, saldo, resultado: saldo - s.custosFixosCents };
}
