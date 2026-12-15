import React, { useMemo, useState } from 'react';
import { Check, XIcon, Clock } from '../ui/icons';
import { ds, dsCampaign, dsProduct, dsPage, dsCampaignOfAd, isData, dataLabel } from '../data/dataset';
import { useApp } from '../ui/ctx';
import { Badge, Banner, BandBadge, Btn, Dialog, Empty, MetaBadge, Tabs, X, Money } from '../ui/kit';
import { simRecs, informedRecs, Rec } from '../lib/analytics';
import { RecQueue, useGapRecs } from './Overview';
import { useStore, update, audit, can } from '../store';
import { metrics, BAND_LABEL } from '../lib/hermes';
import { parseBRL, brlFmt, xFmt } from '../lib/format';
import { StatusBadge, ScriptDrawer } from './ContentShared';
import { CONNECTORS, STATUS_LABEL } from '../services/connectors';
import { api, useServer } from '../server-client';

type T = 'recomendacoes' | 'pendencias' | 'automacoes' | 'regua';
export default function Hermes() {
  const { params, setParams } = useApp();
  const tab = (params.tab as T) ?? 'recomendacoes';
  return <>
    <Tabs<T> value={tab} onChange={t => setParams({ ...params, tab: t })} tabs={[{ id: 'recomendacoes', label: 'Recomendações' }, { id: 'pendencias', label: 'Pendências e aprovações' }, { id: 'automacoes', label: 'Automações' }, { id: 'regua', label: 'Régua e calculadora' }]} />
    {tab === 'recomendacoes' && <Recs />}{tab === 'pendencias' && <Pend />}{tab === 'automacoes' && <Autos />}{tab === 'regua' && <Rule />}
  </>;
}

function Recs() {
  const { filters } = useApp();
  const gaps = useGapRecs();
  const recs = useMemo(() => (isData(filters.base) ? simRecs() : informedRecs()), [filters.base, ds().id]);
  const [open, setOpen] = useState<Rec | null>(null);
  const all = [...recs, ...gaps];
  return <>
    <Banner tone={filters.base === 'simulacao' ? 'sim' : filters.base === 'reais' ? 'acc' : 'warn'}>{filters.base === 'reais' ? 'Recomendações da régua sobre os dados reais (Kiwify + Meta).' : isData(filters.base) ? 'Recomendações sobre a base Simulação.' : 'Recomendações sobre os dados informados.'} O Hermes registra recomendação e motivo; só executaria alterações com autorização explícita preexistente para a conta e a ação. Esta versão não tem essa autorização: tudo segue para aprovação ou fica como proposta.</Banner>
    <div className="split"><section className="panel"><header><h2>Fila por urgência e impacto em reais</h2></header><RecQueue recs={all} limit={50} /></section>
      <section className="panel"><header><h2>Evidência detalhada</h2></header>
        {all.map(r => <details key={r.id} style={{ borderBottom: '1px solid var(--line)', padding: '6px 0' }}><summary style={{ cursor: 'pointer' }}><b>{r.titulo}</b></summary><ul className="small">{r.evidencia.map((e, i) => <li key={i}>{e}</li>)}</ul><p className="small"><b>Ação sugerida:</b> {r.acao}{r.aprovacao && <> · <Badge tone="acc">Depende de aprovação</Badge></>}</p>{r.aprovacao && <Btn sm onClick={() => setOpen(r)}>Decidir</Btn>}</details>)}
      </section></div>
    <Decide rec={open} onClose={() => setOpen(null)} />
    {filters.base === 'reais' && <LiveFeed />}
  </>;
}

