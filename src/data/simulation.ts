// Base totalmente fictícia e isolada, marcada "Simulação". Nunca é misturada a dados informados.
import { addDays, rangeDays } from '../lib/format';
import type { OrderEvent, SpendRow, Claim, OrderStatus } from '../lib/hermes';

export const SIM_END = '2026-12-14'; // último dia completo
export const SIM_START = addDays(SIM_END, -29);

export type SimPage = { id: string; nome: string; nicho: string; followers: number; productIds: string[] };
export type SimProduct = { id: string; nome: string; nicho: string; subcategoria: string; operacao: string; cpaRefCents: number | null; checkout: 'ok' | 'falha'; checkoutNota?: string };
export type SimAd = { id: string; nome: string; creativeId: string; creativeNome: string; hook: string };
export type SimAdset = { id: string; nome: string; publico: string; aprendizado: string; ads: SimAd[] };
export type SimCampaign = {
  id: string; nome: string; productId: string; pageId: string; startOffset: number; diaCents: number; roas: number;
  limitePerdaCents: number | null; adsets: SimAdset[]; mudancas: { date: string; texto: string }[];
};

export const SIM_PAGES: SimPage[] = [
  { id: 'sp-run', nome: 'Corre Comigo (Sim.)', nicho: 'Esportes', followers: 1320, productIds: ['sp-run5k'] },
  { id: 'sp-iron', nome: 'Iron Diário (Sim.)', nicho: 'Esportes', followers: 980, productIds: ['sp-iron'] },
  { id: 'sp-futsal', nome: 'Futsal em 30s (Sim.)', nicho: 'Esportes', followers: 1105, productIds: ['sp-futsal'] },
  { id: 'sp-fe1', nome: 'Fé no Dia (Sim.)', nicho: 'Conteúdo cristão', followers: 640, productIds: ['sp-fe'] },
  { id: 'sp-fe2', nome: 'Palavra Curta (Sim.)', nicho: 'Conteúdo cristão', followers: 410, productIds: ['sp-fe'] },
];
export const SIM_PRODUCTS: SimProduct[] = [
  { id: 'sp-run5k', nome: 'Run5K (Sim.)', nicho: 'Esportes', subcategoria: 'Corrida', operacao: 'Esportes · Corrida', cpaRefCents: 1750, checkout: 'ok' },
  { id: 'sp-iron', nome: 'Iron (Sim.)', nicho: 'Esportes', subcategoria: 'Musculação', operacao: 'Esportes · Musculação', cpaRefCents: 1800, checkout: 'ok' },
  { id: 'sp-futsal', nome: 'Futsal (Sim.)', nicho: 'Esportes', subcategoria: 'Futsal', operacao: 'Esportes · Futsal', cpaRefCents: null, checkout: 'falha', checkoutNota: 'Verificação do link do checkout falhou às 16:40 (simulado)' },
  { id: 'sp-fe', nome: 'Devocional A (Sim.)', nicho: 'Conteúdo cristão', subcategoria: 'Devocional', operacao: 'Cristão · Devocional', cpaRefCents: null, checkout: 'ok' },
];

