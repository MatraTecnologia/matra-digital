// Dados informados pela equipe (totais). Não inventar dias, vendas, atribuição ou campanhas.
export type InformedProduct = {
  id: string; nome: string; nicho: string; periodo: { from: string; to: string } | null;
  liquidoCents: number; midiaCents: number; pedidos: number | null; nota: string;
};
export const INFORMED_PRODUCTS: InformedProduct[] = [
  { id: 'run', nome: 'Run (Run5K)', nicho: 'Esportes', periodo: { from: '2026-12-07', to: '2026-12-15' }, liquidoCents: 70200, midiaCents: 58379, pedidos: null, nota: 'Totais informados; origem dos pedidos não separada.' },
  { id: 'iron', nome: 'Iron', nicho: 'Esportes', periodo: null, liquidoCents: 31400, midiaCents: 22200, pedidos: null, nota: 'Datas a confirmar. Crescimento informado de 600 seguidores orgânicos em cinco dias; total atual não informado.' },
];
export const INFORMED_HISTORY = {
  liquidoCents: 113785, vendas: 51,
  nota: 'Referência histórica de ticket líquido. Não generalizar para produtos com outras taxas e não somar a Run e Iron.',
};
export const INFORMED_SYNC = 'Lançamento manual — sem sincronização automática';

/** Filtro de datas sobre totais: só inclui produto cujo período inteiro cabe no filtro; período desconhecido nunca é atribuído. */
export function informedInRange(p: InformedProduct, from: string | null, to: string | null): 'incluido' | 'sem-periodo' | 'parcial' | 'fora' {
  if (!from || !to) return 'incluido';
  if (!p.periodo) return 'sem-periodo';
  if (p.periodo.from >= from && p.periodo.to <= to) return 'incluido';
  if (p.periodo.to < from || p.periodo.from > to) return 'fora';
  return 'parcial';
}

import { relacaoGlobal } from '../lib/hermes';
/** Resumo dos totais informados sob filtros; nunca classifica relação global como ROAS pago. */
export function informedSummary(o: { from: string | null; to: string | null; productId?: string; ironPeriodo?: { from: string; to: string } | null }) {
  const prods = INFORMED_PRODUCTS.map(p => (p.id === 'iron' && o.ironPeriodo ? { ...p, periodo: o.ironPeriodo } : p)).filter(p => !o.productId || p.id === o.productId);
  const rows = prods.map(p => ({ p, inc: informedInRange(p, o.from, o.to) }));
  const inc = rows.filter(r => r.inc === 'incluido').map(r => r.p);
  const T = inc.reduce((a, p) => a + p.liquidoCents, 0);
  const G = inc.reduce((a, p) => a + p.midiaCents, 0);
  return {
    rows: inc.map(p => ({ ...p, saldo: p.liquidoCents - p.midiaCents, relacao: relacaoGlobal(p.liquidoCents, p.midiaCents), roasPago: 'não confirmado' as const })),
    excluidos: rows.filter(r => r.inc !== 'incluido').map(r => ({ nome: r.p.nome, motivo: r.inc === 'sem-periodo' ? 'Período não confirmado: não entra em filtro de datas' : r.inc === 'parcial' ? 'Período informado só se sobrepõe em parte; totais não podem ser divididos por dia' : 'Fora do período filtrado' })),
    T, G, saldo: T - G, relacao: relacaoGlobal(T, G), roasPago: 'não confirmado' as const,
    reconciliado: false,
  };
}
