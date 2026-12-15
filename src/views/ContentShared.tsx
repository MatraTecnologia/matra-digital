import React, { useState } from 'react';
import { Badge, Btn, Dialog, Drawer, Tone } from '../ui/kit';
import { ContentItem, ContentStatus, update, audit, me, getState, can, useStore } from '../store';
import { makeScript } from '../lib/operation';
import { dateBR } from '../lib/format';
import { useApp } from '../ui/ctx';
import { Lock, RefreshCw, Copy as CopyIcon, Ban, CheckCheck, CalendarClock, Video, Send } from 'lucide-react';
import { requestExternal } from '../services/connectors';

export const STATUS_LABEL: Record<ContentStatus, string> = { rascunho: 'Rascunho', 'em-geracao': 'Em geração', 'em-revisao': 'Em revisão', aprovado: 'Aprovado', agendado: 'Agendado (local)', publicado: 'Publicado', falhou: 'Falhou', cancelado: 'Cancelado' };
export const STATUS_TONE: Record<ContentStatus, Tone> = { rascunho: 'neutral', 'em-geracao': 'acc', 'em-revisao': 'warn', aprovado: 'pos', agendado: 'pos', publicado: 'pos', falhou: 'neg', cancelado: 'neutral' };
export const GEN_LABEL = { 'nao-solicitado': 'Não solicitado', 'na-fila': 'Na fila', gerando: 'Gerando', concluido: 'Concluído', falhou: 'Falhou' } as const;
export const StatusBadge = ({ s }: { s: ContentStatus }) => <Badge tone={STATUS_TONE[s]}>{STATUS_LABEL[s]}</Badge>;

export function approve(ids: string[]) {
  let n = 0;
  update(d => {
    for (const c of d.content) if (ids.includes(c.id) && (c.status === 'em-revisao' || c.status === 'rascunho')) {
      c.status = 'aprovado'; c.log.push({ ts: new Date().toISOString(), by: me(d).nome, what: 'Aprovado' }); n++;
    }
    if (n) audit(d, { acao: 'Aprovar conteúdo', alvo: `${n} peça(s)`, motivo: 'Revisão em lote', anterior: 'em revisão', proposto: 'aprovado', efeito: 'Local' });
  });
  return n;
}