const ad = (id: string, nome: string, hook: string): SimAd => ({ id, nome, creativeId: 'cr-' + id, creativeNome: 'Criativo ' + nome, hook });
export const SIM_CAMPAIGNS: SimCampaign[] = [
  { id: 'c-a', nome: 'Run5K | Público aberto A', productId: 'sp-run5k', pageId: 'sp-run', startOffset: 0, diaCents: 9000, roas: 2.05, limitePerdaCents: 60000,
    adsets: [{ id: 'as-a1', nome: 'Aberto BR 18-55', publico: 'Aberto', aprendizado: 'Concluído', ads: [ad('ad-a1', 'A1 · Andar também conta', 'Você não precisa correr rápido para completar 5 km'), ad('ad-a2', 'A2 · Semana 1', 'Como é a semana 1 do plano')] }], mudancas: [] },
  { id: 'c-b', nome: 'Run5K | Público aberto B', productId: 'sp-run5k', pageId: 'sp-run', startOffset: 0, diaCents: 4500, roas: 0.4, limitePerdaCents: 30000,
    adsets: [{ id: 'as-b1', nome: 'Aberto BR 25-45', publico: 'Aberto', aprendizado: 'Limitado', ads: [ad('ad-b1', 'B1 · Tênis certo', 'O tênis certo para começar'), ad('ad-b2', 'B2 · Prova de 5 km', 'Sua primeira prova')] }], mudancas: [{ date: addDays(SIM_END, -9), texto: 'Troca de criativo B2' }] },
  { id: 'c-c', nome: 'Iron | Público aberto', productId: 'sp-iron', pageId: 'sp-iron', startOffset: 0, diaCents: 7000, roas: 1.45, limitePerdaCents: 50000,
    adsets: [{ id: 'as-c1', nome: 'Aberto BR 18-45', publico: 'Aberto', aprendizado: 'Concluído', ads: [ad('ad-c1', 'C1 · Sem improviso', 'Chegou na academia e não sabe o que treinar?'), ad('ad-c2', 'C2 · Ficha pronta', 'Ficha pronta para cada dia')] }], mudancas: [] },
  { id: 'c-d', nome: 'Iron | Remarketing', productId: 'sp-iron', pageId: 'sp-iron', startOffset: 10, diaCents: 2500, roas: 1.75, limitePerdaCents: null,
    adsets: [{ id: 'as-d1', nome: 'Visitantes 14 dias', publico: 'Remarketing', aprendizado: 'Em aprendizado', ads: [ad('ad-d1', 'D1 · Prova social sem depoimento', 'Ainda pensando na ficha?')] }], mudancas: [] },
  { id: 'c-e', nome: 'Futsal | Teste de criativo', productId: 'sp-futsal', pageId: 'sp-futsal', startOffset: 5, diaCents: 5000, roas: 1.08, limitePerdaCents: 40000,
    adsets: [{ id: 'as-e1', nome: 'Aberto BR 16-50', publico: 'Aberto', aprendizado: 'Concluído', ads: [ad('ad-e1', 'E1 · Falta acumulada', 'Você sabe o que é falta acumulada?'), ad('ad-e2', 'E2 · Rodízio 3-1', 'Seu filho joga e você não entende o rodízio?')] }], mudancas: [{ date: addDays(SIM_END, -6), texto: 'Novo link da página intermediária' }] },
  { id: 'c-f', nome: 'Devocional A | Teste', productId: 'sp-fe', pageId: 'sp-fe1', startOffset: 26, diaCents: 4000, roas: 0, limitePerdaCents: null,
    adsets: [{ id: 'as-f1', nome: 'Aberto BR 25-60', publico: 'Aberto', aprendizado: 'Em aprendizado', ads: [ad('ad-f1', 'F1 · Constância', 'Você começa planos de leitura e para?')] }], mudancas: [] },
];
export const SHARED_BUDGET = { id: 'shared-esportes', nome: 'Verba compartilhada Esportes (CBO sem divisão confiável)', startOffset: 20, diaCents: 1200 };
export const SIM_SYNC = '15/12/2026 06:00 (Simulação)';

