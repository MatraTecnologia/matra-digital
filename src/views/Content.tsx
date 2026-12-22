import React, { useState } from 'react';
import { CheckCheck, RotateCcw, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { useApp } from '../ui/ctx';
import { Badge, Banner, Btn, Empty, Seg, Tabs, useOnce } from '../ui/kit';
import { useServer } from '../server-client';
import Instagram from './Instagram';
import { useStore, update, ContentItem, me, audit } from '../store';
import { makeScript } from '../lib/operation';
import { addDays, dateBR, todaySP, weekday, dateShort } from '../lib/format';
import { STATUS_LABEL, StatusBadge, ScriptDrawer, approve, GEN_LABEL } from './ContentShared';
import { missingByPage } from '../lib/contentOps';

type T = 'fila' | 'calendario' | 'biblioteca' | 'instagram';
export default function Content() {
  const { params, setParams } = useApp();
  const tab = (params.tab as T) ?? 'fila';
  const [open, setOpen] = useState<string | null>(params.contentId ?? null);
  return <>
    <Banner tone="acc">Fluxo: equipe escolhe a oferta → Claude escreve → Muse produz → equipe revisa → agendamento → checkout confirma pedidos → Hermes mede → Claude recebe aprendizados. Texto em modo demonstração; vídeo e publicação indisponíveis (sem efeito real).</Banner>
    <Tabs<T> value={tab} onChange={t => setParams({ ...params, tab: t })} tabs={[{ id: 'fila', label: 'Estúdio · fila de tarefas' }, { id: 'calendario', label: 'Calendário' }, { id: 'biblioteca', label: 'Biblioteca' }, ...(useServer().mode === 'server' ? [{ id: 'instagram' as T, label: 'Instagram automático' }] : [])]} />
    {tab === 'fila' && <Queue onOpen={setOpen} />}
    {tab === 'calendario' && <Calendar onOpen={setOpen} pageFilter={params.productId} />}
    {tab === 'biblioteca' && <Library onOpen={setOpen} />}
    {tab === 'instagram' && <Instagram />}
    <ScriptDrawer id={open} onClose={() => setOpen(null)} />
  </>;
}

const agentOf = (c: ContentItem) => c.gen.estado === 'falhou' || c.status === 'em-geracao' ? 'Claude' : c.video.estado === 'falhou' ? 'Muse' : c.hipotese ? 'Hermes → Claude' : c.status === 'em-revisao' || c.status === 'rascunho' ? 'Equipe (revisão)' : 'Equipe';

function Queue({ onOpen }: { onOpen: (id: string) => void }) {
  const items = useStore(s => s.content);
  const pages = useStore(s => s.pages);
  const users = useStore(s => s.users);
  const { toast } = useApp();
  const [f, setF] = useState({ agente: '', produto: '', canal: '', resp: '', ate: '' });
  const [sel, setSel] = useState<string[]>([]);
  const once = useOnce();
  const ativos = items.filter(c => !['cancelado', 'publicado'].includes(c.status) && c.canal !== 'Anúncio' || (c.hipotese && c.status === 'em-revisao'));
  const rows = ativos.filter(c => (!f.agente || agentOf(c) === f.agente) && (!f.produto || c.produtoNome === f.produto) && (!f.canal || c.canal === f.canal) && (!f.resp || c.assignee === f.resp) && (!f.ate || c.date <= f.ate)).sort((a, b) => a.date.localeCompare(b.date) || a.slotKey.localeCompare(b.slotKey));
  const falhas = rows.filter(c => c.gen.estado === 'falhou');
  const uniq = (xs: string[]) => [...new Set(xs)];
  const retry = () => once.run(() => {
    let n = 0;
    update(d => { for (const c of d.content) if (falhas.some(x => x.id === c.id) && c.gen.estado === 'falhou') { c.script = makeScript(c.lex, c.produtoNome, c.precoCents, c.idx, c.version); c.version++; c.gen = { ...c.gen, estado: 'concluido', erro: undefined, tentativas: c.gen.tentativas + 1 }; c.status = 'em-revisao'; c.log.push({ ts: new Date().toISOString(), by: 'Claude (demo)', what: 'Nova tentativa concluída (mesma vaga, sem duplicar)' }); n++; } if (n) audit(d, { acao: 'Tentar novamente', alvo: `${n} peça(s)`, motivo: 'Falha de geração', anterior: 'falhou', proposto: 'em revisão', efeito: 'Local' }); });
    toast(`${n} peça(s) refeitas na mesma vaga. Nenhuma publicação duplicada.`);
  });
  return <>
    <div className="row" style={{ marginBottom: 10 }}>
      <select aria-label="Agente" style={{ width: 'auto' }} value={f.agente} onChange={e => setF({ ...f, agente: e.target.value })}><option value="">Todos os agentes</option>{uniq(ativos.map(agentOf)).map(a => <option key={a}>{a}</option>)}</select>
      <select aria-label="Produto" style={{ width: 'auto' }} value={f.produto} onChange={e => setF({ ...f, produto: e.target.value })}><option value="">Todos os produtos</option>{uniq(ativos.map(c => c.produtoNome)).map(a => <option key={a}>{a}</option>)}</select>
      <select aria-label="Canal" style={{ width: 'auto' }} value={f.canal} onChange={e => setF({ ...f, canal: e.target.value })}><option value="">Todos os canais</option>{uniq(ativos.map(c => c.canal)).map(a => <option key={a}>{a}</option>)}</select>
      <select aria-label="Responsável" style={{ width: 'auto' }} value={f.resp} onChange={e => setF({ ...f, resp: e.target.value })}><option value="">Todos os responsáveis</option>{users.map(u => <option key={u.id}>{u.nome}</option>)}</select>
      <label className="row small">Prazo até <input type="date" style={{ width: 'auto' }} value={f.ate} onChange={e => setF({ ...f, ate: e.target.value })} /></label>
    </div>
    <div className="row" style={{ marginBottom: 8 }}>
      <Btn sm onClick={() => setSel(sel.length ? [] : rows.filter(r => r.status === 'em-revisao').map(r => r.id))}>{sel.length ? 'Limpar seleção' : 'Selecionar em revisão'}</Btn>
      <Btn sm disabled={!sel.length} onClick={() => { const n = approve(sel); setSel([]); toast(`${n} peça(s) aprovadas em lote.`); }}><CheckCheck size={14} />Aprovar em lote ({sel.length})</Btn>
      <Btn sm disabled={!falhas.length || once.busy} onClick={retry}><RotateCcw size={14} />Tentar novamente falhas ({falhas.length})</Btn>
      <span className="small muted">{rows.length} tarefa(s)</span>
    </div>
    {!rows.length ? <Empty title="Fila vazia" text="Nenhuma tarefa com estes filtros. Gere um lote em Criar operação → Conteúdo." /> :
      <div className="tw"><table><thead><tr><th></th><th>Prazo</th><th>Peça</th><th>Página</th><th>Agente</th><th>Conteúdo</th><th>Pedido de geração</th><th>Vídeo</th><th>Responsável</th></tr></thead><tbody>
        {rows.map(c => <tr key={c.id} className="click" onClick={() => onOpen(c.id)}>
          <td onClick={e => e.stopPropagation()}><input type="checkbox" aria-label="Selecionar" checked={sel.includes(c.id)} onChange={e => setSel(s => e.target.checked ? [...s, c.id] : s.filter(x => x !== c.id))} /></td>
          <td className="num">{dateBR(c.date).slice(0, 5)}</td><td><b>{c.script.gancho}</b><div className="small muted">{c.produtoNome}{c.hipotese && ' · variação'}</div></td>
          <td className="small">{pages.find(p => p.id === c.pageId)?.nome}</td><td className="small">{agentOf(c)}</td><td><StatusBadge s={c.status} /></td>
          <td>{c.gen.estado === 'falhou' ? <Badge tone="neg">Falhou</Badge> : <span className="small">{GEN_LABEL[c.gen.estado]}</span>}</td>
          <td className="small">{c.video.estado === 'falhou' ? <Badge tone="warn">Prévia: roteiro visual</Badge> : GEN_LABEL[c.video.estado]}</td><td className="small">{c.assignee}</td></tr>)}
      </tbody></table></div>}
  </>;
}

function Calendar({ onOpen, pageFilter }: { onOpen: (id: string) => void; pageFilter?: string }) {
  const s = useStore(s => s);
  const [mode, setMode] = useState<'semana' | 'dia'>('semana');
  const [start, setStart] = useState(todaySP());
  const [page, setPage] = useState(pageFilter && s.pages.some(p => p.id === pageFilter) ? pageFilter : '');
  const pages = s.pages.filter(p => p.status === 'ativa' && (!page || p.id === page));
  const days = mode === 'semana' ? Array.from({ length: 7 }, (_, i) => addDays(start, i)) : [start];
  const at = (pid: string, d: string) => s.content.filter(c => c.pageId === pid && c.date === d && !c.parentId && c.canal !== 'Anúncio');
  const miss = missingByPage(s, start, days.length);
  return <>
    <div className="row" style={{ marginBottom: 10 }}>
      <Seg label="Visão" value={mode} onChange={setMode} opts={[{ id: 'semana', label: 'Semanal' }, { id: 'dia', label: 'Diária' }]} />
      <Btn sm onClick={() => setStart(addDays(start, mode === 'semana' ? -7 : -1))} aria-label="Anterior"><ChevronLeft size={16} /></Btn>
      <input type="date" value={start} onChange={e => setStart(e.target.value || todaySP())} style={{ width: 'auto' }} aria-label="Data inicial" />
      <Btn sm onClick={() => setStart(addDays(start, mode === 'semana' ? 7 : 1))} aria-label="Próximo"><ChevronRight size={16} /></Btn>
      <Btn sm onClick={() => setStart(todaySP())}>Hoje</Btn>
      <select aria-label="Página" style={{ width: 'auto' }} value={page} onChange={e => setPage(e.target.value)}><option value="">Todas as páginas ativas</option>{s.pages.filter(p => p.status === 'ativa').map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}</select>
    </div>
    <div className="row small" style={{ marginBottom: 8 }}>{miss.filter(m => !page || m.pageId === page).map(m => <Badge key={m.pageId} tone={m.falta ? 'neg' : 'pos'}>{m.page}: faltam {m.falta} vídeo(s)</Badge>)}<span className="muted">Meta: {s.goals.videosDia} por página por dia</span></div>
    <div className="cal" style={{ gridTemplateColumns: `150px repeat(${days.length},minmax(${mode === 'dia' ? 280 : 120}px,1fr))` }}>
      <div className="h">Página</div>{days.map(d => <div key={d} className="h">{weekday(d)} {dateShort(d)}{d === todaySP() && ' · hoje'}</div>)}
      {pages.map(p => <React.Fragment key={p.id}><div className="h" style={{ fontWeight: 600 }}>{p.nome}</div>
        {days.map(d => { const its = at(p.id, d); const ok = its.filter(c => c.status !== 'cancelado' && c.status !== 'falhou').length; const falta = Math.max(0, s.goals.videosDia - ok); return <div key={d}>
          {its.map(c => <button key={c.id} className={'chip ' + c.status} onClick={() => onOpen(c.id)} title={STATUS_LABEL[c.status]}>{mode === 'dia' ? c.script.gancho : c.script.gancho.slice(0, 34) + (c.script.gancho.length > 34 ? '…' : '')}<br /><span className="muted">{STATUS_LABEL[c.status]}</span></button>)}
          {falta > 0 && <span className="gap small">faltam {falta}</span>}</div>; })}
      </React.Fragment>)}
    </div>
  </>;
}

function Library({ onOpen }: { onOpen: (id: string) => void }) {
  const items = useStore(s => s.content);
  const [q, setQ] = useState('');
  const [st, setSt] = useState('');
  const rows = items.filter(c => (!st || c.status === st) && (!q || (c.script.gancho + c.script.titulo + c.produtoNome).toLowerCase().includes(q.toLowerCase())));
  return <>
    <div className="row" style={{ marginBottom: 10 }}><label style={{ position: 'relative' }}><Search size={15} className="muted" style={{ position: 'absolute', left: 10, top: 12 }} /><input aria-label="Buscar" placeholder="Buscar gancho, título ou produto" value={q} onChange={e => setQ(e.target.value)} style={{ paddingLeft: 32, width: 300 }} /></label>
      <select aria-label="Status" style={{ width: 'auto' }} value={st} onChange={e => setSt(e.target.value)}><option value="">Todos os status</option>{Object.entries(STATUS_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
    <div className="tw"><table><thead><tr><th>Data</th><th>Título</th><th>Produto</th><th>Canal</th><th>Status</th><th className="n">Versão</th><th>Vínculo</th></tr></thead><tbody>
      {rows.map(c => <tr key={c.id} className="click" onClick={() => onOpen(c.id)}><td className="num">{dateBR(c.date)}</td><td>{c.script.titulo}<div className="small muted">{c.script.gancho}</div></td><td className="small">{c.produtoNome}</td><td className="small">{c.canal}</td><td><StatusBadge s={c.status} /></td><td className="n">v{c.version}</td><td className="small">{c.parentId ? `Variação de ${c.parentId.slice(-6)}` : c.origemCriativo ? 'Original (anúncio)' : '—'}</td></tr>)}
    </tbody></table></div>
  </>;
}