export function LiveFeed() {
  const s = useServer();
  const { toast } = useApp();
  const [feed, setFeed] = useState<{ recs: any[]; actions: any[] } | null>(null);
  const [note, setNote] = useState('');
  const load = () => api('hermes-feed').then(setFeed).catch(e => toast(e.message, 'warn'));
  React.useEffect(() => { void load(); }, []);
  if (s.mode !== 'server') return null;
  if (!feed) return <p className="muted">Carregando fila do Hermes…</p>;
  const admin = s.user?.role === 'admin';
  const decideAction = async (id: string, decision: 'aprovar' | 'rejeitar') => { try { const r = await api('actions/decide', { method: 'POST', body: JSON.stringify({ id, decision, note }) }); toast(r.resultado ?? `Ação ${r.status}.`, 'warn'); setNote(''); await load(); } catch (e: any) { toast(e.message, 'warn'); } };
  const decideRec = async (id: string, status: string) => { try { await api('hermes-recs/decide', { method: 'POST', body: JSON.stringify({ id, status, note }) }); toast(`Recomendação ${status}.`); setNote(''); await load(); } catch (e: any) { toast(e.message, 'warn'); } };
  const pend = feed.actions.filter(a => a.status === 'proposta');
  return <div className="grid g2" style={{ marginTop: 14 }}>
    <section className="panel"><header><h2>Ações propostas na conta de anúncios ({pend.length} pendentes)</h2></header>
      {!admin && <p className="small muted">Só Administração aprova.</p>}
      <label className="f"><span>Motivo da decisão</span><input value={note} onChange={e => setNote(e.target.value)} /></label>
      {feed.actions.length ? feed.actions.map(a => <div key={a.id} className="card" style={{ marginTop: 6 }}><div className="row between"><b>{a.kind === 'verba' ? `Verba diária → R$ ${(a.payload?.daily_budget_cents / 100).toFixed(2).replace('.', ',')}` : a.kind === 'pausar' ? 'Pausar' : 'Ativar'}: {a.target_name}</b><Badge tone={a.status === 'proposta' ? 'warn' : a.status === 'executada' ? 'pos' : a.status === 'falhou' ? 'neg' : 'neutral'}>{a.status}</Badge></div>
        <div className="small muted">Pedido por {a.requested_by}{a.reason ? ` · ${a.reason}` : ''}{a.result ? ` · ${a.result}` : ''}</div>
        {a.status === 'proposta' && admin && <div className="row" style={{ marginTop: 6 }}><Btn sm kind="pri" onClick={() => decideAction(a.id, 'aprovar')}><Check size={13} />Aprovar</Btn><Btn sm kind="danger" onClick={() => decideAction(a.id, 'rejeitar')}><XIcon size={13} />Rejeitar</Btn></div>}</div>) : <p className="muted">Nenhuma ação proposta.</p>}
    </section>
    <section className="panel"><header><h2>Recomendações escritas pelo Hermes</h2><Btn sm onClick={load}>Atualizar</Btn></header>
      {feed.recs.length ? feed.recs.map(r => <div key={r.id} className="card" style={{ marginTop: 6 }}><div className="row between"><b>{r.title}</b><Badge tone={r.severity === 'critica' || r.severity === 'alta' ? 'neg' : r.severity === 'media' ? 'warn' : 'acc'}>{r.severity}</Badge></div>
        <ul className="small">{(r.evidence ?? []).map((e: string, i: number) => <li key={i}>{e}</li>)}</ul><p className="small"><b>Ação:</b> {r.action}{r.needs_approval && <> · <Badge tone="acc">Depende de aprovação</Badge></>}</p>
        {r.status === 'aberta' ? admin && <div className="row"><Btn sm kind="pri" onClick={() => decideRec(r.id, 'aprovada')}>Aprovar</Btn><Btn sm onClick={() => decideRec(r.id, 'adiada')}>Adiar</Btn><Btn sm kind="danger" onClick={() => decideRec(r.id, 'rejeitada')}>Rejeitar</Btn></div> : <span className="small muted">{r.status} por {r.decided_by}</span>}</div>) : <p className="muted">O Hermes ainda não registrou recomendações. Configure o MCP em Configurações → Integrações.</p>}
    </section>
  </div>;
}

