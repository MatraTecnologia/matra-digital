// Escopo da Matra Digital: quais produtos da Kiwify e quais campanhas da Meta entram nos números da plataforma.
import React, { useCallback, useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { api, loadData, useServer } from '../server-client';
import { useApp } from '../ui/ctx';
import { Badge, Banner, Btn, Empty } from '../ui/kit';
import { brlFmt, intFmt } from '../lib/format';

export type ScopeProduct = { id: string; nome: string; incluido: boolean; auto: boolean; operacao: string | null; nicho: string | null; subcategoria: string | null; pedidos: number; aprovados: number; liquidoCents: number; ultimaVenda: string | null; principal: boolean };
export type ScopeCampaign = { id: string; nome: string; incluido: boolean; auto: boolean; operacao: string | null; produtoId: string | null; produtoAuto: boolean; gasto30dCents: number; status: string | null };
export type ScopeData = { produtos: ScopeProduct[]; campanhas: ScopeCampaign[] };

let cache: ScopeData | null = null;
export function useScope() {
  const [data, setData] = useState<ScopeData | null>(cache);
  const [erro, setErro] = useState<string | null>(null);
  const reload = useCallback(async () => { try { cache = await api<ScopeData>('scope'); setData(cache); setErro(null); } catch (e: any) { setErro(e.message); } }, []);
  useEffect(() => { void reload(); }, [reload]);
  return { data, erro, reload };
}

const dt = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: '2-digit' }) : '—');

export default function ScopeSettings() {
  const { data, erro, reload } = useScope();
  const { toast } = useApp();
  const user = useServer().user;
  const admin = user?.role === 'admin';
  const [busy, setBusy] = useState('');
  const [verTodas, setVerTodas] = useState(false);
  const save = async (path: string, body: object, id: string) => {
    setBusy(id);
    try { await api(path, { method: 'PUT', body: JSON.stringify(body) }); await reload(); await loadData(); toast('Escopo atualizado. Os números já foram recalculados.'); }
    catch (e: any) { toast(e.message, 'warn'); } finally { setBusy(''); }
  };
  if (erro) return <Banner tone="neg">Não foi possível ler o escopo: {erro}</Banner>;
  if (!data) return <p className="muted">Carregando produtos e campanhas…</p>;
  const ops = [...new Set(data.produtos.map(p => p.operacao).filter(Boolean) as string[])].sort();
  const incl = data.produtos.filter(p => p.incluido), fora = data.produtos.filter(p => !p.incluido);
  const camps = verTodas ? data.campanhas : data.campanhas.filter(c => c.incluido || c.gasto30dCents > 0);
  const nomeProd = (id: string | null) => data.produtos.find(p => p.id === id)?.nome ?? '—';
  const ProdRow = ({ p }: { p: ScopeProduct }) => <tr>
    <td><label className="row" style={{ gap: 8 }}><input type="checkbox" disabled={!admin || busy === p.id} checked={p.incluido} onChange={e => void save('scope/product', { id: p.id, incluido: e.target.checked }, p.id)} aria-label={`Incluir ${p.nome}`} /><span><b>{p.nome}</b>{p.principal && <> <Badge tone="acc" icon={false}>principal</Badge></>}</span></label></td>
    <td><input aria-label={`Operação de ${p.nome}`} list="ops-list" defaultValue={p.operacao ?? ''} placeholder="sem operação" disabled={!admin} style={{ width: 140 }} onBlur={e => { const v = e.target.value.trim(); if (v !== (p.operacao ?? '')) void save('scope/product', { id: p.id, operacao: v || null }, p.id); }} /></td>
    <td className="n">{intFmt(p.aprovados)}</td><td className="n">{brlFmt(p.liquidoCents)}</td><td className="small">{dt(p.ultimaVenda)}</td>
    <td>{p.auto ? <Badge icon={false}>automático</Badge> : <span className="row" style={{ gap: 4 }}><Badge tone="warn" icon={false}>manual</Badge>{admin && <Btn sm kind="ghost" title="Voltar à regra automática" onClick={() => void save('scope/product', { id: p.id, incluido: null, operacao: null }, p.id)}><RotateCcw size={13} /></Btn>}</span>}</td>
  </tr>;
  return <>
    <Banner tone="acc">A conta da Kiwify e a conta de anúncios são da Matra inteira (SpotForm, Zuno, clientes). Aqui fica o que é da <b>Matra Digital</b>: só o que está marcado entra na Visão geral, Ao vivo, Tráfego, Vendas e no Hermes. Regra automática: produtos com Run5K, Ironman ou Futsal no nome e campanhas que começam com “INFO”. {!admin && 'Só a Administração altera o escopo.'}</Banner>
    <datalist id="ops-list">{ops.map(o => <option key={o} value={o} />)}</datalist>
    <section className="panel" style={{ marginTop: 14 }}><header><h2>Produtos da Kiwify</h2><span className="small muted">{incl.length} na operação · {fora.length} fora</span></header>
      {!data.produtos.length ? <Empty title="Nenhum produto ainda" text="Os produtos aparecem aqui assim que a primeira venda da Kiwify for sincronizada." /> :
        <div className="tw"><table><thead><tr><th>Produto</th><th>Operação</th><th className="n">Vendas aprovadas</th><th className="n">Líquido</th><th>Última venda</th><th>Regra</th></tr></thead><tbody>
          {incl.map(p => <ProdRow key={p.id} p={p} />)}
          {fora.length > 0 && <tr><td colSpan={6} className="small muted" style={{ paddingTop: 14 }}><b>Fora da Matra Digital</b> (não entram nos números)</td></tr>}
          {fora.map(p => <ProdRow key={p.id} p={p} />)}
        </tbody></table></div>}
    </section>
    <section className="panel" style={{ marginTop: 14 }}><header><h2>Campanhas da Meta</h2><label className="row small"><input type="checkbox" checked={verTodas} onChange={e => setVerTodas(e.target.checked)} />Mostrar também as sem gasto em 30 dias</label></header>
      <div className="tw"><table><thead><tr><th>Campanha</th><th>Produto (para ROAS e CPA)</th><th className="n">Gasto 30 dias</th><th>Situação</th><th>Regra</th></tr></thead><tbody>
        {camps.map(c => <tr key={c.id}>
          <td><label className="row" style={{ gap: 8 }}><input type="checkbox" disabled={!admin || busy === c.id} checked={c.incluido} onChange={e => void save('scope/campaign', { id: c.id, incluido: e.target.checked }, c.id)} aria-label={`Incluir ${c.nome}`} /><b>{c.nome}</b></label></td>
          <td>{c.incluido ? <select aria-label={`Produto de ${c.nome}`} disabled={!admin || busy === c.id} value={c.produtoAuto ? '' : c.produtoId ?? ''} style={{ width: 'auto' }} onChange={e => void save('scope/campaign', { id: c.id, produtoId: e.target.value || null }, c.id)}>
            <option value="">{c.produtoAuto ? `Automático: ${nomeProd(c.produtoId)}` : 'Automático'}</option>{incl.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}</select> : <span className="muted small">—</span>}</td>
          <td className="n">{brlFmt(c.gasto30dCents)}</td><td className="small">{c.status === 'ACTIVE' ? <Badge tone="pos" icon={false}>Ativa</Badge> : c.status ? c.status.toLowerCase().replace(/_/g, ' ') : '—'}</td>
          <td>{c.auto ? <Badge icon={false}>automático</Badge> : <span className="row" style={{ gap: 4 }}><Badge tone="warn" icon={false}>manual</Badge>{admin && <Btn sm kind="ghost" title="Voltar à regra automática" onClick={() => void save('scope/campaign', { id: c.id, incluido: null }, c.id)}><RotateCcw size={13} /></Btn>}</span>}</td>
        </tr>)}
      </tbody></table></div>
    </section>
  </>;
}

