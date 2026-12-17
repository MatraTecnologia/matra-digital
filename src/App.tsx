import React, { useState } from 'react';
import { LayoutDashboard, Layers, Clapperboard, Megaphone, Wallet, Bot, Settings, PanelLeftClose, PanelLeftOpen, Plus, ListChecks, Menu, ArrowLeft, Radio, SlidersHorizontal, MoreHorizontal } from 'lucide-react';
import { useApp, View, Filters, presetRange, dataDefault, REAL_DEFAULT } from './ui/ctx';
import { Btn, Drawer, Badge } from './ui/kit';
import { useStore } from './store';
import { ds, isData, setActive } from './data/dataset';
import { useServer } from './server-client';
import { INFORMED_PRODUCTS, INFORMED_SYNC } from './data/informed';
import Overview from './views/Overview';
import Live from './views/Live';
import Operations from './views/Operations';
import Wizard from './views/Wizard';
import Content from './views/Content';
import Traffic from './views/Traffic';
import Sales from './views/Sales';
import Hermes from './views/Hermes';
import SettingsView from './views/Settings';
import Login from './views/Login';
import { logout } from './server-client';

const NAV: { view: View; label: string; sub?: string; icon: React.ElementType; sec?: string }[] = [
  { view: 'visao-geral', label: 'Visão geral', icon: LayoutDashboard },
  { view: 'ao-vivo', label: 'Ao vivo', sub: 'Mapa, visitantes e vendas agora', icon: Radio },
  { view: 'operacoes', label: 'Operações', sub: 'Nichos, páginas, produtos e funis', icon: Layers },
  { view: 'conteudo', label: 'Conteúdo', sub: 'Estúdio, biblioteca e calendário', icon: Clapperboard },
  { view: 'trafego', label: 'Tráfego', sub: 'Campanhas, conjuntos e criativos', icon: Megaphone },
  { view: 'vendas', label: 'Vendas e financeiro', sub: 'Pedidos, custos e participação', icon: Wallet },
  { view: 'hermes', label: 'Hermes', sub: 'Recomendações e aprovações', icon: Bot },
  { view: 'configuracoes', label: 'Configurações', sub: 'Equipe, metas e integrações', icon: Settings },
];
const TITLES: Record<View, string> = { 'visao-geral': 'Visão geral', 'ao-vivo': 'Ao vivo', operacoes: 'Operações', 'nova-operacao': 'Criar operação', conteudo: 'Conteúdo', trafego: 'Tráfego', vendas: 'Vendas e financeiro', hermes: 'Hermes', configuracoes: 'Configurações' };
const FILTERED: View[] = ['visao-geral', 'trafego', 'vendas'];

class Boundary extends React.Component<{ children: React.ReactNode; k: string }, { err: string | null }> {
  state = { err: null as string | null };
  static getDerivedStateFromError(e: Error) { return { err: e.message }; }
  componentDidUpdate(p: { k: string }) { if (p.k !== this.props.k && this.state.err) this.setState({ err: null }); }
  render() { return this.state.err ? <div className="banner neg" role="alert"><div><b>Esta tela encontrou um erro e foi isolada.</b> {this.state.err}. Troque de tela ou de filtro; o restante do sistema continua funcionando.</div></div> : this.props.children; }
}

export default function App() {
  const server = useServer();
  const { view, go, history, back, filters, setFilters } = useApp();
  if (server.mode !== 'server' && filters.base === 'reais') setTimeout(() => setFilters({ base: 'informados', preset: 'tudo', from: null, to: null }), 0);
  // Com o servidor no ar, a plataforma só mostra dados reais (Kiwify + Meta, no escopo da Matra Digital).
  setActive(server.mode === 'server' || filters.base === 'reais' ? 'real' : 'sim');
  if (server.mode === 'server' && filters.base !== 'reais') setTimeout(() => setFilters(REAL_DEFAULT()), 0);
  if (server.mode === 'checking') return <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }} className="muted">Carregando Matra Digital…</div>;
  if (server.mode === 'login') return <Login />;
  return <Shell />;
}

