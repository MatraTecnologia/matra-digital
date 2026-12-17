// Estado local da demonstração (rascunhos, conteúdo, auditoria). Persistido no navegador com try/catch.
import { useSyncExternalStore, useRef } from 'react';
import { Operation, ScriptDraft, makeScript, newOperation, slots, LexKey } from './lib/operation';
import { Cost, Participant } from './lib/finance';
import { todaySP, addDays, uid } from './lib/format';

export type Role = { id: string; nome: string; perms: Perm[] };
export type Perm = 'criar-operacao' | 'aprovar-conteudo' | 'propor-midia' | 'aprovar-midia' | 'financeiro' | 'configurar';
export const PERM_LABEL: Record<Perm, string> = { 'criar-operacao': 'Criar e editar operações', 'aprovar-conteudo': 'Aprovar conteúdo', 'propor-midia': 'Propor mudanças de mídia', 'aprovar-midia': 'Aprovar mudanças de mídia', financeiro: 'Ver e lançar financeiro', configurar: 'Configurações e equipe' };
export type User = { id: string; nome: string; roleId: string };
export type Page = { id: string; nome: string; nicho: string; status: 'ativa' | 'planejada'; seguidores: number | null; nota?: string; productIds: string[] };
export type Product = { id: string; nome: string; nicho: string; subcategoria: string; status: 'ativo' | 'planejado' | 'rascunho'; precoCents: number | null; opId?: string };
export type ContentStatus = 'rascunho' | 'em-geracao' | 'em-revisao' | 'aprovado' | 'agendado' | 'publicado' | 'falhou' | 'cancelado';
export type GenState = { estado: 'nao-solicitado' | 'na-fila' | 'gerando' | 'concluido' | 'falhou'; agente: 'Claude' | 'Muse'; erro?: string; tentativas: number; prevista?: string };
export type ContentItem = {
  id: string; opId?: string; productId: string; pageId: string; date: string; slotKey: string; n: number; canal: string;
  script: ScriptDraft; status: ContentStatus; gen: GenState; video: GenState; assignee: string; version: number;
  parentId?: string; hipotese?: string; origemCriativo?: string; editado: boolean; idx: number; lex: LexKey; precoCents: number; produtoNome: string;
  log: { ts: string; by: string; what: string }[];
};
export type Audit = { id: string; ts: string; autor: string; acao: string; alvo: string; motivo: string; anterior: string; proposto: string; efeito: string };
export type Decision = { status: 'aprovada' | 'rejeitada' | 'adiada'; by: string; ts: string; motivo: string };
export type ConnectorId = 'texto' | 'video' | 'hermes' | 'midia' | 'publicacao' | 'checkout';
export type Automation = { id: string; nome: string; agente: string; gatilho: string; ativa: boolean; permissao: string };

export type State = {
  v: 1; userId: string; users: User[]; roles: Role[]; pages: Page[]; products: Product[]; ops: Operation[]; content: ContentItem[];
  audit: Audit[]; costs: Cost[]; participants: Participant[]; partBase: 'resultado' | 'saldo-global' | 'manual' | null; partManualCents: number | null;
  goals: { paginas: number; seguidores: number; videosDia: number; videosCiclo: number; receitaCicloCents: number; roasMin: number; cicloInicio: string; metaFuturaCents: number };
  decisions: Record<string, Decision>; external: Record<string, { ts: string; resultado: string }>; automations: Automation[];
  ironPeriodo: { from: string; to: string } | null; muse: 'indisponivel' | 'falha-simulada';
};

