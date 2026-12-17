import React, { useState } from 'react';
import { Play, RotateCcw, Plus, CheckCircle2, XCircle } from 'lucide-react';
import { useApp } from '../ui/ctx';
import { Badge, Banner, Btn, Dialog, Field, Tabs } from '../ui/kit';
import { useStore, update, audit, resetDemo, PERM_LABEL, Perm, storageOk, getState } from '../store';
import { CONNECTORS, STATUS_LABEL } from '../services/connectors';
import { brlFmt, parseBRL, uid } from '../lib/format';
import { runAll } from '../tests/suite';
import { LiveIntegrations, LiveTeam } from './LiveIntegrations';
import { useServer, api } from '../server-client';
import ScopeSettings from './Scope';

type T = 'equipe' | 'metas' | 'integracoes' | 'escopo' | 'dados' | 'historico' | 'testes';
export default function SettingsView() {
  const { params, setParams } = useApp();
  const tab = (params.tab as T) ?? 'equipe';
  const live = useServer().mode === 'server';
  return <>
    <Tabs<T> value={tab} onChange={t => setParams({ tab: t })} tabs={[{ id: 'equipe', label: 'Equipe e papéis' }, { id: 'metas', label: 'Metas' }, { id: 'integracoes', label: 'Integrações' }, ...(live ? [{ id: 'escopo' as T, label: 'Escopo da operação' }] : []), ...(live ? [] : [{ id: 'dados' as T, label: 'Dados informados' }]), { id: 'historico', label: 'Histórico de ações' }, { id: 'testes', label: 'Testes de aceitação' }]} />
    {tab === 'equipe' && (live ? <LiveTeam /> : <Team />)}{tab === 'metas' && <GoalsCfg />}{tab === 'integracoes' && (live ? <LiveIntegrations /> : <Integrations />)}{tab === 'escopo' && live && <ScopeSettings />}{tab === 'dados' && <Informed />}{tab === 'historico' && <History live={live} />}{tab === 'testes' && <Tests />}
  </>;
}

function Team() {
  const s = useStore(s => s);
  const { toast } = useApp();
  const [nome, setNome] = useState('');
  return <>
    <Banner tone="acc">Papéis controlam o que cada pessoa pode fazer nesta interface. A permissão efetiva para ações externas seria validada pelo serviço responsável; sem integração, só rascunho e simulação.</Banner>
    <section className="panel"><h2>Usuário atual (demonstração)</h2><div className="row" style={{ marginTop: 8 }}>{s.users.map(u => <Btn key={u.id} kind={s.userId === u.id ? 'pri' : undefined} onClick={() => { update(d => { d.userId = u.id; }); toast(`Agora operando como ${u.nome}.`); }}>{u.nome} · {s.roles.find(r => r.id === u.roleId)?.nome}</Btn>)}</div></section>
    <div className="tw" style={{ marginTop: 14 }}><table><thead><tr><th>Pessoa</th><th>Papel</th></tr></thead><tbody>{s.users.map((u, i) => <tr key={u.id}><td>{u.nome}</td><td><select aria-label={`Papel de ${u.nome}`} value={u.roleId} style={{ width: 'auto' }} onChange={e => update(d => { audit(d, { acao: 'Alterar papel', alvo: u.nome, motivo: '—', anterior: u.roleId, proposto: e.target.value, efeito: 'Local' }); d.users[i].roleId = e.target.value; })}>{s.roles.map(r => <option key={r.id} value={r.id}>{r.nome}</option>)}</select></td></tr>)}</tbody></table></div>
    <div className="row" style={{ marginTop: 8 }}><input aria-label="Nome" placeholder="Nome da pessoa" value={nome} onChange={e => setNome(e.target.value)} style={{ width: 220 }} /><Btn disabled={!nome.trim()} onClick={() => { update(d => { d.users.push({ id: uid('u'), nome: nome.trim(), roleId: 'conteudo' }); audit(d, { acao: 'Adicionar pessoa', alvo: nome, motivo: '—', anterior: '—', proposto: 'Conteúdo', efeito: 'Local' }); }); setNome(''); }}><Plus size={14} />Adicionar</Btn></div>
    <h2 className="sec">Papéis</h2>
    <div className="tw"><table><thead><tr><th>Permissão</th>{s.roles.map(r => <th key={r.id}>{r.nome}</th>)}</tr></thead><tbody>{(Object.keys(PERM_LABEL) as Perm[]).map(p => <tr key={p}><td>{PERM_LABEL[p]}</td>{s.roles.map((r, ri) => <td key={r.id}><input type="checkbox" aria-label={`${r.nome}: ${PERM_LABEL[p]}`} checked={r.perms.includes(p)} disabled={r.id === 'admin' && p === 'configurar'} onChange={e => update(d => { const x = d.roles[ri]; x.perms = e.target.checked ? [...x.perms, p] : x.perms.filter(y => y !== p); audit(d, { acao: 'Alterar permissão', alvo: `${r.nome}: ${PERM_LABEL[p]}`, motivo: '—', anterior: String(!e.target.checked), proposto: String(e.target.checked), efeito: 'Local' }); })} /></td>)}</tr>)}</tbody></table></div>
  </>;
}

