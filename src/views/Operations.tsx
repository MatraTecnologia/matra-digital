import React, { useMemo, useState } from 'react';
import { Plus, ChevronRight, Repeat2 } from 'lucide-react';
import { useApp } from '../ui/ctx';
import { Badge, Banner, Btn, Field, Money, Tabs } from '../ui/kit';
import { useStore, update, audit } from '../store';
import { pendencias } from '../lib/operation';
import { brlFmt, todaySP, uid, intFmt } from '../lib/format';
import { missingByPage } from '../lib/contentOps';
import { simRecs } from '../lib/analytics';
import { pageGoals } from '../lib/finance';
import { ds } from '../data/dataset';
import { useServer } from '../server-client';
import { RealProducts, RealNiches } from './Scope';

type T = 'ops' | 'nichos' | 'paginas' | 'produtos' | 'funis';
export default function Operations() {
  const { params, setParams } = useApp();
  const tab = (params.tab as T) ?? 'ops';
  return <>
    <Tabs<T> value={tab} onChange={t => setParams({ ...params, tab: t })} tabs={[{ id: 'ops', label: 'Operações' }, { id: 'nichos', label: 'Nichos' }, { id: 'paginas', label: 'Páginas' }, { id: 'produtos', label: 'Produtos e ofertas' }, { id: 'funis', label: 'Funis' }]} />
    {tab === 'ops' && <OpsList />}{tab === 'nichos' && <NichosTab />}{tab === 'paginas' && <Paginas />}{tab === 'produtos' && <ProdutosTab />}{tab === 'funis' && <Funis />}
  </>;
}

function OpsList() {
  const ops = useStore(s => s.ops);
  const pages = useStore(s => s.pages);
  const { go } = useApp();
  return <div className="tw"><table><thead><tr><th>Operação</th><th>Status</th><th>Origem</th><th>Páginas</th><th>Etapa</th><th className="n">Pendências</th><th></th></tr></thead><tbody>
    {ops.map(o => { const p = pendencias(o); return <tr key={o.id} className="click" onClick={() => go('nova-operacao', { params: { opId: o.id } })}>
      <td><b>{o.nome}</b><div className="small muted">{o.strategy.nicho} · {o.strategy.subcategoria}</div></td>
      <td><Badge tone={o.status === 'aprovada' ? 'pos' : o.status === 'em-revisao' ? 'warn' : 'neutral'}>{o.status === 'aprovada' ? 'Aprovada' : o.status === 'em-revisao' ? 'Em revisão' : 'Rascunho'}</Badge></td>
      <td>{o.origem === 'duplicacao' ? 'Duplicação' : o.origem === 'texto' ? 'Pedido em texto' : 'Manual'}</td>
      <td className="small">{o.content.pageIds.map(id => pages.find(p => p.id === id)?.nome).join(', ')}</td>
      <td className="small">{['Estratégia', 'Produto', 'Funil', 'Conteúdo', 'Campanhas', 'Conferência'][o.step]}</td>
      <td className="n">{p.filter(x => x.bloqueia).length ? <Badge tone="neg">{p.filter(x => x.bloqueia).length}</Badge> : <Badge tone="pos">0</Badge>}</td><td><ChevronRight size={16} /></td></tr>; })}
  </tbody></table></div>;
}