const KEY = 'matra-digital:v1';
function seed(): State {
  const today = todaySP();
  const roles: Role[] = [
    { id: 'admin', nome: 'Administração', perms: ['criar-operacao', 'aprovar-conteudo', 'propor-midia', 'aprovar-midia', 'financeiro', 'configurar'] },
    { id: 'trafego', nome: 'Tráfego', perms: ['criar-operacao', 'propor-midia'] },
    { id: 'conteudo', nome: 'Conteúdo', perms: ['criar-operacao', 'aprovar-conteudo'] },
  ];
  const users: User[] = [{ id: 'u-jeremias', nome: 'Jeremias', roleId: 'admin' }, { id: 'u-ryan', nome: 'Ryan', roleId: 'trafego' }, { id: 'u-gustavo', nome: 'Gustavo', roleId: 'conteudo' }];
  const pages: Page[] = [
    { id: 'pg-run', nome: 'Página Run5K', nicho: 'Esportes', status: 'ativa', seguidores: null, nota: 'Total de seguidores não informado', productIds: ['run'] },
    { id: 'pg-iron', nome: 'Página Iron', nicho: 'Esportes', status: 'ativa', seguidores: null, nota: '+600 seguidores orgânicos em 5 dias (informado); total não informado', productIds: ['iron'] },
    { id: 'pg-futsal', nome: 'Página Futsal', nicho: 'Esportes', status: 'ativa', seguidores: null, productIds: ['futsal'] },
    { id: 'pg-fe1', nome: 'Página cristã 1', nicho: 'Conteúdo cristão', status: 'planejada', seguidores: null, productIds: ['fe-a'] },
    { id: 'pg-fe2', nome: 'Página cristã 2', nicho: 'Conteúdo cristão', status: 'planejada', seguidores: null, productIds: ['fe-b'] },
  ];
  const products: Product[] = [
    { id: 'run', nome: 'Run5K', nicho: 'Esportes', subcategoria: 'Corrida', status: 'ativo', precoCents: 2990 },
    { id: 'iron', nome: 'Iron', nicho: 'Esportes', subcategoria: 'Musculação', status: 'ativo', precoCents: 2990 },
    { id: 'futsal', nome: 'Futsal', nicho: 'Esportes', subcategoria: 'Futsal', status: 'ativo', precoCents: 2990 },
    { id: 'fe-a', nome: 'Oferta cristã A (a definir)', nicho: 'Conteúdo cristão', subcategoria: 'A definir', status: 'planejado', precoCents: null },
    { id: 'fe-b', nome: 'Oferta cristã B (a definir)', nicho: 'Conteúdo cristão', subcategoria: 'A definir', status: 'planejado', precoCents: null },
  ];
  const op = newOperation({ text: 'Operação de corrida para iniciantes que querem completar os primeiros 5 km. Produto de R$ 29,90, checkout direto, dois vídeos por dia durante sete dias e campanhas de público aberto.', pageIds: ['pg-run'], inicio: today, responsavel: 'Jeremias', productId: 'run' });
  op.nome = 'Esportes · Run5K'; op.status = 'aprovada'; op.gerado = true; op.step = 5;
  op.funnel.checkoutUrl = 'https://checkout.exemplo/run5k';
  op.campaigns = op.campaigns.map(c => ({ ...c, orcamentoDiaCents: 6000, limitePerdaCents: null }));
  products[0].opId = op.id;
  const mk = (pageId: string, productId: string, date: string, n: number, idx: number, status: ContentStatus, lex: LexKey, nome: string): ContentItem => ({
    id: uid('ct'), opId: pageId === 'pg-run' ? op.id : undefined, productId, pageId, date, slotKey: `${pageId}|${date}|${n}`, n, canal: 'Instagram Reels',
    script: makeScript(lex, nome, 2990, idx), status, gen: { estado: 'concluido', agente: 'Claude', tentativas: 1 }, video: { estado: 'nao-solicitado', agente: 'Muse', tentativas: 0 },
    assignee: 'Gustavo', version: 1, editado: false, idx, lex, precoCents: 2990, produtoNome: nome, log: [{ ts: new Date().toISOString(), by: 'Claude (demo)', what: 'Roteiro gerado' }],
  });
  const content: ContentItem[] = [
    mk('pg-run', 'run', today, 1, 0, 'agendado', 'corrida', 'Do Zero aos Primeiros 5 km'),
    mk('pg-run', 'run', today, 2, 1, 'aprovado', 'corrida', 'Do Zero aos Primeiros 5 km'),
    mk('pg-run', 'run', addDays(today, 1), 1, 2, 'em-revisao', 'corrida', 'Do Zero aos Primeiros 5 km'),
    mk('pg-iron', 'iron', today, 1, 0, 'rascunho', 'musculacao', 'Iron — Fichas de Treino'),
    mk('pg-futsal', 'futsal', addDays(today, 1), 1, 0, 'em-revisao', 'futsal', 'Futsal Explicado'),
  ];
  content[0].log.push({ ts: new Date().toISOString(), by: 'Gustavo', what: 'Agendamento local (sem conector de publicação)' });
  return {
    v: 1, userId: 'u-jeremias', users, roles, pages, products, ops: [op], content, audit: [], costs: [], participants: [
      { id: 'pt-matra', name: 'Matra', mode: 'indefinido', value: 0 }, { id: 'pt-jeremias', name: 'Jeremias', mode: 'indefinido', value: 0 },
      { id: 'pt-ryan', name: 'Ryan', mode: 'indefinido', value: 0 }, { id: 'pt-gustavo', name: 'Gustavo', mode: 'indefinido', value: 0 },
    ], partBase: null, partManualCents: null,
    goals: { paginas: 5, seguidores: 1000, videosDia: 2, videosCiclo: 300, receitaCicloCents: 1000000, roasMin: 150, cicloInicio: '2026-12-07', metaFuturaCents: 10000000 },
    decisions: {}, external: {}, ironPeriodo: null, muse: 'indisponivel',
    automations: [
      { id: 'au-claude', nome: 'Gerar roteiros do próximo lote', agente: 'Claude', gatilho: 'Manual, a partir do calendário', ativa: true, permissao: 'Somente rascunho' },
      { id: 'au-muse', nome: 'Produzir prévia de vídeo', agente: 'Muse', gatilho: 'Roteiro aprovado', ativa: false, permissao: 'Indisponível: renderizador não conectado' },
      { id: 'au-hermes', nome: 'Analisar campanhas (régua v1.0)', agente: 'Hermes', gatilho: 'Diário 06:00', ativa: true, permissao: 'Recomendar; executar exige autorização preexistente' },
      { id: 'au-aprend', nome: 'Enviar aprendizados ao Claude', agente: 'Hermes → Claude', gatilho: 'Fechamento de 7 dias', ativa: true, permissao: 'Somente leitura' },
    ],
  };
}

