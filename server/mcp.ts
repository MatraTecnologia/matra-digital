// Servidor MCP (Streamable HTTP, sem estado, respostas JSON) para o Hermes Agent.
// Configuração no Hermes (~/.hermes/config.yaml):
//   mcp_servers:
//     matra_digital:
//       url: "https://<domínio>/api/mcp"
//       headers:
//         Authorization: "Bearer ${MATRA_DIGITAL_MCP_TOKEN}"
import { randomUUID } from 'node:crypto';
import { db, HttpError, audit } from './db';
import { bearerOk } from './auth';
import { loadRealInput } from './data';
import { buildReal, setReal, setActive, ds } from '../src/data/dataset';
import { totals, campaignRows, adRows, comp, simRecs, ordersInScope } from '../src/lib/analytics';
import { windowRange, BAND_LABEL, netTotal } from '../src/lib/hermes';
import { proposeAction, syncAll } from './router';
import { liveSnapshot } from './live';
import { addPauta, TEMAS } from './automation';
import { kvSet } from './db';

const PROTOCOLS = ['2025-06-18', '2025-03-26', '2024-11-05'];
const reais = (c: number | null | undefined) => (c == null ? null : Math.round(c) / 100);
const ratio = (r: { n: number; d: number } | null) => (r ? Math.round((r.n / r.d) * 10000) / 10000 : null);