/** Produtos reais na aba Operações › Produtos. */
export function RealProducts() {
  const { data, erro } = useScope();
  const { go } = useApp();
  if (erro) return <Banner tone="neg">Não foi possível ler os produtos: {erro}</Banner>;
  if (!data) return <p className="muted">Carregando produtos da Kiwify…</p>;
  const incl = data.produtos.filter(p => p.incluido);
  const ops = [...new Set(incl.map(p => p.operacao ?? 'Sem operação'))];
  return <>
    <Banner tone="acc">Produtos da Kiwify que fazem parte da Matra Digital, com vendas reais dos últimos 120 dias sincronizados. <Btn sm kind="ghost" onClick={() => go('configuracoes', { params: { tab: 'escopo' } })}>Ajustar escopo</Btn></Banner>
    {ops.map(op => { const ps = incl.filter(p => (p.operacao ?? 'Sem operação') === op); const ap = ps.reduce((a, p) => a + p.aprovados, 0), liq = ps.reduce((a, p) => a + p.liquidoCents, 0);
      return <section key={op} className="panel" style={{ marginTop: 14 }}><header><h2>{op}</h2><span className="small muted">{ps[0]?.nicho ?? '—'} · {intFmt(ap)} vendas · {brlFmt(liq)} líquidos</span></header>
        <div className="tw"><table><thead><tr><th>Produto</th><th>Papel</th><th className="n">Vendas aprovadas</th><th className="n">Líquido</th><th className="n">Líquido médio</th><th>Última venda</th></tr></thead><tbody>
          {ps.map(p => <tr key={p.id}><td><b>{p.nome}</b></td><td>{p.principal ? <Badge tone="acc" icon={false}>Oferta principal</Badge> : <Badge icon={false}>Complemento</Badge>}</td>
            <td className="n">{intFmt(p.aprovados)}</td><td className="n">{brlFmt(p.liquidoCents)}</td><td className="n">{p.aprovados ? brlFmt(Math.round(p.liquidoCents / p.aprovados)) : '—'}</td><td className="small">{dt(p.ultimaVenda)}</td></tr>)}
        </tbody></table></div></section>; })}
  </>;
}

export function RealNiches() {
  const { data } = useScope();
  if (!data) return <p className="muted">Carregando…</p>;
  const incl = data.produtos.filter(p => p.incluido);
  const nichos = [...new Set(incl.map(p => p.nicho ?? 'Sem nicho'))];
  return <>{nichos.map(n => { const ps = incl.filter(p => (p.nicho ?? 'Sem nicho') === n); const ops = [...new Set(ps.map(p => p.operacao ?? '—'))];
    return <section key={n} className="panel" style={{ marginBottom: 14 }}><h2>{n}</h2><p className="small muted">{ops.length} operação(ões) · {ps.length} produto(s) na Kiwify · {intFmt(ps.reduce((a, p) => a + p.aprovados, 0))} vendas · {brlFmt(ps.reduce((a, p) => a + p.liquidoCents, 0))}</p>
      {ops.map(o => <div key={o} className="row small"><span className="grow">{o}</span><span className="muted">{ps.filter(p => p.operacao === o).map(p => p.nome).join(', ')}</span></div>)}</section>; })}</>;
}
