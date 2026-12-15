// Suíte de aceitação compartilhada: roda no Vitest (CLI) e dentro do app (Configurações → Testes).
import { band, metaAtingida, metrics, compensation, normalizeOrders, attribute, aggregate, netMain, OrderEvent } from '../lib/hermes';
import { informedSummary } from '../data/informed';
import { newOperation, parseRequest, duplicateOperation, slots, trackedLink, sensitiveInUrl } from '../lib/operation';
import { seedState, generateBatch, variations, State } from '../store';
import { simRecs } from '../lib/analytics';
import { SIM_CAMPAIGNS, simDataset } from '../data/simulation';
import { requestExternal } from '../services/connectors';
import { simulateParticipation, pageGoals, buildDRE } from '../lib/finance';
import { brlFmt, xFmt, ratio } from '../lib/format';

export type Test = { group: string; name: string; run: () => string | void };
function ok(c: unknown, msg: string): asserts c { if (!c) throw new Error(msg); }
const eq = (a: unknown, b: unknown, msg: string) => ok(JSON.stringify(a) === JSON.stringify(b), `${msg}: esperado ${JSON.stringify(b)}, obtido ${JSON.stringify(a)}`);
const RUN_TEXT = 'Crie uma operação de corrida para iniciantes que querem completar os primeiros 5 km. Produto de R$ 29,90, checkout direto, dois vídeos por dia durante sete dias e campanhas de público aberto.';
const D0 = '2026-12-16';
const fresh = (): State => { const s = seedState(); s.content = []; return s; };
const ev = (o: Partial<OrderEvent>): OrderEvent => ({ eventId: 'e' + Math.random(), orderId: 'P1', ts: '2026-12-10T10:00:00-03:00', date: '2026-12-10', productId: 'p', status: 'aprovado', grossCents: 2990, feeCents: 360, netCents: null, bumpGrossCents: 0, bumpFeeCents: 0, bumpNetCents: 0, claims: [], base: 'teste', ...o });