function NichosTab() { return useServer().mode === 'server' ? <RealNiches /> : <Nichos />; }
function ProdutosTab() {
  const live = useServer().mode === 'server';
  const { go } = useApp();
  const planejados = useStore(s => s.products.filter(p => p.status !== 'ativo'));
  const cand = useMemo(() => simRecs().filter(r => r.id.startsWith('exp-')), [ds().id]);
  if (!live) return <Produtos />;
  return <><RealProducts />
    {planejados.length > 0 && <section className="panel" style={{ marginTop: 14 }}><h2>Planejados (ainda sem produto na Kiwify)</h2>{planejados.map(p => <div key={p.id} className="row small"><span className="grow">{p.nome}</span><span className="muted">{p.nicho}</span></div>)}</section>}
    <section className="panel" style={{ marginTop: 14 }}><header><h2>Qual oferta posso replicar em outra página?</h2></header>
      {cand.length ? cand.map(c => <div key={c.id} className="row between card" style={{ marginTop: 6 }}><div><b>{c.titulo}</b><div className="small muted">{c.evidencia.join(' · ')}</div></div><Btn sm onClick={() => go('nova-operacao')}><Repeat2 size={14} />Duplicar para outra página</Btn></div>)
        : <p className="small muted">Nenhuma campanha ficou na meta de ROAS pago por duas semanas seguidas com vendas rastreadas por UTM. Sem UTM nos anúncios, o Hermes não consegue confirmar qual oferta replicar.</p>}
    </section></>;
}
function Nichos() {
  const pages = useStore(s => s.pages);
  const products = useStore(s => s.products);
  const nichos = [...new Set([...pages.map(p => p.nicho), ...products.map(p => p.nicho)])];
  return <div className="grid g3">
    {nichos.map(n => <section key={n} className="panel"><h2>{n}</h2>
      <p className="small muted">{pages.filter(p => p.nicho === n).length} página(s) · {products.filter(p => p.nicho === n).length} produto(s)</p>
      {products.filter(p => p.nicho === n).map(p => <div key={p.id} className="row small"><span className="grow">{p.nome}</span><Badge tone={p.status === 'ativo' ? 'pos' : 'neutral'}>{p.status === 'ativo' ? 'Confirmado' : p.status === 'planejado' ? 'Planejado' : 'Rascunho'}</Badge></div>)}
    </section>)}
    <section className="panel"><h2>Terceiro nicho</h2><Badge>Planejado — em aberto</Badge><p className="small muted">Nenhuma decisão registrada. Use “Criar operação” para cadastrar quando houver definição.</p></section>
  </div>;
}

function Paginas() {
  const s = useStore(s => s);
  const { toast } = useApp();
  const [nova, setNova] = useState({ nome: '', nicho: 'Esportes' });
  const miss = missingByPage(s, todaySP(), 7);
  const g = pageGoals(s.pages.map(p => ({ pageId: p.id, name: p.nome, followers: p.seguidores, target: s.goals.seguidores })));
  return <>
    <Banner tone="acc">Meta de {intFmt(s.goals.seguidores)} seguidores avaliada por página: uma página acima da meta não compensa outra abaixo. {g.atingidas} de {g.total} na meta.</Banner>
    <div className="tw"><table><thead><tr><th>Página</th><th>Nicho</th><th>Status</th><th className="n">Seguidores</th><th>Meta</th><th className="n">Vídeos faltando (7 dias)</th></tr></thead><tbody>
      {s.pages.map(p => { const gr = g.rows.find(r => r.pageId === p.id)!; return <tr key={p.id}><td><b>{p.nome}</b>{p.nota && <div className="small muted">{p.nota}</div>}</td><td>{p.nicho}</td><td><Badge tone={p.status === 'ativa' ? 'pos' : 'neutral'}>{p.status === 'ativa' ? 'Ativa' : 'Planejada'}</Badge></td>
        <td className="n"><input aria-label={`Seguidores de ${p.nome}`} style={{ width: 110, textAlign: 'right' }} inputMode="numeric" placeholder="não informado" defaultValue={p.seguidores ?? ''} onBlur={e => { const v = e.target.value.trim() === '' ? null : Math.max(0, parseInt(e.target.value.replace(/\D/g, '')) || 0); if (v === p.seguidores) return; update(d => { const x = d.pages.find(y => y.id === p.id)!; audit(d, { acao: 'Atualizar seguidores', alvo: x.nome, motivo: 'Lançamento manual', anterior: String(x.seguidores ?? 'não informado'), proposto: String(v ?? 'não informado'), efeito: 'Local' }); x.seguidores = v; }); toast('Seguidores atualizados.'); }} /></td>
        <td>{gr.status === 'sem-dado' ? <Badge>Sem dado</Badge> : gr.status === 'atingida' ? <Badge tone="pos">Atingida</Badge> : <Badge tone="neg">Abaixo</Badge>}</td>
        <td className="n">{p.status === 'ativa' ? miss.find(m => m.pageId === p.id)?.falta : '—'}</td></tr>; })}
    </tbody></table></div>
    <section className="panel" style={{ marginTop: 14 }}><h2>Cadastrar página</h2><div className="row" style={{ marginTop: 8 }}>
      <input aria-label="Nome da página" placeholder="Nome da página" value={nova.nome} onChange={e => setNova({ ...nova, nome: e.target.value })} style={{ width: 260 }} />
      <select aria-label="Nicho" value={nova.nicho} onChange={e => setNova({ ...nova, nicho: e.target.value })} style={{ width: 200 }}><option>Esportes</option><option>Conteúdo cristão</option><option>Terceiro nicho (em aberto)</option></select>
      <Btn disabled={!nova.nome.trim()} onClick={() => { update(d => { d.pages.push({ id: uid('pg'), nome: nova.nome.trim(), nicho: nova.nicho, status: 'planejada', seguidores: null, productIds: [] }); audit(d, { acao: 'Cadastrar página', alvo: nova.nome, motivo: '—', anterior: '—', proposto: 'planejada', efeito: 'Local' }); }); setNova({ ...nova, nome: '' }); toast('Página cadastrada como planejada.'); }}><Plus size={15} />Adicionar</Btn></div></section>
  </>;
}