function Decide({ rec, onClose }: { rec: Rec | null; onClose: () => void }) {
  const { toast } = useApp();
  const allowed = useStore(s => can(s, 'aprovar-midia'));
  const [motivo, setMotivo] = useState('');
  const decide = (status: 'aprovada' | 'rejeitada' | 'adiada') => { update(d => { const prev = d.decisions[rec!.id]?.status ?? 'pendente'; d.decisions[rec!.id] = { status, by: d.users.find(u => u.id === d.userId)!.nome, ts: new Date().toISOString(), motivo }; audit(d, { acao: `Recomendação ${status}`, alvo: rec!.titulo, motivo: motivo || '—', anterior: prev, proposto: status, efeito: status === 'aprovada' ? 'Aprovação registrada; execução depende de conector autorizado (indisponível)' : 'Local' }); }); toast(`Recomendação ${status}. ${status === 'aprovada' ? 'Nenhuma alteração foi executada na conta.' : ''}`, status === 'aprovada' ? 'warn' : 'ok'); setMotivo(''); onClose(); };
  return <Dialog open={!!rec} title={rec?.titulo ?? ''} onClose={onClose} actions={<><Btn onClick={() => decide('adiada')}><Clock size={14} />Adiar</Btn><Btn kind="danger" disabled={!allowed} onClick={() => decide('rejeitada')}><XIcon size={14} />Rejeitar</Btn><Btn kind="pri" disabled={!allowed} onClick={() => decide('aprovada')}><Check size={14} />Aprovar</Btn></>}>
    {rec && <><ul className="small">{rec.evidencia.map((e, i) => <li key={i}>{e}</li>)}</ul><p><b>Ação:</b> {rec.acao}</p>
      {!allowed && <Banner tone="warn">Seu papel não aprova mudanças de mídia. Troque o usuário em Configurações.</Banner>}
      <label className="f"><span>Motivo da decisão</span><textarea value={motivo} onChange={e => setMotivo(e.target.value)} /></label></>}
  </Dialog>;
}

function Pend() {
  const s = useStore(s => s);
  const { go, filters } = useApp();
  const [open, setOpen] = useState<string | null>(null);
  const [dec, setDec] = useState<Rec | null>(null);
  const revisao = s.content.filter(c => c.status === 'em-revisao');
  const falhas = s.content.filter(c => c.status === 'falhou' || c.gen.estado === 'falhou' || c.video.estado === 'falhou');
  const ops = s.ops.filter(o => o.status === 'em-revisao');
  const aprov = (isData(filters.base) ? simRecs() : informedRecs()).filter(r => r.aprovacao && !s.decisions[r.id]);
  return <div className="grid g2">
    {filters.base === 'reais' && <div style={{ gridColumn: '1 / -1' }}><LiveFeed /></div>}
    <section className="panel"><header><h2>Aprovações de mídia e decisões ({aprov.length})</h2></header>{aprov.length ? aprov.map(r => <div key={r.id} className="row between card" style={{ marginBottom: 6 }}><span className="small"><b>{r.titulo}</b><br />{r.acao}</span><Btn sm onClick={() => setDec(r)}>Decidir</Btn></div>) : <p className="muted">Nada pendente.</p>}</section>
    <section className="panel"><header><h2>Conteúdo em revisão ({revisao.length})</h2><Btn sm onClick={() => go('conteudo', { params: { tab: 'fila' } })}>Abrir fila</Btn></header>{revisao.slice(0, 12).map(c => <button key={c.id} className="qitem" style={{ marginBottom: 6, width: '100%' }} onClick={() => setOpen(c.id)}><StatusBadge s={c.status} /><span><b>{c.script.gancho}</b><span className="small muted">{c.produtoNome} · {c.date}</span></span><span /></button>)}{revisao.length > 12 && <p className="small muted">e mais {revisao.length - 12}…</p>}</section>
    <section className="panel"><header><h2>Falhas ({falhas.length})</h2></header>{falhas.length ? falhas.map(c => <button key={c.id} className="qitem" style={{ marginBottom: 6, width: '100%' }} onClick={() => setOpen(c.id)}><Badge tone="neg">{c.gen.estado === 'falhou' ? 'Texto' : 'Vídeo'}</Badge><span><b>{c.script.gancho}</b><span className="small muted">{c.gen.erro ?? c.video.erro}</span></span><span /></button>) : <p className="muted">Nenhuma falha.</p>}</section>
    <section className="panel"><header><h2>Operações em revisão ({ops.length})</h2></header>{ops.length ? ops.map(o => <button key={o.id} className="qitem" style={{ marginBottom: 6, width: '100%' }} onClick={() => go('nova-operacao', { params: { opId: o.id } })}><Badge tone="warn">Revisão</Badge><span><b>{o.nome}</b></span><span /></button>) : <p className="muted">Nenhuma.</p>}</section>
    <ScriptDrawer id={open} onClose={() => setOpen(null)} />
    <Decide rec={dec} onClose={() => setDec(null)} />
  </div>;
}