function mulberry32(a: number) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export type SimDataset = { spend: SpendRow[]; events: OrderEvent[] };
let cache: SimDataset | null = null;
export function simDataset(): SimDataset {
  if (cache) return cache;
  const rnd = mulberry32(20261215);
  const spend: SpendRow[] = [];
  const events: OrderEvent[] = [];
  const days = rangeDays(SIM_START, SIM_END);
  let oc = 1000;
  const ts = (d: string, h: number) => `${d}T${String(Math.min(23, Math.max(0, h))).padStart(2, '0')}:${String(Math.floor(rnd() * 60)).padStart(2, '0')}:00-03:00`;
  const mkOrder = (date: string, productId: string, claims: Claim[], extra: Partial<OrderEvent> = {}) => {
    const id = 'SIM-' + oc++;
    const r = rnd();
    const status: OrderStatus = r < 0.04 ? 'pix_pendente' : r < 0.06 ? 'boleto_gerado' : 'aprovado';
    const informaLiquido = rnd() < 0.5;
    const bump = rnd() < 0.25;
    const hour = 8 + Math.floor(rnd() * 14);
    const e: OrderEvent = {
      eventId: id + '-1', orderId: id, ts: ts(date, hour), date, productId, status,
      grossCents: 2990, feeCents: 360, netCents: informaLiquido ? 2630 : null,
      bumpGrossCents: bump ? 990 : 0, bumpFeeCents: bump ? 120 : 0, bumpNetCents: bump && informaLiquido ? 870 : bump ? null : 0,
      claims: claims.map(c => ({ ...c, ts: ts(date, hour - 1) })), repurchase: rnd() < 0.03, base: 'simulacao', ...extra,
    };
    events.push(e);
    if (rnd() < 0.04) events.push({ ...e, eventId: id + '-dup' }); // evento duplicado do webhook
    if (status === 'aprovado' && rnd() < 0.035) {
      const d2 = addDays(date, 2);
      if (d2 <= SIM_END) events.push({ ...e, eventId: id + '-ref', status: rnd() < 0.7 ? 'reembolsado' : 'estornado', ts: ts(d2, 12) });
    }
  };
  days.forEach((date, i) => {
    for (const c of SIM_CAMPAIGNS) {
      if (i < c.startOffset) continue;
      const ads = c.adsets.flatMap(s => s.ads.map(a => ({ s, a })));
      const daySpend = Math.round(c.diaCents * (0.8 + rnd() * 0.4));
      ads.forEach(({ s, a }, k) => {
        const share = ads.length === 1 ? 1 : k === 0 ? 0.6 : 0.4;
        const cents = Math.round(daySpend * share);
        const imp = Math.round(cents * (2.2 + rnd()));
        const clicks = Math.round(imp * 0.013);
        const visits = Math.round(clicks * (a.id === 'ad-e2' && date >= addDays(SIM_END, -6) ? 0.32 : 0.86));
        const initiated = Math.round(visits * 0.14);
        spend.push({ date, campaignId: c.id, adsetId: s.id, adId: a.id, cents, impressions: imp, clicks, visits, initiated });
        const boost = c.id === 'c-a' ? (k === 0 ? 1.25 : 0.62) : 1;
        const exp = (cents * c.roas * boost * (0.75 + rnd() * 0.5)) / 2800;
        let n = Math.floor(exp) + (rnd() < exp % 1 ? 1 : 0);
        while (n-- > 0) {
          const claims: Claim[] = [{ campaignId: c.id, adsetId: s.id, adId: a.id, creativeId: a.creativeId, ts: '', source: 'utm', productId: c.productId }];
          const other = SIM_CAMPAIGNS.find(o => o.productId === c.productId && o.id !== c.id && i >= o.startOffset);
          if (other && rnd() < 0.12) claims.unshift({ campaignId: other.id, adsetId: other.adsets[0].id, adId: other.adsets[0].ads[0].id, ts: '', source: 'pixel', productId: c.productId });
          if (rnd() < 0.05) claims.push({ campaignId: 'c-c', adsetId: 'as-c1', adId: 'ad-c1', ts: '', source: 'pixel', productId: c.productId === 'sp-iron' ? 'sp-run5k' : 'sp-iron' });
          mkOrder(date, c.productId, claims);
        }
      });
    }
    if (i >= SHARED_BUDGET.startOffset) spend.push({ date, campaignId: SHARED_BUDGET.id, adsetId: 'shared', adId: 'shared', cents: SHARED_BUDGET.diaCents, impressions: 900, clicks: 11, visits: 9, initiated: 1 });
    for (const p of SIM_PAGES) {
      const n = Math.floor(rnd() * (p.followers > 1000 ? 2.4 : 1.4));
      for (let k = 0; k < n; k++) mkOrder(date, p.productIds[0], [], { organicPageId: p.id, organicVideoId: `vid-${p.id}-${date}` });
    }
    const u = rnd() < 0.55 ? 1 : 0;
    for (let k = 0; k < u; k++) mkOrder(date, SIM_PRODUCTS[Math.floor(rnd() * 3)].id, []);
  });
  cache = { spend, events };
  return cache;
}

export const simCampaign = (id: string) => SIM_CAMPAIGNS.find(c => c.id === id);
export const simProduct = (id: string) => SIM_PRODUCTS.find(p => p.id === id);
export const simPage = (id: string) => SIM_PAGES.find(p => p.id === id);
export function campaignOfAd(adId: string) {
  for (const c of SIM_CAMPAIGNS) for (const s of c.adsets) for (const a of s.ads) if (a.id === adId) return { c, s, a };
  return null;
}
