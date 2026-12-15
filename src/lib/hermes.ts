// Motor de decisão do Hermes v1.0 — funções puras e testáveis. Valores em centavos.
import { Ratio, ratio, addDays } from './format';

export const META_NUM = 150; // 1,50x em centésimos

export type Band = 'na' | 'perda' | 'apertado' | 'promissor' | 'bom' | 'muito-bom' | 'excelente';
export const BAND_LABEL: Record<Band, string> = {
  na: 'Não aplicável', perda: 'Perda após mídia', apertado: 'Apertado', promissor: 'Promissor',
  bom: 'Bom', 'muito-bom': 'Muito bom', excelente: 'Excelente',
};
export const BAND_TONE: Record<Band, 'neg' | 'warn' | 'pos' | 'neutral'> = {
  na: 'neutral', perda: 'neg', apertado: 'warn', promissor: 'warn', bom: 'pos', 'muito-bom': 'pos', excelente: 'pos',
};

/** Classifica pelo valor exato (comparação por multiplicação cruzada; sem arredondar). Limite inferior incluído. */
export function band(R: number, G: number): Band {
  if (G <= 0) return 'na';
  const x = R * 100; // compara com G*k
  if (x < G * 100) return 'perda';
  if (x < G * 120) return 'apertado';
  if (x < G * 140) return 'promissor';
  if (x < G * 160) return 'bom';
  if (x < G * 200) return 'muito-bom';
  return 'excelente';
}
export function metaAtingida(R: number, G: number): boolean | null {
  if (G <= 0) return null;
  return R * 100 >= G * META_NUM;
}

export type Metrics = {
  G: number; R: number; N: number; T: number | null;
  roas: Ratio | null; // R ÷ G (null => não aplicável)
  saldoMidia: number; // R − G
  retornoPct: number | null; margemPct: number | null;
  cpa: number | null; ticket: number | null; cpaMeta: number | null;
  saldoGlobal: number | null; faltaMeta: number;
  band: Band; meta: boolean | null;
};

export function metrics(G: number, R: number, N: number, T: number | null = null): Metrics {
  return {
    G, R, N, T,
    roas: ratio(R, G),
    saldoMidia: R - G,
    retornoPct: G > 0 ? (100 * (R - G)) / G : null,
    margemPct: R > 0 ? (100 * (R - G)) / R : null,
    cpa: N > 0 ? G / N : null, // gasto positivo e zero pedidos => sem valor
    ticket: N > 0 ? R / N : null,
    cpaMeta: N > 0 ? R / N / 1.5 : null,
    saldoGlobal: T == null ? null : T - G,
    faltaMeta: Math.max(0, (3 * G - 2 * R) / 2),
    band: band(R, G),
    meta: metaAtingida(R, G),
  };
}

/** Relação global (receita total ÷ mídia). Nunca é ROAS pago. */
export const relacaoGlobal = (T: number, G: number) => ratio(T, G);

// ---------- Compensação entre campanhas ----------
export type CompItem = { id: string; label: string; G: number; R: number };
export type Compensation = {
  G: number; R: number; roas: Ratio | null; saldo: number;
  positivos: number; perdas: number; consumidoPct: number | null; // null => inaplicável
  ganhadores: CompItem[]; perdedores: CompItem[]; semAlocacao: number;
  mensagem: string;
};
export function compensation(items: CompItem[], gastoSemAlocacao = 0, fmt: (c: number) => string = c => String(c)): Compensation {
  const G = items.reduce((a, i) => a + i.G, 0) + gastoSemAlocacao;
  const R = items.reduce((a, i) => a + i.R, 0);
  const ganhadores = items.filter(i => i.R - i.G > 0).sort((a, b) => (b.R - b.G) - (a.R - a.G));
  const perdedores = items.filter(i => i.R - i.G < 0).sort((a, b) => (a.R - a.G) - (b.R - b.G));
  const positivos = ganhadores.reduce((a, i) => a + (i.R - i.G), 0);
  const perdas = perdedores.reduce((a, i) => a + (i.G - i.R), 0) + gastoSemAlocacao;
  const consumidoPct = positivos > 0 ? (100 * perdas) / positivos : null;
  let mensagem: string;
  if (positivos === 0) mensagem = 'Nenhuma campanha gerou saldo positivo após mídia; percentual de compensação inaplicável.';
  else if (perdas === 0) mensagem = `Nenhuma perda no período: ${fmt(positivos)} de saldo positivo preservados.`;
  else if (perdedores.length === 1 && ganhadores.length === 1 && !gastoSemAlocacao)
    mensagem = `A campanha ${perdedores[0].label} consumiu ${fmt(perdas)} dos ${fmt(positivos)} gerados pela campanha ${ganhadores[0].label} após mídia.`;
  else
    mensagem = `${perdedores.length} ${perdedores.length === 1 ? 'campanha com perda consumiu' : 'campanhas com perda consumiram'}${gastoSemAlocacao ? ' (com verba sem alocação)' : ''} ${fmt(perdas)} dos ${fmt(positivos)} gerados por ${ganhadores.length} ${ganhadores.length === 1 ? 'campanha positiva' : 'campanhas positivas'} após mídia.`;
  return { G, R, roas: ratio(R, G), saldo: R - G, positivos, perdas, consumidoPct, ganhadores, perdedores, semAlocacao: gastoSemAlocacao, mensagem };
}