function Autos() {
  const autos = useStore(s => s.automations);
  return <>
    <div className="tw"><table><thead><tr><th>Automação</th><th>Agente</th><th>Gatilho</th><th>Permissão efetiva</th><th>Ativa</th></tr></thead><tbody>{autos.map((a, i) => <tr key={a.id}><td><b>{a.nome}</b></td><td>{a.agente}</td><td className="small">{a.gatilho}</td><td className="small">{a.permissao}</td><td><input type="checkbox" aria-label={`Ativar ${a.nome}`} checked={a.ativa} disabled={a.agente === 'Muse'} onChange={e => update(d => { d.automations[i].ativa = e.target.checked; audit(d, { acao: 'Alterar automação', alvo: a.nome, motivo: '—', anterior: String(!e.target.checked), proposto: String(e.target.checked), efeito: 'Local' }); })} /></td></tr>)}</tbody></table></div>
    <h2 className="sec">Conectores</h2>
    <div className="tw"><table><thead><tr><th>Serviço</th><th>Situação</th><th>O que funciona agora</th><th>O que falta</th></tr></thead><tbody>{CONNECTORS.map(c => <tr key={c.id}><td>{c.nome}</td><td><Badge tone={c.status === 'real' ? 'pos' : c.status === 'simulacao' ? 'sim' : 'warn'}>{STATUS_LABEL[c.status]}</Badge></td><td className="small">{c.faz}</td><td className="small">{c.falta}</td></tr>)}</tbody></table></div>
  </>;
}

function Rule() {
  const [g, setG] = useState('100,00');
  const [r, setR] = useState('150,00');
  const [n, setN] = useState('5');
  const G = parseBRL(g) ?? 0, R = parseBRL(r) ?? 0, N = parseInt(n) || 0;
  const m = metrics(G, R, N);
  const faixas = [['Abaixo de 1,00x', 'Perda após mídia'], ['1,00x a < 1,20x', 'Apertado (1,00x é empate na mídia)'], ['1,20x a < 1,40x', 'Promissor'], ['1,40x a < 1,60x', 'Bom'], ['1,60x a < 2,00x', 'Muito bom'], ['A partir de 2,00x', 'Excelente']];
  return <div className="grid g2">
    <section className="panel"><h2>Régua de ROAS líquido pago (v1.0)</h2><div className="tw" style={{ marginTop: 8 }}><table><tbody>{faixas.map(f => <tr key={f[0]}><td>{f[0]}</td><td>{f[1]}</td></tr>)}</tbody></table></div>
      <p className="small">Limite inferior incluído; usa o valor antes de arredondar. “Meta atingida” só a partir de 1,50x. Relação global nunca é classificada como ROAS pago.</p>
      <div className="formula">ROAS = R ÷ G · Saldo = R − G · Retorno % = 100 × (R − G) ÷ G · Margem % = 100 × (R − G) ÷ R · CPA = G ÷ N · Ticket = R ÷ N · CPA meta = ticket ÷ 1,50 · Falta p/ meta = máx(0; 1,50 × G − R)</div></section>
    <section className="panel"><h2>Calculadora</h2>
      <div className="fields" style={{ marginTop: 8 }}><label className="f"><span>Gasto efetivo G (R$)</span><input inputMode="decimal" value={g} onChange={e => setG(e.target.value)} /></label><label className="f"><span>Receita atribuída R (R$)</span><input inputMode="decimal" value={r} onChange={e => setR(e.target.value)} /></label><label className="f"><span>Pedidos pagos N</span><input inputMode="numeric" value={n} onChange={e => setN(e.target.value)} /></label></div>
      <dl className="dl" style={{ marginTop: 10 }}><dt>ROAS</dt><dd><X r={m.roas} /> <BandBadge m={m} /> <MetaBadge m={m} /></dd><dt>Saldo da mídia</dt><dd><Money c={m.saldoMidia} signed /></dd><dt>Retorno sobre a mídia</dt><dd>{m.retornoPct == null ? 'não aplicável' : m.retornoPct.toFixed(2).replace('.', ',') + '%'}</dd><dt>Margem após mídia</dt><dd>{m.margemPct == null ? 'não aplicável' : m.margemPct.toFixed(2).replace('.', ',') + '%'}</dd><dt>CPA pago</dt><dd>{m.cpa == null ? 'sem valor' : brlFmt(m.cpa)}</dd><dt>Ticket líquido</dt><dd>{m.ticket == null ? 'não aplicável' : brlFmt(m.ticket)}</dd><dt>CPA de referência p/ meta</dt><dd>{m.cpaMeta == null ? 'não aplicável' : brlFmt(m.cpaMeta)}</dd><dt>Falta para a meta</dt><dd><Money c={Math.round(m.faltaMeta)} /></dd></dl></section>
  </div>;
}