function Shell() {
  const server = useServer();
  const { view, go, history, back } = useApp();
  const [collapsed, setCollapsed] = useState(false);
  const [sideOpen, setSideOpen] = useState(false);
  const [filtOpen, setFiltOpen] = useState(false);
  const pend = useStore(s => s.content.filter(c => c.status === 'em-revisao' || c.status === 'falhou').length + s.ops.filter(o => o.status === 'em-revisao').length);
  const nav = (v: View) => { go(v); setSideOpen(false); };
  return <div className={'app' + (collapsed ? ' collapsed' : '')}>
    {sideOpen && <div className="scrim" onClick={() => setSideOpen(false)} />}
    <nav className={'side' + (sideOpen ? ' open' : '')} aria-label="Menu principal">
      <div className="brand"><i>M</i><div className="lbl">Matra Digital<small>Operação interna</small></div></div>
      {NAV.map(n => <button key={n.view} className="nav" aria-current={view === n.view || (n.view === 'operacoes' && view === 'nova-operacao') ? 'page' : undefined} onClick={() => nav(n.view)} title={n.label}>
        <n.icon size={18} aria-hidden /><span className="lbl">{n.label}{n.sub && <span className="sub">{n.sub}</span>}</span>
      </button>)}
      <div className="grow" />
      {server.mode === 'server' && server.user && <div className="lbl small" style={{ padding: '6px 10px', color: '#9d9fae' }}>{server.user.name} · {server.user.role === 'admin' ? 'Administração' : server.user.role === 'trafego' ? 'Tráfego' : 'Conteúdo'}<br /><button className="btn ghost sm" style={{ color: '#d9d9e2', padding: 0 }} onClick={() => void logout()}>Sair</button></div>}
      {server.mode === 'local' && <div className="lbl small" style={{ padding: '6px 10px', color: '#9d9fae' }}>Modo demonstração local (sem servidor)</div>}
      <button className="nav hide-sm" onClick={() => setCollapsed(c => !c)} aria-label={collapsed ? 'Expandir menu' : 'Recolher menu'}>
        {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}<span className="lbl">Recolher menu</span>
      </button>
    </nav>
    <div className="main">
      <header className="top">
        {history.length > 0 && <Btn sm kind="ghost" onClick={back} title="Voltar à tela e aos filtros anteriores"><ArrowLeft size={16} /><span className="hide-sm">Voltar</span></Btn>}
        <h1>{TITLES[view]}</h1>
        <div className="grow" />
        {FILTERED.includes(view) && <span className="hide-desk"><Btn sm onClick={() => setFiltOpen(true)} className="mob-only"><SlidersHorizontal size={15} />Filtros</Btn></span>}
        <Btn onClick={() => go('hermes', { params: { tab: 'pendencias' } })}><ListChecks size={16} /><span className="hide-sm">Ver pendências</span>{pend > 0 && <Badge tone="warn" icon={false}>{pend}</Badge>}</Btn>
        <Btn kind="pri" onClick={() => go('nova-operacao')}><Plus size={16} />Criar operação</Btn>
      </header>
      {FILTERED.includes(view) && <div className="desk-filters"><FilterBar /></div>}
      <main className="content" id="conteudo-principal"><Boundary k={view + JSON.stringify(useApp().filters) + JSON.stringify(useApp().params)}>
        {view === 'visao-geral' && <Overview />}
        {view === 'ao-vivo' && <Live />}
        {view === 'operacoes' && <Operations />}
        {view === 'nova-operacao' && <Wizard />}
        {view === 'conteudo' && <Content />}
        {view === 'trafego' && <Traffic />}
        {view === 'vendas' && <Sales />}
        {view === 'hermes' && <Hermes />}
        {view === 'configuracoes' && <SettingsView />}
      </Boundary></main>
    </div>
    <nav className="mobnav" aria-label="Navegação compacta">
      {NAV.slice(0, 4).map(n => <button key={n.view} aria-current={view === n.view ? 'page' : undefined} onClick={() => nav(n.view)}><n.icon size={20} />{n.view === 'ao-vivo' ? 'Ao vivo' : n.label.split(' ')[0]}</button>)}
      <button onClick={() => setSideOpen(true)}><MoreHorizontal size={20} />Mais</button>
    </nav>
    <Drawer open={filtOpen} title="Filtros" onClose={() => setFiltOpen(false)}><FilterBar stacked /></Drawer>
  </div>;
}