type Tool = { name: string; description: string; inputSchema: any; run: (a: any) => Promise<unknown> };
async function realWindow(dias: number) {
  setReal(buildReal(await loadRealInput(Math.max(30, dias + 7)))); setActive('real');
  const d = ds();
  return { ...windowRange(d.end, Math.max(1, Math.min(90, dias))), dsid: d.id };
}
const TOOLS: Tool[] = [
  { name: 'ao_vivo', description: 'Painel ao vivo de hoje (fuso America/Sao_Paulo): visitantes nos últimos 30 min e sessões do dia (Google Analytics 4, se conectado), receita líquida e pedidos aprovados de hoje (Kiwify), gasto de mídia de hoje até a última sincronização (Meta), saldo após mídia, conversão e principais locais e páginas.',
    inputSchema: { type: 'object', properties: {} },
    run: async () => {
      const s = await liveSnapshot(); const ga = s.ga.configurado === true ? s.ga : null;
      return { agora: s.agora, receita_liquida_hoje: reais(s.kiwify.liquido), pedidos_aprovados: s.kiwify.aprovados, order_bumps: s.kiwify.bumps, pendentes: s.kiwify.pendentes, reembolsos: s.kiwify.reembolsos,
        por_canal: s.kiwify.porCanal.map(c => ({ canal: c.canal, pedidos: c.pedidos, receita: reais(c.liquido) })), gasto_midia_hoje: reais(s.meta.gastoHoje), meta_sincronizada_em: s.meta.ultimaSync, saldo_apos_midia: reais(s.kiwify.liquido - s.meta.gastoHoje),
        ga4: ga ? { visitantes_agora: ga.activeUsers, sessoes_hoje: ga.today?.sessions ?? null, conversao_do_dia: ga.today?.sessions ? Math.round((s.kiwify.aprovados / ga.today.sessions) * 10000) / 10000 : null, cidades: ga.cities.slice(0, 5), paginas: ga.pages.slice(0, 5), eventos_30min: ga.events, origens_hoje: ga.today?.sources.slice(0, 5) ?? [], erros: ga.errors } : { conectado: false, erro: s.gaErro },
        aviso: 'Gasto de mídia de hoje reflete a última sincronização da Meta; saldo após mídia não é lucro líquido.' };
    } },
  { name: 'resumo_operacao', description: 'Resumo da Matra Digital em uma janela de dias completos (fuso America/Sao_Paulo): receita líquida total, gasto efetivo, ROAS líquido pago, faixa da régua v1.0, compensação entre campanhas e receita sem origem. Valores em reais.',
    inputSchema: { type: 'object', properties: { dias: { type: 'integer', minimum: 1, maximum: 90, default: 7 } } },
    run: async a => {
      const w = await realWindow(a.dias ?? 7); const t = totals(w); const c = comp(w);
      return { periodo: w, ultima_sincronizacao: ds().syncLabel, receita_liquida_total: reais(t.T), gasto_efetivo: reais(t.G), receita_paga_atribuida: reais(t.R), pedidos_pagos_atribuidos: t.N, pedidos_aprovados: t.pedidosAprovados,
        roas_liquido_pago: ratio(t.m.roas), faixa: BAND_LABEL[t.m.band], meta_1_50_atingida: t.m.meta, saldo_global_apos_midia: reais(t.T - t.G), receita_organica: reais(t.organico), receita_sem_origem: reais(t.desconhecida),
        compensacao: { mensagem: c.mensagem, saldos_positivos: reais(c.positivos), perdas: reais(c.perdas), percentual_consumido: c.consumidoPct },
        aviso: 'Saldo após mídia não é lucro líquido. Atribuição: último clique pago pelas UTMs do checkout (utm_content = ID do anúncio).' };
    } },
  { name: 'campanhas', description: 'Métricas por campanha na janela: gasto, pedidos, receita atribuída, CPA, ROAS, saldo, faixa, meta, decisão sugerida pela régua, limite de perda e saldo desde o início.',
    inputSchema: { type: 'object', properties: { dias: { type: 'integer', minimum: 1, maximum: 90, default: 7 } } },
    run: async a => { const w = await realWindow(a.dias ?? 7); return campaignRows(w).map(r => ({ id: r.id, nome: r.nome, produto: r.produto, gasto: reais(r.m.G), pedidos: r.m.N, receita: reais(r.m.R), cpa: reais(r.m.cpa), roas: ratio(r.m.roas), saldo: reais(r.m.saldoMidia), faixa: BAND_LABEL[r.m.band], meta: r.m.meta, janela_madura: r.maduro, decisao: r.decisao, limite_perda: r.limite == null ? 'pendente' : reais(r.limite), saldo_desde_inicio: reais(r.saldoVida) })); } },
  { name: 'anuncios', description: 'Métricas e funil por anúncio de uma campanha (cliques no link, visualizações da página, pagamentos iniciados, pedidos).',
    inputSchema: { type: 'object', required: ['campanha_id'], properties: { campanha_id: { type: 'string' }, dias: { type: 'integer', minimum: 1, maximum: 90, default: 7 } } },
    run: async a => { const w = await realWindow(a.dias ?? 7); return adRows(String(a.campanha_id), w).map(x => ({ anuncio_id: x.ad.id, nome: x.ad.nome, conjunto: x.adset.nome, gasto: reais(x.m.G), pedidos: x.m.N, receita: reais(x.m.R), roas: ratio(x.m.roas), faixa: BAND_LABEL[x.m.band], cliques: x.fun.clicks, visitas: x.fun.visits, pagamentos_iniciados: x.fun.initiated })); } },
  { name: 'pedidos', description: 'Pedidos do checkout na janela, sem dados pessoais: id, data, produto, status, líquido e origem atribuída.',
    inputSchema: { type: 'object', properties: { dias: { type: 'integer', minimum: 1, maximum: 30, default: 3 }, status: { type: 'string', enum: ['aprovado', 'pix_pendente', 'boleto_gerado', 'reembolsado', 'estornado', 'cancelado'] } } },
    run: async a => { const w = await realWindow(a.dias ?? 3); return ordersInScope(w).filter(x => !a.status || x.o.status === a.status).slice(0, 300).map(x => ({ pedido: x.o.orderId, data: x.o.date, produto: ds().products.find(p => p.id === x.o.productId)?.nome ?? x.o.productId, status: x.o.status, liquido: reais(netTotal(x.o)), origem: x.a.kind, campanha_id: x.a.kind === 'pago' ? x.a.claim.campaignId : null, anuncio_id: x.a.kind === 'pago' ? x.a.claim.adId ?? null : null })); } },
  { name: 'alertas_da_regua', description: 'Alertas e recomendações calculados pelo painel com a régua v1.0 sobre os dados reais (limite de perda, perda em 7 dias, abaixo da meta, consistência em 14 dias, gargalos de funil, criativo vencedor).',
    inputSchema: { type: 'object', properties: {} },
    run: async () => { await realWindow(7); return simRecs().map(r => ({ id: r.id, severidade: r.severidade, titulo: r.titulo, evidencias: r.evidencia, acao: r.acao, requer_aprovacao: r.aprovacao, impacto_reais: reais(r.impactoCents), campanha_id: r.alvo.campaignId ?? null, anuncio_id: r.alvo.adId ?? null })); } },
  { name: 'criativos_vencedores', description: 'Anúncios com melhor saldo após mídia na janela, para orientar os próximos roteiros (aprendizados para o Claude).',
    inputSchema: { type: 'object', properties: { dias: { type: 'integer', minimum: 3, maximum: 60, default: 14 }, limite: { type: 'integer', minimum: 1, maximum: 20, default: 5 } } },
    run: async a => { const w = await realWindow(a.dias ?? 14); return ds().campaigns.flatMap(c => adRows(c.id, w).map(x => ({ campanha: c.nome, anuncio_id: x.ad.id, anuncio: x.ad.nome, pedidos: x.m.N, roas: ratio(x.m.roas), saldo: reais(x.m.saldoMidia) }))).filter(x => x.pedidos > 0).sort((p, q) => (q.saldo ?? 0) - (p.saldo ?? 0)).slice(0, a.limite ?? 5); } },
  { name: 'registrar_recomendacao', description: 'Registra uma recomendação do Hermes na fila do painel. Não executa nada. Use evidências com números e indique se depende de aprovação humana.',
    inputSchema: { type: 'object', required: ['titulo', 'severidade', 'evidencias', 'acao'], properties: { titulo: { type: 'string', maxLength: 200 }, severidade: { type: 'string', enum: ['critica', 'alta', 'media', 'info'] }, evidencias: { type: 'array', items: { type: 'string' }, maxItems: 10 }, acao: { type: 'string', maxLength: 500 }, requer_aprovacao: { type: 'boolean', default: true }, campanha_id: { type: 'string' }, anuncio_id: { type: 'string' }, impacto_reais: { type: 'number' } } },
    run: async a => {
      const id = 'hr-' + randomUUID();
      await db()('insert into hermes_recs (id, severity, title, evidence, action, needs_approval, campaign_id, ad_id, impact_cents) values ($1,$2,$3,$4,$5,$6,$7,$8,$9)', [id, a.severidade, String(a.titulo).slice(0, 200), JSON.stringify((a.evidencias ?? []).map((e: unknown) => String(e).slice(0, 400)).slice(0, 10)), String(a.acao).slice(0, 500), a.requer_aprovacao !== false, a.campanha_id ?? null, a.anuncio_id ?? null, a.impacto_reais == null ? null : Math.round(Number(a.impacto_reais) * 100)]);
      await audit('Hermes', 'Registrar recomendação', String(a.titulo).slice(0, 200), '', '', a.severidade, 'Fila do painel');
      return { id, status: 'aberta' };
    } },
  { name: 'propor_acao', description: 'Propõe pausar, ativar ou alterar a verba diária de uma campanha, conjunto ou anúncio. Fica pendente até uma pessoa com permissão aprovar no painel. Reenvio idêntico não duplica.',
    inputSchema: { type: 'object', required: ['tipo', 'alvo_id', 'motivo'], properties: { tipo: { type: 'string', enum: ['pausar', 'ativar', 'verba'] }, alvo_id: { type: 'string' }, alvo_nome: { type: 'string' }, verba_diaria_reais: { type: 'number', minimum: 1 }, motivo: { type: 'string', maxLength: 500 } } },
    run: async a => proposeAction({ kind: a.tipo, target_id: a.alvo_id, target_name: a.alvo_nome, daily_budget_cents: a.verba_diaria_reais ? Math.round(a.verba_diaria_reais * 100) : undefined, reason: a.motivo }, 'Hermes') },
  { name: 'aprovacoes', description: 'Situação das ações propostas e das recomendações do Hermes (pendentes, aprovadas, rejeitadas, executadas).',
    inputSchema: { type: 'object', properties: {} },
    run: async () => ({ acoes: await db()('select id, kind as tipo, target_id as alvo_id, target_name as alvo, payload, status, reason as motivo, requested_by as pedido_por, approved_by as decidido_por, result as resultado, created_at from actions order by created_at desc limit 50'),
      recomendacoes: await db()('select id, title as titulo, severity as severidade, status, decided_by as decidido_por, decision_note as nota, created_at from hermes_recs order by created_at desc limit 50') }) },
  { name: 'sincronizar', description: 'Busca dados novos da Kiwify e do Gerenciador de Anúncios (Meta).',
    inputSchema: { type: 'object', properties: { dias: { type: 'integer', minimum: 1, maximum: 30, default: 3 } } },
    run: async a => syncAll({ kiwify: a.dias ?? 3, meta: a.dias ?? 3 }) },
  { name: 'instagram_contas', description: 'Contas do Instagram ligadas ao painel: @usuário, seguidores, se a postagem automática está ligada, nicho das pautas e horários (Brasília).',
    inputSchema: { type: 'object', properties: {} },
    run: async () => db()('select username, followers, posts, connected, automacao, horarios, tema->>\'nicho\' as nicho from ig_accounts order by automacao desc, username') },
  { name: 'instagram_fila', description: 'Posts do Instagram dos últimos 7 dias e dos próximos: título, conta, horário, situação (fila, gerando, pronto, publicando, publicado, erro, cancelado) e link do post publicado. Também diz quantas pautas livres restam por nicho.',
    inputSchema: { type: 'object', properties: {} },
    run: async () => ({
      posts: await db()(`select a.username, p.titulo, to_char(p.agendado_para at time zone 'America/Sao_Paulo', 'DD/MM HH24:MI') as quando, p.status, p.permalink, p.erro from ig_posts p join ig_accounts a on a.id = p.account_id where p.agendado_para > now() - interval '7 days' order by p.agendado_para limit 100`),
      pautasLivres: await db()(`select account_id as nicho, count(*) filter (where usada_em is null)::int as livres from ig_pautas group by account_id`),
    }) },
  { name: 'instagram_nova_pauta', description: 'Adiciona uma pauta de Reel no formato "4 treinos" ao banco do nicho (run5k, ironman ou futsal). O painel gera o vídeo com narração e publica sozinho no próximo horário livre. Formato: titulo; spec.hook1 {top, big[], bottom, extra}; spec.hook2 {top, big[], stamp}; spec.cards: 4 × {title[], formula[], reps, bars: {tipo: "alt", n, a, r} ou {tipo: "solid", n, h}}; spec.rule1 {top, big[], color, bottom, stamp}; spec.rule2 {top, big[], color, week: 7 números 0/1/2}; spec.cta {top, big[]}; narracao: exatamente 13 linhas, uma por cena, números por extenso, tags do ElevenLabs v3 como [energetic] opcionais; legenda com hashtags. Textos da tela em MAIÚSCULAS e curtos.',
    inputSchema: { type: 'object', required: ['tema', 'titulo', 'spec', 'narracao', 'legenda'], properties: { tema: { type: 'string', enum: [...TEMAS] }, titulo: { type: 'string' }, spec: { type: 'object' }, narracao: { type: 'array', items: { type: 'string' }, minItems: 13, maxItems: 13 }, legenda: { type: 'string' } } },
    run: async a => addPauta(a, 'Hermes') },
  { name: 'instagram_pausar', description: 'Pausa ou retoma todas as publicações automáticas do Instagram (a geração dos vídeos continua).',
    inputSchema: { type: 'object', required: ['pausado'], properties: { pausado: { type: 'boolean' } } },
    run: async a => { await kvSet('ig_pausa', { pausado: !!a.pausado, por: 'Hermes', at: new Date().toISOString() }); await audit('Hermes', a.pausado ? 'Instagram: pausar publicações' : 'Instagram: retomar publicações', 'Todas as contas'); return { pausado: !!a.pausado }; } },
];