function load(): State {
  try { const raw = localStorage.getItem(KEY); if (raw) { const s = JSON.parse(raw); if (s?.v === 1) return s; } } catch { /* sem armazenamento */ }
  return seed();
}
let state: State = typeof window === 'undefined' ? seed() : load();
const subs = new Set<() => void>();
export let storageOk = true;
function persist() { try { localStorage.setItem(KEY, JSON.stringify(state)); storageOk = true; } catch { storageOk = false; } }
export function getState() { return state; }
const localSubs = new Set<() => void>();
export function onLocalChange(cb: () => void) { localSubs.add(cb); return () => localSubs.delete(cb); }
export function setState(next: State) { state = next; persist(); subs.forEach(f => f()); localSubs.forEach(f => f()); }
/** Estado vindo do servidor: aplica sem disparar novo salvamento. */
export function setRemoteState(next: State) {
  state = { ...seed(), ...next };
  // Limpa o link fictício do exemplo inicial: checkout real só entra quando alguém o associa.
  for (const o of state.ops) if (o.funnel.checkoutUrl?.includes('checkout.exemplo')) o.funnel.checkoutUrl = '';
  persist(); subs.forEach(f => f());
}
export function update(fn: (draft: State) => void) { const d = structuredClone(state); fn(d); setState(d); }
export function resetDemo() { setState(seed()); }
function shallowEq(a: any, b: any): boolean {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || !a || !b) return false;
  if (a instanceof Set && b instanceof Set) { if (a.size !== b.size) return false; for (const x of a) if (!b.has(x)) return false; return true; }
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a), kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  return ka.every(k => Object.is(a[k], b[k]));
}
const subscribe = (cb: () => void) => { subs.add(cb); return () => { subs.delete(cb); }; };
export function useStore<T>(sel: (s: State) => T): T {
  const ref = useRef<{ v: T; init: boolean }>({ v: undefined as T, init: false });
  const get = () => { const v = sel(state); if (!ref.current.init || !shallowEq(v, ref.current.v)) ref.current = { v, init: true }; return ref.current.v; };
  return useSyncExternalStore(subscribe, get, get);
}
/** Para testes: serializa e reidrata como uma recarga de página faria. */
export function simulateReload() { const raw = JSON.stringify(state); state = JSON.parse(raw); subs.forEach(f => f()); return state; }
export function _setForTest(s: State) { state = s; }
export const seedState = seed;

export const me = (s: State) => s.users.find(u => u.id === s.userId)!;
export const can = (s: State, p: Perm) => !!s.roles.find(r => r.id === me(s).roleId)?.perms.includes(p);

export function audit(d: State, a: Omit<Audit, 'id' | 'ts' | 'autor'>) {
  d.audit.unshift({ id: uid('au'), ts: new Date().toISOString(), autor: me(d).nome, ...a });
}