export function FilterBar({ stacked }: { stacked?: boolean }) {
  const { filters: f, setFilters, view } = useApp();
  const server = useServer();
  const pages = useStore(s => s.pages);
  const sim = isData(f.base);
  const real = f.base === 'reais';
  const d = ds();
  const nichos = sim ? [...new Set(d.products.map(p => p.nicho))] : ['Esportes', 'Conteúdo cristão'];
  const pageOpts = sim ? d.pages.map(p => ({ id: p.id, nome: p.nome })) : pages.map(p => ({ id: p.id, nome: p.nome }));
  const prodOpts = sim ? d.products.map(p => ({ id: p.id, nome: p.nome })) : INFORMED_PRODUCTS.map(p => ({ id: p.id, nome: p.nome }));
  const setBase = (b: Filters['base']) => { if (b !== 'informados') setActive(b === 'reais' ? 'real' : 'sim'); setFilters(b === 'informados' ? { base: 'informados', preset: 'tudo', from: null, to: null, nicho: '', pageId: '', productId: '', canal: 'todos', comparar: false } : dataDefault(b)); };
  const setPreset = (p: string) => p === 'personalizado' ? setFilters({ preset: p }) : setFilters({ preset: p, ...presetRange(p) });
  const style: React.CSSProperties = stacked ? { display: 'grid', gap: 10 } : { display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'flex-end', padding: '10px 20px', borderBottom: '1px solid var(--line)', background: 'var(--panel)' };
  const w = stacked ? undefined : { width: 'auto' };
  return <div style={style} role="search" aria-label="Filtros da análise">
    {server.mode !== 'server' && <div className="f"><span>Base de dados</span>
      <div className="seg" role="group" aria-label="Base de dados">
        <button aria-pressed={f.base === 'informados'} onClick={() => setBase('informados')}>Informados</button>
        <button aria-pressed={f.base === 'simulacao'} onClick={() => setBase('simulacao')}>Simulação</button>
      </div></div>}
    <label className="f"><span>Período</span><select style={w} value={f.preset} onChange={e => setPreset(e.target.value)}>
      {real ? <><option value="hoje">Hoje</option><option value="ontem">Ontem</option><option value="3">Últimos 3 dias (com hoje)</option><option value="7">Últimos 7 dias (com hoje)</option><option value="14">Últimos 14 dias (com hoje)</option><option value="30">Últimos 30 dias (com hoje)</option><option value="tudo">Tudo (últimos 120 dias)</option></>
        : <><option value="tudo">Todo o período informado</option><option value="ontem">Ontem (24 h)</option><option value="3">Últimos 3 dias completos</option><option value="7">Últimos 7 dias completos</option><option value="14">Últimos 14 dias completos</option><option value="30">Últimos 30 dias (gerencial)</option></>}
      <option value="personalizado">Personalizado</option></select></label>
    {f.preset === 'personalizado' && <>
      <label className="f"><span>De</span><input type="date" style={w} value={f.from ?? ''} onChange={e => setFilters({ from: e.target.value || null })} /></label>
      <label className="f"><span>Até</span><input type="date" style={w} value={f.to ?? ''} onChange={e => setFilters({ to: e.target.value || null })} /></label></>}
    <label className="f"><span>Nicho</span><select style={w} value={f.nicho} onChange={e => setFilters({ nicho: e.target.value })}><option value="">Todos</option>{nichos.map(n => <option key={n}>{n}</option>)}</select></label>
    <label className="f"><span>Página</span><select style={w} value={f.pageId} onChange={e => setFilters({ pageId: e.target.value })}><option value="">Todas</option>{pageOpts.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}</select></label>
    <label className="f"><span>Produto</span><select style={w} value={f.productId} onChange={e => setFilters({ productId: e.target.value })}><option value="">Todos</option>{prodOpts.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}</select></label>
    <label className="f"><span>Canal</span><select style={w} value={f.canal} onChange={e => setFilters({ canal: e.target.value as any })} disabled={!sim} title={!sim ? 'Origem dos pedidos não separada nos dados informados' : undefined}>
      <option value="todos">Todos</option><option value="pago">Pago</option><option value="organico">Orgânico</option><option value="desconhecida">Origem desconhecida</option></select></label>
    <label className="row small" style={{ minHeight: 40 }}><input type="checkbox" checked={f.comparar} disabled={!sim || !f.from} onChange={e => setFilters({ comparar: e.target.checked })} />Comparar com período anterior</label>
    <div className="small muted" style={{ marginLeft: stacked ? 0 : 'auto', alignSelf: 'center' }}>{real ? <><Badge tone="pos">Dados reais</Badge> Kiwify + Meta, só a Matra Digital · atualizado {d.syncLabel ? new Date(d.syncLabel).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : 'nunca'}</> : sim ? <><Badge tone="sim">Simulação</Badge> Sincronizado: {d.syncLabel}</> : <>Última atualização: {INFORMED_SYNC}</>}</div>
    {view && null}
  </div>;
}