function GoalsCfg() {
  const g = useStore(s => s.goals);
  const set = (k: keyof typeof g, v: any, label: string) => update(d => { audit(d, { acao: 'Alterar meta', alvo: label, motivo: '—', anterior: String(d.goals[k]), proposto: String(v), efeito: 'Local' }); (d.goals as any)[k] = v; });
  return <section className="panel"><div className="fields">
    <Field label="Páginas no ciclo"><input type="number" defaultValue={g.paginas} onBlur={e => set('paginas', +e.target.value, 'Páginas')} /></Field>
    <Field label="Seguidores por página"><input type="number" defaultValue={g.seguidores} onBlur={e => set('seguidores', +e.target.value, 'Seguidores')} /></Field>
    <Field label="Vídeos por página por dia"><input type="number" defaultValue={g.videosDia} onBlur={e => set('videosDia', +e.target.value, 'Vídeos/dia')} /></Field>
    <Field label="Vídeos no ciclo"><input type="number" defaultValue={g.videosCiclo} onBlur={e => set('videosCiclo', +e.target.value, 'Vídeos no ciclo')} /></Field>
    <Field label="Receita líquida do ciclo (R$)"><input defaultValue={(g.receitaCicloCents / 100).toFixed(2).replace('.', ',')} onBlur={e => { const v = parseBRL(e.target.value); if (v != null) set('receitaCicloCents', v, 'Receita do ciclo'); }} /></Field>
    <Field label="Início do ciclo"><input type="date" defaultValue={g.cicloInicio} onBlur={e => set('cicloInicio', e.target.value, 'Início do ciclo')} /></Field>
    <Field label="ROAS líquido pago mínimo" hint="Definido no anexo do Hermes"><input value="1,50x" readOnly /></Field>
  </div><p className="small muted">A régua do Hermes prevalece nas definições de métricas: a meta de 1,50x não é editável aqui.</p></section>;
}

function Integrations() {
  return <>
    <Banner tone="warn">Nenhum contrato externo foi verificado. Não há endpoints inventados: cada serviço aparece como simulação ou indisponível. Chaves secretas devem ficar no servidor, nunca nesta página.</Banner>
    <div className="tw"><table><thead><tr><th>Serviço</th><th>Situação</th><th>Funciona agora</th><th>Depende de</th></tr></thead><tbody>{CONNECTORS.map(c => <tr key={c.id}><td><b>{c.nome}</b></td><td><Badge tone={c.status === 'real' ? 'pos' : c.status === 'simulacao' ? 'sim' : 'warn'}>{STATUS_LABEL[c.status]}</Badge></td><td className="small">{c.faz}</td><td className="small">{c.falta}</td></tr>)}</tbody></table></div>
  </>;
}

function Informed() {
  const p = useStore(s => s.ironPeriodo);
  const { toast } = useApp();
  const [f, setF] = useState({ from: p?.from ?? '', to: p?.to ?? '' });
  return <section className="panel"><h2>Datas da Iron</h2><p className="small muted">Enquanto as datas não forem confirmadas, a Iron fica fora de qualquer filtro de período. Nenhuma data é inferida.</p>
    <div className="row"><Field label="De"><input type="date" value={f.from} onChange={e => setF({ ...f, from: e.target.value })} /></Field><Field label="Até"><input type="date" value={f.to} onChange={e => setF({ ...f, to: e.target.value })} /></Field>
      <Btn kind="pri" disabled={!f.from || !f.to || f.from > f.to} onClick={() => { update(d => { audit(d, { acao: 'Confirmar período da Iron', alvo: 'Iron', motivo: 'Informado pela equipe', anterior: d.ironPeriodo ? `${d.ironPeriodo.from}–${d.ironPeriodo.to}` : 'a confirmar', proposto: `${f.from}–${f.to}`, efeito: 'Local' }); d.ironPeriodo = { from: f.from, to: f.to }; }); toast('Período da Iron registrado.'); }}>Confirmar</Btn>
      {p && <Btn onClick={() => { update(d => { audit(d, { acao: 'Limpar período da Iron', alvo: 'Iron', motivo: '—', anterior: `${p.from}–${p.to}`, proposto: 'a confirmar', efeito: 'Local' }); d.ironPeriodo = null; }); setF({ from: '', to: '' }); }}>Voltar para “a confirmar”</Btn>}</div>
    <p className="small" style={{ marginTop: 10 }}>Run: {brlFmt(70200)} líquidos e {brlFmt(58379)} de mídia (07 a 15/12/2026). Iron: {brlFmt(31400)} líquidos e {brlFmt(22200)} de mídia. Referência histórica: {brlFmt(113785)} ÷ 51 vendas.</p></section>;
}