// ---------- Conteúdo: geração de lote idempotente ----------
export type BatchResult = { criadas: number; existentes: number; regeneradas: number; preservadasAprovadas: number; falhas: number };
export function generateBatch(d: State, op: Operation, opts: { regenerarAprovadas?: boolean; falharUma?: boolean } = {}): BatchResult {
  const ss = slots(op.content.pageIds, op.content.inicio, op.content.dias, op.content.porDia);
  const r: BatchResult = { criadas: 0, existentes: 0, regeneradas: 0, preservadasAprovadas: 0, falhas: 0 };
  let idx = d.content.filter(c => c.opId === op.id).length;
  ss.forEach((sl, i) => {
    const ex = d.content.find(c => c.slotKey === sl.key && c.status !== 'cancelado' && !c.parentId);
    if (ex) {
      r.existentes++;
      if (ex.status === 'falhou' || ex.gen.estado === 'falhou') {
        ex.script = makeScript(ex.lex, ex.produtoNome, ex.precoCents, ex.idx, ex.version);
        ex.gen = { ...ex.gen, estado: 'concluido', erro: undefined, tentativas: ex.gen.tentativas + 1 }; ex.status = 'em-revisao'; ex.version++;
        ex.log.push({ ts: new Date().toISOString(), by: 'Claude (demo)', what: 'Nova tentativa concluída; trabalho anterior preservado no histórico' });
        r.regeneradas++;
      } else if (['aprovado', 'agendado', 'publicado'].includes(ex.status)) {
        if (opts.regenerarAprovadas && ex.status === 'aprovado') { ex.script = makeScript(ex.lex, ex.produtoNome, ex.precoCents, ex.idx, ex.version); ex.version++; ex.status = 'em-revisao'; ex.log.push({ ts: new Date().toISOString(), by: me(d).nome, what: 'Regenerado com confirmação (estava aprovado)' }); r.regeneradas++; }
        else r.preservadasAprovadas++;
      }
      return;
    }
    const falha = !!opts.falharUma && i === 3;
    d.content.push({
      id: uid('ct'), opId: op.id, productId: op.productId, pageId: sl.pageId, date: sl.date, slotKey: sl.key, n: sl.n, canal: op.strategy.canais[0] ?? 'Instagram Reels',
      script: makeScript(op.lexicon, op.product.nome, op.funnel.precoCents, idx), status: falha ? 'falhou' : 'em-revisao',
      gen: falha ? { estado: 'falhou', agente: 'Claude', erro: 'Gerador local: tempo de resposta excedido (falha simulada para teste de nova tentativa)', tentativas: 1 } : { estado: 'concluido', agente: 'Claude', tentativas: 1 },
      video: { estado: 'nao-solicitado', agente: 'Muse', tentativas: 0 }, assignee: op.strategy.responsavel, version: 1, editado: false, idx, lex: op.lexicon,
      precoCents: op.funnel.precoCents, produtoNome: op.product.nome, log: [{ ts: new Date().toISOString(), by: 'Claude (demo)', what: falha ? 'Falha na geração' : 'Roteiro gerado a partir dos campos da operação' }],
    });
    idx++;
    if (falha) r.falhas++; else r.criadas++;
  });
  return r;
}

export function variations(d: State, origem: { creativeId: string; nome: string; hook: string; productId: string; pageId: string; lex: LexKey; produtoNome: string }, hipotese: string) {
  const base = d.content.find(c => c.origemCriativo === origem.creativeId && !c.parentId);
  const parentId = base?.id ?? uid('ct');
  const today = todaySP();
  if (!base) {
    d.content.push({ id: parentId, productId: origem.productId, pageId: origem.pageId, date: today, slotKey: `orig|${origem.creativeId}`, n: 0, canal: 'Anúncio', origemCriativo: origem.creativeId,
      script: { ...makeScript(origem.lex, origem.produtoNome, 2990, 0), titulo: `Original — ${origem.nome}`, gancho: origem.hook }, status: 'publicado', gen: { estado: 'concluido', agente: 'Claude', tentativas: 0 }, video: { estado: 'concluido', agente: 'Muse', tentativas: 0 },
      assignee: '—', version: 1, editado: false, idx: 0, lex: origem.lex, precoCents: 2990, produtoNome: origem.produtoNome, log: [{ ts: new Date().toISOString(), by: 'Hermes', what: 'Criativo original registrado (somente leitura; veiculação na base Simulação)' }] });
  }
  const created: string[] = [];
  for (let i = 1; i <= 3; i++) {
    const id = uid('ct');
    const s = makeScript(origem.lex, origem.produtoNome, 2990, i * 3, i);
    d.content.push({ id, productId: origem.productId, pageId: origem.pageId, date: addDays(today, 1), slotKey: `var|${origem.creativeId}|${Date.now()}|${i}`, n: i, canal: 'Anúncio', parentId, hipotese, origemCriativo: origem.creativeId,
      script: (() => { const g = [`${origem.hook} (versão curta)`, `${origem.hook} — explicado em 3 passos`, `Pergunta direta: ${origem.hook.charAt(0).toLowerCase()}${origem.hook.slice(1)}`][i - 1]; return { ...s, titulo: `Variação ${i} de ${origem.nome}`, gancho: g, cenas: [{ visual: 'Plano fechado, gancho em texto grande', fala: g }, ...s.cenas.slice(1)] }; })(),
      status: 'em-revisao', gen: { estado: 'concluido', agente: 'Claude', tentativas: 1 }, video: { estado: 'nao-solicitado', agente: 'Muse', tentativas: 0 }, assignee: 'Gustavo', version: 1, editado: false, idx: i, lex: origem.lex, precoCents: 2990, produtoNome: origem.produtoNome,
      log: [{ ts: new Date().toISOString(), by: 'Hermes → Claude (demo)', what: `Variação gerada. Hipótese: ${hipotese}` }] });
    created.push(id);
  }
  return { parentId, created };
}