function Produtos() {
  const products = useStore(s => s.products);
  const { go } = useApp();
  const cand = useMemo(() => simRecs().filter(r => r.id.startsWith('exp-')), [ds().id]);
  return <>
    <div className="tw"><table><thead><tr><th>Produto</th><th>Nicho</th><th>Subcategoria</th><th>Status</th><th className="n">Preço</th><th></th></tr></thead><tbody>
      {products.map(p => <tr key={p.id}><td><b>{p.nome}</b></td><td>{p.nicho}</td><td>{p.subcategoria}</td><td><Badge tone={p.status === 'ativo' ? 'pos' : 'neutral'}>{p.status === 'ativo' ? 'Ativo' : p.status === 'planejado' ? 'Planejado' : 'Rascunho'}</Badge></td><td className="n">{p.precoCents ? brlFmt(p.precoCents) : 'a definir'}</td>
        <td>{p.opId && <Btn sm onClick={() => go('nova-operacao', { params: { opId: p.opId } })}>Abrir operação</Btn>}</td></tr>)}
    </tbody></table></div>
    <section className="panel" style={{ marginTop: 14 }}><header><h2>Qual oferta posso replicar em outra página?</h2></header>
      <p className="small muted">Dados informados: Run e Iron ainda sem ROAS pago confirmado, então nenhuma oferta real é recomendada para replicação. Na base Simulação, o Hermes indica:</p>
      {cand.map(c => <div key={c.id} className="row between card" style={{ marginTop: 6 }}><div><Badge tone="sim">Simulação</Badge> <b>{c.titulo}</b><div className="small muted">{c.evidencia.join(' · ')}</div></div>
        <Btn sm onClick={() => go('nova-operacao')}><Repeat2 size={14} />Duplicar para outra página</Btn></div>)}
    </section>
  </>;
}

function Funis() {
  const ops = useStore(s => s.ops);
  const { go } = useApp();
  return <div className="tw"><table><thead><tr><th>Operação</th><th>Modelo</th><th>Página de vendas</th><th className="n">Preço</th><th>Líquido</th><th>Adicional</th><th>Pós-compra</th><th>Encaminhamento</th><th>Checkout</th></tr></thead><tbody>
    {ops.map(o => { const f = o.funnel; const liq = f.taxaModo === 'liquido' ? f.liquidoCents : f.taxaCents != null ? f.precoCents - f.taxaCents : null; return <tr key={o.id} className="click" onClick={() => go('nova-operacao', { params: { opId: o.id } })}>
      <td><b>{o.nome}</b></td><td>{f.modo === 'anuncio-checkout' ? 'Anúncio → checkout' : 'Conteúdo → checkout'}</td><td>{f.paginaVendas ? 'Sim' : 'Não'}</td><td className="n"><Money c={f.precoCents} /></td><td>{liq == null ? <Badge tone="warn">pendente</Badge> : brlFmt(liq)}</td>
      <td>{f.bump.ativo ? f.bump.nome : '—'}</td><td>{f.upsell.ativo ? f.upsell.nome : '—'}</td><td>{f.encaminhamento.ativo ? `${f.encaminhamento.destino || 'a definir'} (oportunidade)` : '—'}</td>
      <td>{f.checkoutUrl ? <Badge tone="pos">Associado</Badge> : <Badge tone="warn">Pendente</Badge>}</td></tr>; })}
  </tbody></table></div>;
}