const rpc = (id: unknown, result: unknown) => ({ jsonrpc: '2.0', id, result });
const rpcErr = (id: unknown, code: number, message: string) => ({ jsonrpc: '2.0', id, error: { code, message } });
async function one(m: any) {
  if (!m || m.jsonrpc !== '2.0' || typeof m.method !== 'string') return rpcErr(m?.id ?? null, -32600, 'Requisição inválida');
  const isNote = m.id === undefined;
  switch (m.method) {
    case 'initialize': {
      const v = PROTOCOLS.includes(m.params?.protocolVersion) ? m.params.protocolVersion : PROTOCOLS[0];
      return rpc(m.id, { protocolVersion: v, capabilities: { tools: { listChanged: false } }, serverInfo: { name: 'matra-digital', version: '1.0.0' }, instructions: 'Dados da Matra Digital (Kiwify + Meta). Valores em reais. Você pode ler, registrar recomendações e propor ações; qualquer alteração na conta de anúncios exige aprovação humana no painel.' });
    }
    case 'ping': return rpc(m.id, {});
    case 'tools/list': return rpc(m.id, { tools: TOOLS.map(({ name, description, inputSchema }) => ({ name, description, inputSchema })) });
    case 'tools/call': {
      const t = TOOLS.find(x => x.name === m.params?.name);
      if (!t) return rpcErr(m.id, -32602, `Ferramenta desconhecida: ${m.params?.name}`);
      try { const out = await t.run(m.params?.arguments ?? {}); return rpc(m.id, { content: [{ type: 'text', text: JSON.stringify(out, null, 1) }], structuredContent: Array.isArray(out) ? { itens: out } : out, isError: false }); }
      catch (e: any) { return rpc(m.id, { content: [{ type: 'text', text: `Erro: ${e.message}` }], isError: true }); }
    }
    default: return isNote ? null : rpcErr(m.id, -32601, `Método não suportado: ${m.method}`);
  }
}
export async function handleMcp(req: Request): Promise<Response> {
  if (!(await bearerOk(req, 'HERMES_MCP_TOKEN'))) throw new HttpError(401, 'Token do Hermes inválido');
  let msg: any; try { msg = await req.json(); } catch { return Response.json(rpcErr(null, -32700, 'JSON inválido'), { status: 400 }); }
  const batch = Array.isArray(msg);
  const out = (await Promise.all((batch ? msg : [msg]).map(one))).filter(Boolean);
  if (!out.length) return new Response(null, { status: 202 });
  return Response.json(batch ? out : out[0], { headers: { 'cache-control': 'no-store' } });
}