export function ScriptDrawer({ id, onClose }: { id: string | null; onClose: () => void }) {
  const { toast } = useApp();
  const item = useStore(s => s.content.find(c => c.id === id) ?? null);
  const parentItem = useStore(s => (item?.parentId ? s.content.find(c => c.id === item.parentId) : null) ?? null);
  const users = useStore(s => s.users);
  const mayApprove = useStore(s => can(s, 'aprovar-conteudo'));
  const [edit, setEdit] = useState<ContentItem | null>(null);
  const [confirmRegen, setConfirmRegen] = useState(false);
  const [resched, setResched] = useState('');
  if (!item) return null;
  const cur = edit ?? item;
  const parent = parentItem;
  const set = (fn: (c: ContentItem) => void) => { const c = structuredClone(cur); fn(c); setEdit(c); };
  const save = () => { if (!edit) return; update(d => { const i = d.content.findIndex(c => c.id === item.id); const prev = d.content[i]; d.content[i] = { ...edit, editado: true, version: prev.version + 1, log: [...prev.log, { ts: new Date().toISOString(), by: me(d).nome, what: 'Editado manualmente' }] }; }); setEdit(null); toast('Roteiro salvo no rascunho local.'); };
  const regen = () => {
    if (item.status === 'aprovado' || item.status === 'agendado') { setConfirmRegen(true); return; }
    doRegen();
  };
  const doRegen = () => { update(d => { const c = d.content.find(c => c.id === item.id)!; c.script = makeScript(c.lex, c.produtoNome, c.precoCents, c.idx, c.version); c.version++; c.status = 'em-revisao'; c.gen = { ...c.gen, estado: 'concluido', erro: undefined, tentativas: c.gen.tentativas + 1 }; c.log.push({ ts: new Date().toISOString(), by: 'Claude (demo)', what: 'Regenerado individualmente' }); }); setEdit(null); setConfirmRegen(false); toast('Nova versão gerada; histórico preservado.'); };
  const setStatus = (s: ContentStatus, what: string) => update(d => { const c = d.content.find(c => c.id === item.id)!; c.status = s; c.log.push({ ts: new Date().toISOString(), by: me(d).nome, what }); });
  const dup = () => update(d => { const c = d.content.find(c => c.id === item.id)!; d.content.push({ ...structuredClone(c), id: 'ct-' + Math.random().toString(36).slice(2, 9), slotKey: c.slotKey + '|copia' + Date.now(), status: 'rascunho', version: 1, log: [{ ts: new Date().toISOString(), by: me(d).nome, what: 'Duplicado de ' + c.id }] }); });
  const muse = () => update(d => {
    const c = d.content.find(c => c.id === item.id)!;
    c.video = { ...c.video, estado: 'falhou', tentativas: c.video.tentativas + 1, erro: 'Renderizador do Muse não conectado. Roteiro e aprovação preservados; exibindo roteiro visual como prévia.' };
    c.log.push({ ts: new Date().toISOString(), by: 'Muse (indisponível)', what: 'Pedido de produção não executado' });
  });
  const publish = () => {
    let msg = '';
    update(d => { msg = requestExternal(d, { key: 'publicar:' + item.id, conector: 'publicacao', acao: 'Publicar conteúdo', alvo: item.script.titulo, motivo: 'Solicitado no estúdio', anterior: STATUS_LABEL[item.status], proposto: 'Publicado' }).mensagem; });
    toast(msg, 'warn');
  };
  return <Drawer open title={cur.script.titulo} onClose={onClose} extra={<StatusBadge s={item.status} />}>
    <div className="row small muted" style={{ marginBottom: 8 }}>{item.canal} · {dateBR(item.date)} · vaga {item.n} · versão {item.version}{item.editado && ' · editado'}</div>
    {item.hipotese && <div className="banner acc small"><div><b>Variação de criativo.</b> Hipótese: {item.hipotese}. Original preservado{parent ? `: “${parent.script.gancho}”` : ''}. Resultados posteriores vinculam-se a esta versão ({item.id}).</div></div>}
    <div className="grid g2 small" style={{ marginBottom: 10 }}>
      <div className="card"><b>Pedido de texto (Claude)</b><div>{GEN_LABEL[item.gen.estado]} · {item.gen.tentativas} tentativa(s)</div>{item.gen.erro && <div className="neg">{item.gen.erro}</div>}</div>
      <div className="card"><b>Pedido de vídeo (Muse)</b><div>{GEN_LABEL[item.video.estado]}</div>{item.video.erro ? <div className="warn">{item.video.erro}</div> : <div className="muted">Sem renderizador: prévia = roteiro visual abaixo.</div>}</div>
    </div>
    <div className="stack-sm">
      <label className="f"><span>Gancho</span><input value={cur.script.gancho} onChange={e => set(c => { c.script.gancho = e.target.value; })} /></label>
      <div><span className="small muted">Cenas (roteiro visual)</span>{cur.script.cenas.map((s, i) => <div key={i} className="grid g2" style={{ marginTop: 4 }}>
        <input aria-label={`Visual da cena ${i + 1}`} value={s.visual} onChange={e => set(c => { c.script.cenas[i].visual = e.target.value; })} />
        <input aria-label={`Fala da cena ${i + 1}`} value={s.fala} onChange={e => set(c => { c.script.cenas[i].fala = e.target.value; })} /></div>)}</div>
      <label className="f"><span>Legenda</span><textarea value={cur.script.legenda} onChange={e => set(c => { c.script.legenda = e.target.value; })} /></label>
      <label className="f"><span>Capa sugerida</span><input value={cur.script.capa} onChange={e => set(c => { c.script.capa = e.target.value; })} /></label>
      <label className="f"><span>Instruções de produção</span><textarea value={cur.script.producao} onChange={e => set(c => { c.script.producao = e.target.value; })} /></label>
      <label className="f"><span>Chamada para compra</span><input value={cur.script.cta} onChange={e => set(c => { c.script.cta = e.target.value; })} /></label>
      <div className="grid g2">
        <label className="f"><span>Responsável</span><select value={item.assignee} onChange={e => update(d => { const c = d.content.find(c => c.id === item.id)!; c.log.push({ ts: new Date().toISOString(), by: me(d).nome, what: `Responsável: ${c.assignee} → ${e.target.value}` }); c.assignee = e.target.value; })}>{users.map(u => <option key={u.id}>{u.nome}</option>)}</select></label>
        <label className="f"><span>Reagendar para</span><div className="row"><input type="date" value={resched || item.date} onChange={e => setResched(e.target.value)} style={{ width: 'auto' }} /><Btn sm onClick={() => { if (!resched) return; update(d => { const c = d.content.find(c => c.id === item.id)!; c.log.push({ ts: new Date().toISOString(), by: me(d).nome, what: `Reagendado ${c.date} → ${resched}` }); c.date = resched; c.slotKey = `${c.pageId}|${resched}|${c.n}|r${Date.now() % 1000}`; }); toast('Reagendado.'); }}><CalendarClock size={14} />Aplicar</Btn></div></label>
      </div>
    </div>
    <div className="row" style={{ marginTop: 14 }}>
      <Btn kind="pri" disabled={!edit} onClick={save}>Salvar edição</Btn>
      <Btn onClick={regen}><RefreshCw size={14} />Regenerar</Btn>
      <Btn disabled={!['em-revisao', 'rascunho'].includes(item.status) || !mayApprove} title={!mayApprove ? 'Seu papel não aprova conteúdo' : undefined} onClick={() => { approve([item.id]); toast('Aprovado.'); }}><CheckCheck size={14} />Aprovar</Btn>
      <Btn disabled={item.status !== 'aprovado'} onClick={() => { setStatus('agendado', 'Agendamento local (sem conector de publicação)'); toast('Agendado localmente. Nada foi publicado.', 'warn'); }}><CalendarClock size={14} />Agendar (local)</Btn>
      <Btn disabled={!['aprovado', 'agendado'].includes(item.status)} onClick={muse}><Video size={14} />Enviar ao Muse</Btn>
      <Btn disabled={!['aprovado', 'agendado'].includes(item.status)} onClick={publish}><Send size={14} />Publicar</Btn>
      <Btn onClick={() => { dup(); toast('Duplicado como rascunho.'); }}><CopyIcon size={14} />Duplicar</Btn>
      <Btn kind="danger" disabled={item.status === 'cancelado'} onClick={() => { setStatus('cancelado', 'Cancelado'); toast('Cancelado.'); }}><Ban size={14} />Cancelar</Btn>
    </div>
    <h4>Histórico</h4>
    <ul className="small muted">{item.log.slice().reverse().map((l, i) => <li key={i}>{new Date(l.ts).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })} — {l.by}: {l.what}</li>)}</ul>
    <Dialog open={confirmRegen} title="Regenerar peça aprovada?" onClose={() => setConfirmRegen(false)} actions={<><Btn onClick={() => setConfirmRegen(false)}>Manter aprovada</Btn><Btn kind="pri" onClick={doRegen}>Regenerar mesmo assim</Btn></>}>
      <p>Esta peça já foi aprovada. Regenerar cria uma nova versão e devolve a peça para revisão. A versão anterior fica no histórico.</p></Dialog>
  </Drawer>;
}
export { Lock };