function History({ live }: { live: boolean }) {
  const local = useStore(s => s.audit);
  const [remote, setRemote] = useState<any[]>([]);
  React.useEffect(() => { if (live) api('audit').then(r => setRemote(r.audit)).catch(() => {}); }, [live]);
  const a = [...remote.map(r => ({ id: 'srv-' + r.id, ts: r.ts, autor: r.author, acao: r.action, alvo: r.target ?? '', motivo: r.reason ?? '', anterior: r.before ?? '', proposto: r.after ?? '', efeito: r.effect ?? '' })), ...local].sort((x, y) => String(y.ts).localeCompare(String(x.ts)));
  if (!a.length) return <p className="muted">Nenhuma ação registrada ainda.</p>;
  return <div className="tw"><table><thead><tr><th>Data</th><th>Autor</th><th>Ação</th><th>Alvo</th><th>Motivo</th><th>Anterior</th><th>Proposto</th><th>Efeito</th></tr></thead><tbody>{a.map(x => <tr key={x.id}><td className="num small">{new Date(x.ts).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}</td><td>{x.autor}</td><td>{x.acao}</td><td className="small">{x.alvo}</td><td className="small">{x.motivo}</td><td className="small">{x.anterior}</td><td className="small">{x.proposto}</td><td className="small">{x.efeito}</td></tr>)}</tbody></table></div>;
}

function Tests() {
  const [res, setRes] = useState<ReturnType<typeof runAll> | null>(null);
  const [reset, setReset] = useState(false);
  const { toast } = useApp();
  const persist = () => { try { const k = 'matra-digital:probe'; localStorage.setItem(k, '1'); const ok = localStorage.getItem(k) === '1'; localStorage.removeItem(k); return ok; } catch { return false; } };
  const pass = res?.filter(r => r.pass).length ?? 0;
  return <>
    <section className="panel"><header><h2>Testes de aceitação</h2><div className="row"><Btn kind="pri" onClick={() => setRes(runAll())}><Play size={15} />Executar agora</Btn><Btn kind="danger" onClick={() => setReset(true)}><RotateCcw size={15} />Restaurar demonstração</Btn></div></header>
      <p className="small muted">Os testes rodam sobre cópias isoladas do estado e não alteram seus rascunhos. Armazenamento deste navegador: {persist() && storageOk ? <Badge tone="pos">disponível — rascunhos persistem ao recarregar</Badge> : <Badge tone="warn">indisponível — rascunhos ficam só nesta sessão</Badge>}</p>
      {res && <p><b className={pass === res.length ? 'pos' : 'neg'}>{pass} de {res.length} aprovados</b></p>}
      {res && <div className="tw"><table><thead><tr><th>Resultado</th><th>Grupo</th><th>Teste</th><th>Detalhe</th></tr></thead><tbody>{res.map(r => <tr key={r.name}><td>{r.pass ? <Badge tone="pos">Passou</Badge> : <Badge tone="neg">Falhou</Badge>}</td><td className="small">{r.group}</td><td>{r.name}</td><td className="small">{r.note}</td></tr>)}</tbody></table></div>}
    </section>
    <Dialog open={reset} title="Restaurar a demonstração?" onClose={() => setReset(false)} actions={<><Btn onClick={() => setReset(false)}>Cancelar</Btn><Btn kind="pri" onClick={() => { resetDemo(); setReset(false); toast('Demonstração restaurada.'); }}>Restaurar</Btn></>}><p>Apaga rascunhos, conteúdos, custos e histórico deste navegador e volta ao estado inicial.</p></Dialog>
  </>;
}
export { CheckCircle2, XCircle, getState };