// ---------- Pedidos ----------
export type OrderStatus = 'aprovado' | 'pix_pendente' | 'boleto_gerado' | 'reembolsado' | 'estornado' | 'cancelado';
export type Claim = { campaignId: string; adsetId?: string; adId?: string; creativeId?: string; ts: string; source: 'utm' | 'pixel'; productId: string };
export type OrderEvent = {
  eventId: string; orderId: string; ts: string; date: string; productId: string; status: OrderStatus;
  grossCents: number; feeCents: number; netCents: number | null; // líquido informado pelo checkout, se houver
  bumpGrossCents: number; bumpFeeCents: number; bumpNetCents: number | null;
  claims: Claim[]; organicPageId?: string; organicVideoId?: string; repurchase?: boolean; base: 'simulacao' | 'teste' | 'real';
};
export type Order = OrderEvent & { events: number };

export type NormalizeStats = { eventos: number; duplicados: number; unicos: number; aprovados: number; pendentes: number; devolvidos: number };
/** Um pedido por ID: o último evento define o estado; eventos idênticos repetidos são descartados. */
export function normalizeOrders(events: OrderEvent[]): { orders: Order[]; stats: NormalizeStats } {
  const map = new Map<string, Order>();
  const seen = new Set<string>();
  let dup = 0;
  for (const e of [...events].sort((a, b) => a.ts.localeCompare(b.ts))) {
    const key = e.orderId + '|' + e.status;
    if (seen.has(key)) { dup++; continue; }
    seen.add(key);
    const prev = map.get(e.orderId);
    map.set(e.orderId, { ...e, events: (prev?.events ?? 0) + 1, date: prev?.date ?? e.date });
  }
  const orders = [...map.values()];
  return {
    orders,
    stats: {
      eventos: events.length, duplicados: dup, unicos: orders.length,
      aprovados: orders.filter(o => o.status === 'aprovado').length,
      pendentes: orders.filter(o => o.status === 'pix_pendente' || o.status === 'boleto_gerado').length,
      devolvidos: orders.filter(o => o.status === 'reembolsado' || o.status === 'estornado').length,
    },
  };
}
/** Líquido sem descontar a taxa duas vezes: se o checkout já informou o líquido, usa-o. */
export const netMain = (o: OrderEvent) => (o.netCents != null ? o.netCents : o.grossCents - o.feeCents);
export const netBump = (o: OrderEvent) => (o.bumpNetCents != null ? o.bumpNetCents : o.bumpGrossCents - o.bumpFeeCents);
export const netTotal = (o: OrderEvent) => (o.status === 'aprovado' ? netMain(o) + netBump(o) : 0);

export const ATTRIBUTION_RULE = 'Último clique pago (UTM do checkout ou pixel do mesmo produto) em até 7 dias antes da compra';
export type Attribution = { kind: 'pago'; claim: Claim; descartadas: number } | { kind: 'organico'; pageId: string; videoId?: string } | { kind: 'desconhecida' };
export function attribute(o: OrderEvent): Attribution {
  const minTs = addDays(o.ts.slice(0, 10), -7);
  const valid = o.claims.filter(c => c.productId === o.productId && c.ts <= o.ts && c.ts.slice(0, 10) >= minTs);
  if (valid.length) {
    const last = valid.reduce((a, b) => (b.ts > a.ts ? b : a));
    return { kind: 'pago', claim: last, descartadas: o.claims.length - 1 };
  }
  if (o.organicPageId) return { kind: 'organico', pageId: o.organicPageId, videoId: o.organicVideoId };
  return { kind: 'desconhecida' };
}