export const TESTS: Test[] = [
  { group: 'Fluxo', name: 'Criar página de corrida por texto e gerar 14 roteiros em 7 dias; editar um, aprovar outro e preservar após recarregar', run: () => {
    const p = parseRequest(RUN_TEXT);
    eq([p.lex, p.precoCents, p.porDia, p.dias, p.checkoutDireto, p.publicoAberto], ['corrida', 2990, 2, 7, true, true], 'interpretação do pedido');
    const s = fresh(); const op = newOperation({ text: RUN_TEXT, pageIds: ['pg-run'], inicio: D0, responsavel: 'Jeremias' }); s.ops.push(op);
    ok(op.strategy.angulos.length === 3 && new Set(op.strategy.angulos.map(a => a.titulo)).size === 3, 'três ângulos distintos');
    const r = generateBatch(s, op); eq(r.criadas, 14, 'roteiros criados');
    const items = s.content.filter(c => c.opId === op.id);
    items[0].script.gancho = 'Gancho editado pela equipe'; items[0].editado = true; items[1].status = 'aprovado';
    const reloaded: State = JSON.parse(JSON.stringify(s));
    const a = reloaded.content.find(c => c.id === items[0].id)!, b = reloaded.content.find(c => c.id === items[1].id)!;
    ok(a.script.gancho === 'Gancho editado pela equipe' && a.editado, 'edição preservada'); ok(b.status === 'aprovado', 'aprovação preservada');
    return '14 roteiros; edição e aprovação mantidas após serializar e reidratar';
  } },
  { group: 'Fluxo', name: 'Lote de 7 dias para 5 páginas: 70 vagas, sem duplicidade em nova tentativa', run: () => {
    const s = fresh(); const pages = s.pages.map(p => p.id); eq(pages.length, 5, 'páginas');
    eq(slots(pages, D0, 7, 2).length, 70, 'vagas');
    const op = newOperation({ text: RUN_TEXT, pageIds: pages, inicio: D0, responsavel: 'Ryan' }); s.ops.push(op);
    const r1 = generateBatch(s, op, { falharUma: true }); eq([r1.criadas, r1.falhas], [69, 1], 'primeira execução');
    const r2 = generateBatch(s, op); eq([r2.criadas, r2.regeneradas, r2.existentes], [0, 1, 70], 'nova tentativa');
    const r3 = generateBatch(s, op); eq(r3.criadas, 0, 'terceira execução');
    eq(s.content.filter(c => c.opId === op.id).length, 70, 'total de peças');
    eq(new Set(s.content.map(c => c.slotKey)).size, 70, 'chaves únicas');
    return '70 vagas; falha refeita na mesma vaga; nenhuma duplicada';
  } },
  { group: 'Fluxo', name: 'Reexecução não regenera aprovadas sem confirmação', run: () => {
    const s = fresh(); const op = newOperation({ text: RUN_TEXT, pageIds: ['pg-run'], inicio: D0, responsavel: 'Gustavo' }); s.ops.push(op);
    generateBatch(s, op); const it = s.content[0]; it.status = 'aprovado'; const v = JSON.stringify(it.script);
    const r = generateBatch(s, op); ok(r.preservadasAprovadas === 1 && JSON.stringify(it.script) === v, 'aprovada preservada');
    const r2 = generateBatch(s, op, { regenerarAprovadas: true }); ok(r2.regeneradas === 1 && (it.status as string) === 'em-revisao' && it.version === 2, 'regenera só com confirmação');
  } },
  { group: 'Fluxo', name: 'Duplicar para outra subcategoria sem copiar gasto, vendas ou publicações', run: () => {
    const s = fresh(); const src = newOperation({ text: RUN_TEXT, pageIds: ['pg-run'], inicio: D0, responsavel: 'Jeremias' });
    src.funnel.checkoutUrl = 'https://checkout.exemplo/run'; src.campaigns.forEach(c => { c.orcamentoDiaCents = 5000; c.limitePerdaCents = 20000; }); s.ops.push(src); generateBatch(s, src);
    const d = duplicateOperation(src, { subcategoria: 'Corrida — 10 km', pageIds: ['pg-iron'], inicio: D0 });
    ok(d.id !== src.id && d.productId !== src.productId, 'novos IDs'); ok(d.campaigns.every((c, i) => c.id !== src.campaigns[i].id && c.orcamentoDiaCents == null && c.limitePerdaCents == null && c.produtoRef === d.productId), 'campanhas zeradas');
    ok(!s.content.some(c => c.opId === d.id), 'sem publicações/roteiros copiados'); ok(d.funnel.checkoutUrl === '' && !d.gerado, 'destino e histórico zerados');
    ok(d.revisar.length >= 3, 'exige revisão'); ok(d.product.sections.length === src.product.sections.length, 'modelo preservado');
    return `Revisar: ${d.revisar.join('; ')}`;
  } },
  { group: 'Fluxo', name: 'Alerta do Hermes localiza a campanha e devolve criativo ao estúdio com 3 variações', run: () => {
    const recs = simRecs(); const r = recs.find(x => x.alvo.campaignId && x.alvo.adId)!; ok(r, 'alerta com campanha e anúncio');
    const c = SIM_CAMPAIGNS.find(x => x.id === r.alvo.campaignId)!; ok(c, 'campanha correspondente'); const ad = c.adsets.flatMap(s => s.ads).find(a => a.id === r.alvo.adId)!; ok(ad, 'anúncio correspondente');
    const s = fresh(); const res = variations(s, { creativeId: ad.creativeId, nome: ad.nome, hook: ad.hook, productId: c.productId, pageId: 'pg-run', lex: 'corrida', produtoNome: 'Run5K' }, 'Gancho sem pressa');
    eq(res.created.length, 3, 'variações'); const orig = s.content.find(c => c.id === res.parentId)!; ok(orig && orig.script.gancho === ad.hook, 'original preservado');
    ok(s.content.filter(x => x.parentId === res.parentId).every(x => x.hipotese === 'Gancho sem pressa' && x.status === 'em-revisao'), 'hipótese e vínculo');
    return `${r.titulo} → ${c.nome}`;
  } },
  { group: 'Dados informados', name: 'Saldos de Run e Iron sem ROAS pago confirmado; filtro de datas não atribui período à Iron', run: () => {
    const s = informedSummary({ from: null, to: null });
    const run = s.rows.find(r => r.id === 'run')!, iron = s.rows.find(r => r.id === 'iron')!;
    eq([run.saldo, iron.saldo, s.saldo], [11821, 9200, 21021], 'saldos'); eq([xFmt(run.relacao), xFmt(iron.relacao)], ['1,20x', '1,41x'], 'relações globais');
    ok(run.roasPago === 'não confirmado' && s.roasPago === 'não confirmado' && !s.reconciliado, 'ROAS pago não confirmado');
    const f = informedSummary({ from: '2026-12-01', to: '2026-12-31' });
    ok(f.rows.length === 1 && f.rows[0].id === 'run' && f.T === 70200, 'só Run no filtro'); ok(f.excluidos.some(e => e.nome === 'Iron' && /não confirmado/.test(e.motivo)), 'Iron sem período');
    return `Saldo somado ${brlFmt(s.saldo)} (não reconciliado)`;
  } },
  { group: 'Régua', name: 'Compensação A/B do anexo', run: () => {
    const c = compensation([{ id: 'A', label: 'A', G: 30000, R: 60000 }, { id: 'B', label: 'B', G: 10000, R: 4000 }], 0, brlFmt);
    eq([c.G, c.R, c.saldo, c.positivos, c.perdas], [40000, 64000, 24000, 30000, 6000], 'valores'); eq(xFmt(c.roas), '1,60x', 'ROAS consolidado'); eq(c.consumidoPct, 20, 'percentual consumido');
    ok(metaAtingida(c.R, c.G) === true, 'meta geral'); ok(c.mensagem.includes('B consumiu R$ 60,00 dos R$ 300,00'), 'mensagem');
    eq(compensation([{ id: 'x', label: 'x', G: 100, R: 50 }]).consumidoPct, null, 'sem positivos → inaplicável');
    return c.mensagem;
  } },
  { group: 'Régua', name: 'Limites exatos 1,00x, 1,20x, 1,40x, 1,50x, 1,60x e 2,00x', run: () => {
    const G = 10000;
    eq([band(9999, G), band(10000, G), band(11999, G), band(12000, G), band(13999, G), band(14000, G), band(15999, G), band(16000, G), band(19999, G), band(20000, G)], ['perda', 'apertado', 'apertado', 'promissor', 'promissor', 'bom', 'bom', 'muito-bom', 'muito-bom', 'excelente'], 'faixas');
    eq([metaAtingida(14999, G), metaAtingida(15000, G), metaAtingida(14100, G)], [false, true, false], 'meta (1,41x é bom e abaixo da meta)');
    eq([band(70200, 58379), band(31400, 22200)], ['promissor', 'bom'], 'valor exato sem arredondar');
  } },
  { group: 'Régua', name: 'Gasto zero e gasto sem pedidos', run: () => {
    const z = metrics(0, 5000, 2); ok(z.roas === null && z.band === 'na' && z.meta === null && z.retornoPct === null, 'gasto zero não aplicável');
    const n = metrics(3000, 0, 0); ok(n.roas !== null && n.roas.n === 0 && n.cpa === null && n.band === 'perda', 'ROAS zero e CPA sem valor');
    eq(metrics(10000, 12000, 4).faltaMeta, 3000, 'falta para meta');
  } },
  { group: 'Pedidos', name: 'Compra duplicada, estorno único, Pix pendente e taxa não deduzida duas vezes', run: () => {
    const { orders, stats } = normalizeOrders([ev({ orderId: 'A' }), ev({ orderId: 'A', eventId: 'dup' }), ev({ orderId: 'B' }), ev({ orderId: 'B', status: 'reembolsado', ts: '2026-12-12T10:00:00-03:00' }), ev({ orderId: 'B', status: 'reembolsado', eventId: 'dup2', ts: '2026-12-12T10:00:00-03:00' }), ev({ orderId: 'C', status: 'pix_pendente' })]);
    eq([stats.unicos, stats.duplicados, stats.aprovados, stats.devolvidos, stats.pendentes], [3, 2, 1, 1, 1], 'contagens');
    const agg = aggregate(orders, [], { from: '2026-12-01', to: '2026-12-31' }); eq(agg.total.T, 2630, 'só o pedido A conta, líquido = bruto − taxa');
    eq(netMain(ev({ netCents: 2630 })), 2630, 'líquido informado usado sem descontar taxa de novo');
  } },
  { group: 'Pedidos', name: 'Falta de atribuição e pixel compartilhado de outro produto', run: () => {
    const sem = ev({ orderId: 'X' }); eq(attribute(sem).kind, 'desconhecida', 'sem evidência');
    const pix = ev({ orderId: 'Y', productId: 'run', claims: [{ campaignId: 'c1', ts: '2026-12-10T09:00:00-03:00', source: 'pixel', productId: 'iron' }] }); eq(attribute(pix).kind, 'desconhecida', 'pixel de outro produto descartado');
    const two = ev({ orderId: 'Z', claims: [{ campaignId: 'c1', ts: '2026-12-10T08:00:00-03:00', source: 'utm', productId: 'p' }, { campaignId: 'c2', ts: '2026-12-10T09:00:00-03:00', source: 'utm', productId: 'p' }] });
    const a = attribute(two); ok(a.kind === 'pago' && a.claim.campaignId === 'c2', 'no máximo uma campanha (último clique)');
    const { orders } = normalizeOrders([sem, two]); const g = aggregate(orders, [], { from: '2026-12-01', to: '2026-12-31' }, c => c.campaignId);
    ok(g.total.desconhecida === 2630 && g.total.R === 2630 && !g.groups.get('c1'), 'desconhecida não é rateada');
  } },
  { group: 'Segurança', name: 'Pausar anúncio, alterar verba e publicar não têm efeito real; reenvio bloqueado', run: () => {
    const s = fresh();
    const a = requestExternal(s, { key: 'pausar:ad1', conector: 'midia', acao: 'Pausar anúncio', alvo: 'ad1', motivo: 'teste', anterior: 'ativo', proposto: 'pausado' });
    const b = requestExternal(s, { key: 'pausar:ad1', conector: 'midia', acao: 'Pausar anúncio', alvo: 'ad1', motivo: 'teste', anterior: 'ativo', proposto: 'pausado' });
    const c = requestExternal(s, { key: 'verba:c1:9000', conector: 'midia', acao: 'Alterar verba', alvo: 'c1', motivo: 'teste', anterior: 'R$ 60', proposto: 'R$ 90' });
    const d = requestExternal(s, { key: 'publicar:x', conector: 'publicacao', acao: 'Publicar', alvo: 'x', motivo: 'teste', anterior: 'aprovado', proposto: 'publicado' });
    ok(!a.ok && !c.ok && !d.ok && b.duplicado, 'sem efeito e idempotente'); eq(s.audit.length, 3, 'registros de auditoria'); ok(s.audit.every(x => /Nenhum efeito real/.test(x.efeito) && x.autor && x.anterior && x.proposto), 'auditoria completa');
  } },
  { group: 'Segurança', name: 'Links rastreáveis sem crença, saúde ou dado pessoal', run: () => {
    const l = trackedLink('https://checkout.exemplo/x', { source: 'meta', medium: 'pago', campaign: 'op-abc12', product: 'prd-1' }); eq(sensitiveInUrl(l), [], 'link neutro');
    ok(sensitiveInUrl('https://x.com/?utm_campaign=publico-cristao').length > 0 && sensitiveInUrl('https://x.com/?a=ansiedade').length > 0, 'termos sensíveis detectados');
  } },
  { group: 'Financeiro', name: 'Participação, metas por página e resultado sem dedução dupla', run: () => {
    eq(simulateParticipation(null, []).status, 'a-definir', 'sem base');
    eq(simulateParticipation(10000, [{ id: '1', name: 'A', mode: 'indefinido', value: 0 }]).status, 'a-definir', 'sem regras');
    eq(simulateParticipation(10000, [{ id: '1', name: 'A', mode: 'pct', value: 6000 }, { id: '2', name: 'B', mode: 'pct', value: 5000 }]).status, 'bloqueado', 'acima de 100%');
    eq(simulateParticipation(10000, [{ id: '1', name: 'A', mode: 'fixo', value: 12000 }]).status, 'bloqueado', 'acima da base');
    eq(simulateParticipation(-5000, [{ id: '1', name: 'A', mode: 'pct', value: 5000 }]).status, 'sem-base', 'prejuízo não distribuído');
    const g = pageGoals([{ pageId: 'a', name: 'A', followers: 1500, target: 1000 }, { pageId: 'b', name: 'B', followers: 900, target: 1000 }]); ok(g.atingidas === 1 && !g.todas, 'sem compensação entre páginas');
    const d = buildDRE({ bruto: 2990, taxas: 360, liquidoInformado: true, liquido: 2630, midia: 1000, costs: [] }); ok(d.saldoAposMidia === 1630 && d.resultado === 1630 && d.provisorio, 'taxa não deduzida de novo; custos pendentes');
  } },
  { group: 'Isolamento', name: 'Simulação nunca se mistura aos dados informados', run: () => {
    ok(simDataset().events.every(e => e.base === 'simulacao'), 'eventos marcados'); eq(informedSummary({ from: null, to: null }).T, 101600, 'informados intactos');
    ok(ratio(1, 0) === null, 'divisor zero');
  } },
];

export function runAll() { return TESTS.map(t => { try { const note = t.run(); return { ...t, pass: true, note: note || '' }; } catch (e: any) { return { ...t, pass: false, note: e?.message ?? String(e) }; } }); }