// ---------- Agregação por janela ----------
export type SpendRow = { date: string; campaignId: string; adsetId: string; adId: string; cents: number; impressions: number; clicks: number; visits: number; initiated: number };
export type Agg = { G: number; R: number; N: number; Rentrada: number; Radicional: number; recompra: number; organico: number; desconhecida: number; T: number };
export function emptyAgg(): Agg { return { G: 0, R: 0, N: 0, Rentrada: 0, Radicional: 0, recompra: 0, organico: 0, desconhecida: 0, T: 0 }; }

export type AggFilter = { from: string; to: string; campaignIds?: Set<string>; productIds?: Set<string> };
export function aggregate(orders: Order[], spend: SpendRow[], f: AggFilter, groupBy?: (c: Claim) => string) {
  const total = emptyAgg();
  const groups = new Map<string, Agg>();
  const g = (k: string) => { if (!groups.has(k)) groups.set(k, emptyAgg()); return groups.get(k)!; };
  for (const s of spend) {
    if (s.date < f.from || s.date > f.to) continue;
    if (f.campaignIds && !f.campaignIds.has(s.campaignId)) continue;
    total.G += s.cents;
    if (groupBy) g(groupBy({ campaignId: s.campaignId, adsetId: s.adsetId, adId: s.adId, ts: '', source: 'utm', productId: '' })).G += s.cents;
  }
  for (const o of orders) {
    if (o.status !== 'aprovado' || o.date < f.from || o.date > f.to) continue;
    if (f.productIds && !f.productIds.has(o.productId)) continue;
    const v = netTotal(o);
    const a = attribute(o);
    if (f.campaignIds && (a.kind !== 'pago' || !f.campaignIds.has(a.claim.campaignId))) continue;
    total.T += v;
    if (a.kind === 'pago') {
      if (o.repurchase) { total.recompra += v; continue; }
      total.R += v; total.N += 1; total.Rentrada += netMain(o); total.Radicional += netBump(o);
      if (groupBy) { const x = g(groupBy(a.claim)); x.R += v; x.N += 1; x.T += v; x.Rentrada += netMain(o); x.Radicional += netBump(o); }
    } else if (a.kind === 'organico') total.organico += v;
    else total.desconhecida += v;
  }
  return { total, groups };
}

/** Sensibilidade: se retirar a maior venda muda o atingimento da meta, é frágil. */
export function fragilidade(vendas: number[], G: number): boolean {
  if (!vendas.length || G <= 0) return false;
  const R = vendas.reduce((a, b) => a + b, 0);
  const max = Math.max(...vendas);
  return metaAtingida(R, G) !== metaAtingida(R - max, G);
}

export type WindowKey = '1' | '3' | '7' | '14' | '30';
export const WINDOWS: { key: WindowKey; label: string; days: number }[] = [
  { key: '1', label: 'Últimas 24 horas (ontem)', days: 1 },
  { key: '3', label: 'Últimos 3 dias completos', days: 3 },
  { key: '7', label: 'Últimos 7 dias completos', days: 7 },
  { key: '14', label: 'Últimos 14 dias completos', days: 14 },
  { key: '30', label: 'Últimos 30 dias (gerencial)', days: 30 },
];
export function windowRange(lastComplete: string, days: number) { return { from: addDays(lastComplete, -(days - 1)), to: lastComplete }; }

/** Decisão sugerida pela régua (seção 5). */
export function decisao(m: Metrics, maduro: boolean): string {
  if (m.G === 0) return 'Sem gasto no período';
  if (!maduro) return 'Janela parcial: observar, sem concluir';
  if (m.band === 'perda') return 'Priorizar revisão da campanha deficitária';
  if (!m.meta) return 'Rodar um teste por vez';
  return 'Acompanhar consistência antes de expandir';
}
