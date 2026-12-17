import React, { useMemo, useState } from 'react';
import { Download, Plus, Trash2, Copy } from 'lucide-react';
import { ds, dsCampaign, dsProduct, dsPage, dsCampaignOfAd, isData, dataLabel } from '../data/dataset';
import { useApp } from '../ui/ctx';
import { Badge, Banner, BandBadge, Btn, Empty, Field, Money, MetaBadge, Tabs, X } from '../ui/kit';
import { simFilter } from './Overview';
import { ordersInScope, totals, campaignRows, comp, simRecs, productRows, simOrders, ATTRIBUTION_RULE, utmCoverage, MIN_COBERTURA } from '../lib/analytics';
import { informedSummary, INFORMED_HISTORY } from '../data/informed';
import { brlFmt, dateBR, parseBRL, toCSV, xFmt, uid, todaySP, intFmt, addDays } from '../lib/format';
import { netMain, netBump, netTotal, WINDOWS, windowRange, metrics, BAND_LABEL } from '../lib/hermes';
import { buildDRE, COST_LABEL, CostCategory, Rateio, RATEIO_LABEL, ratear, simulateParticipation, projectScenario, pageGoals } from '../lib/finance';
import { useStore, update, audit } from '../store';
import { contentGaps } from '../lib/contentOps';

type T = 'pedidos' | 'resultado' | 'custos' | 'participacao' | 'fechamento' | 'metas';
export default function Sales() {
  const { params, setParams } = useApp();
  const tab = (params.tab as T) ?? 'pedidos';
  return <>
    <Tabs<T> value={tab} onChange={t => setParams({ ...params, tab: t })} tabs={[{ id: 'pedidos', label: 'Pedidos e origem' }, { id: 'resultado', label: 'Resultado' }, { id: 'custos', label: 'Custos e rateio' }, { id: 'participacao', label: 'Participação' }, { id: 'fechamento', label: 'Relatório de fechamento' }, { id: 'metas', label: 'Metas e cenários' }]} />
    {tab === 'pedidos' && <Orders />}{tab === 'resultado' && <Result />}{tab === 'custos' && <Costs />}{tab === 'participacao' && <Participation />}{tab === 'fechamento' && <Closing />}{tab === 'metas' && <Goals />}
  </>;
}

function Orders() {
  const { filters, params, setParams, copy } = useApp();
  const iron = useStore(s => s.ironPeriodo);
  const [grp, setGrp] = useState<'produto' | 'subcategoria' | 'nicho' | 'operacao'>('produto');
  if (filters.base === 'informados') {
    const s = informedSummary({ from: filters.from, to: filters.to, ironPeriodo: iron });
    return <><Banner tone="warn">Nenhum pedido individual foi informado para Run e Iron. A origem (pago, orgânico, desconhecida) permanece <b>desconhecida</b> até a importação dos pedidos do checkout. Ausência de dados não significa zero vendas.</Banner>
      <div className="tw"><table><thead><tr><th>Produto</th><th className="n">Receita líquida</th><th>Pago</th><th>Orgânico</th><th>Origem desconhecida</th></tr></thead><tbody>{s.rows.map(r => <tr key={r.id}><td>{r.nome}</td><td className="n"><Money c={r.liquidoCents} /></td><td>não separado</td><td>não separado</td><td><Money c={r.liquidoCents} /> (total)</td></tr>)}</tbody></table></div>
      <p className="small muted">Referência histórica: {INFORMED_HISTORY.vendas} vendas, {brlFmt(INFORMED_HISTORY.liquidoCents)} líquidos — não somada.</p></>;
  }
  const sf = simFilter(filters);
  const rows = ordersInScope(sf, { campaignId: params.campaignId });
  const st = simOrders().stats;
  const all = ordersInScope({ ...sf, canal: 'todos' });
  const ap = all.filter(x => x.o.status === 'aprovado');
  const by = (k: string) => ap.filter(x => x.a.kind === k).reduce((a, x) => a + netTotal(x.o), 0);
  const keyOf = (pid: string) => { const p = dsProduct(pid)!; return grp === 'produto' ? p.nome : grp === 'subcategoria' ? p.subcategoria : grp === 'nicho' ? p.nicho : p.operacao; };
  const groups = [...new Set(ds().products.map(p => keyOf(p.id)))].map(k => { const xs = ap.filter(x => keyOf(x.o.productId) === k); return { k, n: xs.length, entrada: xs.reduce((a, x) => a + netMain(x.o), 0), adic: xs.reduce((a, x) => a + netBump(x.o), 0), pago: xs.filter(x => x.a.kind === 'pago').reduce((a, x) => a + netTotal(x.o), 0), org: xs.filter(x => x.a.kind === 'organico').reduce((a, x) => a + netTotal(x.o), 0), unk: xs.filter(x => x.a.kind === 'desconhecida').reduce((a, x) => a + netTotal(x.o), 0) }; }).filter(g => g.n);
  const csv = () => toCSV([['Pedido', 'Data', 'Produto', 'Status', 'Líquido entrada', 'Líquido adicional', 'Origem', 'Campanha', 'Anúncio', 'Recompra'], ...rows.map(({ o, a }) => [o.orderId, dateBR(o.date), (dsProduct(o.productId)?.nome ?? o.productId), o.status, (netMain(o) / 100).toFixed(2).replace('.', ','), (netBump(o) / 100).toFixed(2).replace('.', ','), a.kind, a.kind === 'pago' ? dsCampaign(a.claim.campaignId)?.nome ?? '' : '', a.kind === 'pago' ? a.claim.adId ?? '' : '', o.repurchase ? 'sim' : 'não'])]);
  const pathOf = (x: typeof rows[0]) => x.a.kind === 'pago' ? [dsCampaignOfAd(x.a.claim.adId!)?.a.nome ?? 'anúncio', dsCampaign(x.a.claim.campaignId)?.nome ?? '', 'Checkout', 'Compra', ...(netBump(x.o) ? ['Adicional'] : [])] : x.a.kind === 'organico' ? [dsPage(x.a.pageId)?.nome ?? '', `Vídeo ${x.a.videoId?.slice(-10) ?? ''}`, 'Checkout', 'Compra', ...(netBump(x.o) ? ['Adicional'] : [])] : ['Origem desconhecida', 'Checkout', 'Compra'];
  return <>
    <Banner tone={ds().kind === 'real' ? 'acc' : 'sim'}><b>{dataLabel()}.</b> {st.eventos} eventos do checkout → {st.unicos} pedidos únicos ({st.duplicados} eventos duplicados descartados). {st.pendentes} Pix pendentes/boletos gerados não contam. {st.devolvidos} estornos/reembolsos registrados uma única vez. {ATTRIBUTION_RULE}. Compras do pixel não são somadas às do checkout; o produto comprado é conferido.</Banner>
    <div className="grid g3"><div className="panel"><span className="small muted">Pago atribuído</span><p className="num" style={{ fontSize: 20, margin: 0 }}>{brlFmt(by('pago'))}</p></div><div className="panel"><span className="small muted">Orgânico</span><p className="num" style={{ fontSize: 20, margin: 0 }}>{brlFmt(by('organico'))}</p></div><div className="panel"><span className="small muted">Origem desconhecida (não rateada)</span><p className="num" style={{ fontSize: 20, margin: 0 }}>{brlFmt(by('desconhecida'))}</p></div></div>
    <div className="row between" style={{ marginTop: 14 }}><h2 className="sec" style={{ margin: 0 }}>Análise por</h2><select aria-label="Agrupar por" style={{ width: 'auto' }} value={grp} onChange={e => setGrp(e.target.value as any)}><option value="produto">Produto</option><option value="subcategoria">Subcategoria</option><option value="nicho">Nicho</option><option value="operacao">Operação</option></select></div>
    <div className="tw" style={{ marginTop: 6 }}><table><thead><tr><th>{grp}</th><th className="n">Pedidos</th><th className="n">Entrada</th><th className="n">Adicionais</th><th className="n">Total</th><th className="n">Pago</th><th className="n">Orgânico</th><th className="n">Desconhecida</th></tr></thead><tbody>{groups.map(g => <tr key={g.k}><td>{g.k}</td><td className="n">{g.n}</td><td className="n"><Money c={g.entrada} /></td><td className="n"><Money c={g.adic} /></td><td className="n"><Money c={g.entrada + g.adic} /></td><td className="n"><Money c={g.pago} /></td><td className="n"><Money c={g.org} /></td><td className="n"><Money c={g.unk} /></td></tr>)}</tbody></table></div>
    <div className="row between" style={{ marginTop: 14 }}><h2 className="sec" style={{ margin: 0 }}>Pedidos {params.campaignId && <Badge tone="acc">Campanha: {dsCampaign(params.campaignId)?.nome} <button className="btn ghost sm" onClick={() => setParams({ ...params, campaignId: undefined })}>remover filtro</button></Badge>}</h2><Btn sm onClick={() => copy(csv(), 'CSV de pedidos')}><Download size={14} />Exportar CSV</Btn></div>
    {!rows.length ? <Empty title="Sem pedidos neste recorte" /> : <div className="tw" style={{ marginTop: 6, maxHeight: 520, overflowY: 'auto' }}><table><thead><tr><th>Pedido</th><th>Data</th><th>Produto</th><th>Status</th><th className="n">Entrada</th><th className="n">Adicional</th><th>Percurso até a venda</th></tr></thead><tbody>
      {rows.slice().sort((a, b) => b.o.ts.localeCompare(a.o.ts)).slice(0, 300).map(x => <tr key={x.o.orderId}><td className="num small">{x.o.orderId}{x.o.events > 1 && <div className="muted">{x.o.events} eventos</div>}</td><td className="num">{dateBR(x.o.date).slice(0, 5)}</td><td className="small">{dsProduct(x.o.productId)?.nome}</td>
        <td>{x.o.status === 'aprovado' ? <Badge tone="pos">Aprovado</Badge> : x.o.status === 'reembolsado' || x.o.status === 'estornado' ? <Badge tone="neg">{x.o.status === 'reembolsado' ? 'Reembolsado' : 'Estornado'}</Badge> : <Badge>{x.o.status === 'pix_pendente' ? 'Pix pendente' : 'Boleto gerado'}</Badge>}{x.o.repurchase && <Badge tone="acc">recompra</Badge>}</td>
        <td className="n">{x.o.status === 'aprovado' ? <Money c={netMain(x.o)} /> : <span className="muted">não conta</span>}</td><td className="n">{x.o.status === 'aprovado' && netBump(x.o) ? <Money c={netBump(x.o)} /> : '—'}</td>
        <td className="small">{pathOf(x).join(' → ')}{x.a.kind === 'pago' && x.a.descartadas > 0 && <span className="muted"> ({x.a.descartadas} outra(s) reivindicação(ões) descartada(s))</span>}</td></tr>)}
    </tbody></table>{rows.length > 300 && <p className="small muted" style={{ padding: 8 }}>Mostrando 300 de {rows.length}. Exporte o CSV para todos.</p>}</div>}
  </>;
}

function useDRE() {
  const { filters } = useApp();
  const costs = useStore(s => s.costs);
  const iron = useStore(s => s.ironPeriodo);
  if (filters.base === 'informados') {
    const s = informedSummary({ from: filters.from, to: filters.to, ironPeriodo: iron });
    const cs = costs.filter(c => c.base === 'informados');
    return { dre: buildDRE({ bruto: null, taxas: null, liquidoInformado: true, liquido: s.T, midia: s.G, costs: cs }), base: 'informados' as const, periodo: 'Totais informados' };
  }
  const sf = simFilter(filters);
  const ap = ordersInScope({ ...sf, canal: 'todos' }).filter(x => x.o.status === 'aprovado');
  const bruto = ap.reduce((a, x) => a + x.o.grossCents + x.o.bumpGrossCents, 0);
  const liquido = ap.reduce((a, x) => a + netTotal(x.o), 0);
  const t = totals(sf);
  const cs = costs.filter(c => c.base === filters.base && c.from <= sf.to && c.to >= sf.from);
  return { dre: buildDRE({ bruto, taxas: bruto - liquido, liquidoInformado: true, liquido, midia: t.G, costs: cs }), base: filters.base, periodo: `${dateBR(sf.from)} a ${dateBR(sf.to)}` };
}

function Result() {
  const { dre, base, periodo } = useDRE();
  return <>
    {isData(base) ? <Banner tone={base === 'reais' ? 'acc' : 'sim'}>{dataLabel()} · {periodo}</Banner> : <Banner tone="warn">Dados informados: receita bruta e taxas não foram informadas; o líquido já vem do checkout e a taxa não é descontada de novo.</Banner>}
    <div className="tw"><table><thead><tr><th>Linha</th><th className="n">Valor</th><th>Situação</th><th>Nota</th></tr></thead><tbody>
      {dre.lines.map(l => <tr key={l.key}><td style={{ paddingLeft: l.sign === 0 ? 24 : 10 }}>{l.sign === -1 ? '(−) ' : l.sign === 1 ? '' : ''}{l.label}</td><td className="n">{l.cents == null ? <span className="muted">—</span> : <Money c={l.cents} />}</td><td>{l.status === 'pendente' ? <Badge tone="warn">Pendente</Badge> : l.status === 'informativo' ? <Badge>Informativo</Badge> : <Badge tone="pos">Ok</Badge>}</td><td className="small muted">{l.note}</td></tr>)}
      <tr className="total"><td>Saldo após mídia</td><td className="n"><Money c={dre.saldoAposMidia} signed /></td><td colSpan={2} className="small">Não é lucro líquido</td></tr>
      <tr className="total"><td>Resultado apurado</td><td className="n"><Money c={dre.resultado} signed /></td><td colSpan={2}>{dre.provisorio ? <Badge tone="warn">Provisório: {dre.pendentes} linha(s) pendente(s)</Badge> : <Badge tone="pos">Completo</Badge>}</td></tr>
    </tbody></table></div>
    <p className="small muted">Cadastre custos em “Custos e rateio”. Cada custo é deduzido uma única vez; taxas informadas pelo checkout não são deduzidas de novo.</p>
  </>;
}

function Costs() {
  const { filters, toast } = useApp();
  const costs = useStore(s => s.costs);
  const base = filters.base;
  const [f, setF] = useState({ category: 'ferramentas' as CostCategory, label: '', valor: '', from: addDays(ds().end, -29), to: ds().end, rateio: 'receita' as Rateio, productId: '' });
  const list = costs.filter(c => c.base === base);
  const sf = simFilter(filters);
  const pr = isData(base) ? productRows({ ...sf, productId: undefined }) : [];
  const pesos = (r: Rateio) => Object.fromEntries(pr.map(p => [p.nome, r === 'receita' ? p.T : r === 'gasto' ? p.G : 1]));
  return <>
    {isData(base) ? <Banner tone={base === 'reais' ? 'acc' : 'sim'}>Custos da base {dataLabel()} ficam separados das outras bases.</Banner> : <Banner tone="acc">Custos dos dados informados. Nenhum custo de ferramentas, equipe ou tributos foi informado até agora.</Banner>}
    <section className="panel"><h2>Cadastrar custo</h2>
      <div className="fields" style={{ marginTop: 8 }}>
        <Field label="Categoria"><select value={f.category} onChange={e => setF({ ...f, category: e.target.value as CostCategory })}>{Object.entries(COST_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></Field>
        <Field label="Descrição"><input value={f.label} onChange={e => setF({ ...f, label: e.target.value })} placeholder="ex.: Editor de vídeo" /></Field>
        <Field label="Valor (R$)"><input inputMode="decimal" value={f.valor} onChange={e => setF({ ...f, valor: e.target.value })} /></Field>
        <Field label="De"><input type="date" value={f.from} onChange={e => setF({ ...f, from: e.target.value })} /></Field>
        <Field label="Até"><input type="date" value={f.to} onChange={e => setF({ ...f, to: e.target.value })} /></Field>
        <Field label="Critério de rateio"><select value={f.rateio} onChange={e => setF({ ...f, rateio: e.target.value as Rateio })}>{Object.entries(RATEIO_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></Field>
      </div>
      <Btn kind="pri" style={{ marginTop: 10 }} disabled={!f.label.trim() || parseBRL(f.valor) == null} onClick={() => { update(d => { d.costs.push({ id: uid('cst'), base, category: f.category, label: f.label.trim(), cents: parseBRL(f.valor)!, from: f.from, to: f.to, rateio: f.rateio }); audit(d, { acao: 'Lançar custo', alvo: f.label, motivo: COST_LABEL[f.category], anterior: '—', proposto: brlFmt(parseBRL(f.valor)!), efeito: 'Local' }); }); setF({ ...f, label: '', valor: '' }); toast('Custo lançado.'); }}><Plus size={15} />Lançar</Btn>
    </section>
    <h2 className="sec">Lançamentos</h2>
    {!list.length ? <Empty title="Nenhum custo lançado" text="As linhas sem lançamento aparecem como pendentes no resultado." /> :
      <div className="tw"><table><thead><tr><th>Categoria</th><th>Descrição</th><th className="n">Valor</th><th>Período</th><th>Rateio</th><th></th></tr></thead><tbody>{list.map(c => <React.Fragment key={c.id}><tr><td>{COST_LABEL[c.category]}</td><td>{c.label}</td><td className="n"><Money c={c.cents} /></td><td className="small">{dateBR(c.from)} a {dateBR(c.to)}</td><td className="small">{RATEIO_LABEL[c.rateio]}</td><td><Btn sm kind="danger" aria-label="Remover" onClick={() => update(d => { d.costs = d.costs.filter(x => x.id !== c.id); audit(d, { acao: 'Remover custo', alvo: c.label, motivo: '—', anterior: brlFmt(c.cents), proposto: '—', efeito: 'Local' }); })}><Trash2 size={14} /></Btn></td></tr>
        {isData(base) && c.rateio !== 'direto' && <tr><td colSpan={6} className="small muted">Rateio: {Object.entries(ratear(c.cents, pesos(c.rateio))).map(([k, v]) => `${k} ${brlFmt(v)}`).join(' · ')}</td></tr>}</React.Fragment>)}</tbody></table></div>}
  </>;
}

function Participation() {
  const { toast } = useApp();
  const ps = useStore(s => s.participants);
  const baseKind = useStore(s => s.partBase);
  const manual = useStore(s => s.partManualCents);
  const { dre, periodo } = useDRE();
  const base = baseKind === 'resultado' ? dre.resultado : baseKind === 'saldo-global' ? dre.saldoAposMidia : baseKind === 'manual' ? manual : null;
  const res = simulateParticipation(base, ps);
  return <>
    <Banner tone="acc">Simulação de participação. Nenhum percentual, sociedade ou forma de pagamento é presumido. Nada é movimentado.</Banner>
    <section className="panel">
      <div className="fields">
        <Field label="Base acordada"><select value={baseKind ?? ''} onChange={e => update(d => { d.partBase = (e.target.value || null) as any; })}><option value="">A definir</option><option value="resultado">Resultado apurado ({periodo})</option><option value="saldo-global">Saldo após mídia ({periodo})</option><option value="manual">Valor acordado manualmente</option></select></Field>
        {baseKind === 'manual' && <Field label="Valor da base (R$)"><input inputMode="decimal" defaultValue={manual != null ? (manual / 100).toFixed(2).replace('.', ',') : ''} onBlur={e => update(d => { d.partManualCents = parseBRL(e.target.value); })} /></Field>}
        <div className="f"><span>Base disponível</span><b className="num" style={{ fontSize: 18 }}>{base == null ? 'A definir' : <Money c={base} signed />}</b>{baseKind === 'resultado' && dre.provisorio && <Badge tone="warn">Resultado provisório</Badge>}</div>
      </div>
      <h3 style={{ fontSize: 15 }}>Participantes e regras do período</h3>
      {ps.map((p, i) => <div key={p.id} className="row" style={{ marginBottom: 6 }}>
        <input aria-label="Nome" value={p.name} style={{ width: 160 }} onChange={e => update(d => { d.participants[i].name = e.target.value; })} />
        <select aria-label="Regra" style={{ width: 170 }} value={p.mode} onChange={e => update(d => { d.participants[i].mode = e.target.value as any; d.participants[i].value = 0; })}><option value="indefinido">A definir</option><option value="pct">Percentual da base</option><option value="fixo">Valor fixo</option></select>
        {p.mode !== 'indefinido' && <input aria-label="Valor" inputMode="decimal" style={{ width: 120 }} key={p.mode} defaultValue={p.value ? (p.value / 100).toFixed(2).replace('.', ',') : ''} placeholder={p.mode === 'pct' ? '%' : 'R$'} onBlur={e => update(d => { d.participants[i].value = parseBRL(e.target.value) ?? 0; })} />}
        <Btn sm kind="danger" aria-label="Remover participante" onClick={() => update(d => { d.participants.splice(i, 1); })}><Trash2 size={14} /></Btn>
      </div>)}
      <Btn sm onClick={() => update(d => { d.participants.push({ id: uid('pt'), name: 'Novo participante', mode: 'indefinido', value: 0 }); })}><Plus size={14} />Adicionar participante</Btn>
    </section>
    <section className="panel" style={{ marginTop: 14 }}><h2>Resultado da simulação</h2>
      {res.status === 'ok' ? <><div className="tw" style={{ marginTop: 8 }}><table><thead><tr><th>Participante</th><th className="n">Valor simulado</th></tr></thead><tbody>{res.rows.map(r => <tr key={r.id}><td>{r.name}</td><td className="n"><Money c={r.cents} /></td></tr>)}<tr className="total"><td>Não distribuído</td><td className="n"><Money c={res.retido} /></td></tr></tbody></table></div><p className="small muted">{res.msg}</p></>
        : <Banner tone={res.status === 'bloqueado' ? 'neg' : 'warn'}>{res.msg}</Banner>}
    </section>
  </>;
}

export function closingText(o: { gaps: string[]; resp: string }) {
  const L: string[] = [];
  L.push(`*Fechamento Matra Digital — ${ds().kind === 'real' ? 'dados reais (Kiwify + Meta)' : 'base SIMULAÇÃO (fictícia)'}*`, `Referência: último dia completo ${dateBR(ds().end)} · fuso America/Sao_Paulo · ${ATTRIBUTION_RULE}`, '');
  for (const w of WINDOWS) {
    const r = windowRange(ds().end, w.days);
    const t = totals(r);
    const c = comp(r);
    L.push(`*${w.label}* (${dateBR(r.from).slice(0, 5)}–${dateBR(r.to).slice(0, 5)})${w.key === '30' ? ' — gerencial, não somar às outras janelas' : ''}`);
    L.push(`Receita líquida ${brlFmt(t.T)} · mídia ${brlFmt(t.G)} · saldo global ${brlFmt(t.T - t.G)} · ROAS pago ${xFmt(t.m.roas)} (${BAND_LABEL[t.m.band]}${t.m.meta ? ', meta atingida' : ', abaixo da meta'})`);
    if (c.perdas) L.push(`Perdas: ${c.mensagem}`);
    L.push('');
  }
  const recs = simRecs().slice(0, 5);
  L.push('*Ganhos*', ...campaignRows(windowRange(ds().end, 7)).filter(r => r.m.saldoMidia > 0).map(r => `+ ${r.nome}: ${brlFmt(r.m.saldoMidia)} (${xFmt(r.m.roas)})`), '');
  L.push('*Perdas*', ...campaignRows(windowRange(ds().end, 7)).filter(r => r.m.saldoMidia < 0).map(r => `− ${r.nome}: ${brlFmt(r.m.saldoMidia)} (${xFmt(r.m.roas)})`), '');
  L.push('*Pendências e responsáveis*', ...recs.map(r => `• ${r.titulo} → ${r.acao}${r.aprovacao ? ' [depende de aprovação]' : ''} — resp.: ${o.resp}`), ...o.gaps.map(g => `• ${g} — resp.: equipe de conteúdo`));
  L.push('', 'Saldo após mídia não é lucro: ferramentas, equipe e tributos à parte.');
  return L.join('\n');
}

function Closing() {
  const { filters, copy } = useApp();
  const s = useStore(s => s);
  const gaps = contentGaps(s).filter(g => g.faltam).map(g => `${g.page}: faltam ${g.faltam} vídeo(s) para ${g.quando}`);
  if (filters.base === 'informados') {
    const sum = informedSummary({ from: null, to: null, ironPeriodo: s.ironPeriodo });
    const txt = [`*Fechamento Matra Digital — dados informados*`, '', ...sum.rows.map(r => `${r.nome}${r.periodo ? ` (${dateBR(r.periodo.from)} a ${dateBR(r.periodo.to)})` : ' (datas a confirmar)'}: ${brlFmt(r.liquidoCents)} líquidos − ${brlFmt(r.midiaCents)} de mídia = ${brlFmt(r.saldo)} de saldo. Relação global ${xFmt(r.relacao)}; ROAS pago não confirmado.`), '', `Soma dos saldos informados: ${brlFmt(sum.saldo)} — não é fechamento semanal reconciliado.`, '', '*Pendências*', '• Separar a origem dos pedidos de Run e Iron', '• Confirmar as datas da Iron', '• Definir limite de perda por campanha', ...gaps.map(g => `• ${g}`), '', 'Janelas de 24 h, 3, 7, 14 e 30 dias exigem registros diários: indisponíveis nos dados informados.'].join('\n');
    return <><Banner tone="warn">Sem registros diários, as janelas de 24 h a 30 dias não podem ser calculadas com os dados informados. Troque para Simulação para ver o relatório completo.</Banner><pre className="txt">{txt}</pre><div className="row"><Btn kind="pri" onClick={() => copy(txt, 'Texto do fechamento')}><Copy size={15} />Copiar texto para o grupo</Btn></div></>;
  }
  const txt = closingText({ gaps, resp: 'Ryan (tráfego)' });
  const csv = () => toCSV([['Janela', 'De', 'Até', 'Receita líquida', 'Mídia', 'Saldo global', 'ROAS pago', 'Pedidos aprovados', 'Observação'], ...WINDOWS.map(w => { const r = windowRange(ds().end, w.days); const t = totals(r); return [w.label, dateBR(r.from), dateBR(r.to), (t.T / 100).toFixed(2).replace('.', ','), (t.G / 100).toFixed(2).replace('.', ','), ((t.T - t.G) / 100).toFixed(2).replace('.', ','), xFmt(t.m.roas), t.pedidosAprovados, w.key === '30' ? 'gerencial; não somar' : '']; })]);
  return <><Banner tone={ds().kind === 'real' ? 'acc' : 'sim'}>Relatório da base {dataLabel()}. Janelas sobrepostas não são somadas; a de 30 dias é gerencial.</Banner>
    <div className="tw"><table><thead><tr><th>Janela</th><th className="n">Receita líquida</th><th className="n">Mídia</th><th className="n">Saldo global</th><th className="n">ROAS pago</th><th>Faixa</th><th className="n">Pedidos</th></tr></thead><tbody>{WINDOWS.map(w => { const r = windowRange(ds().end, w.days); const t = totals(r); return <tr key={w.key}><td>{w.label}<div className="small muted">{dateBR(r.from)} a {dateBR(r.to)}</div></td><td className="n"><Money c={t.T} /></td><td className="n"><Money c={t.G} /></td><td className="n"><Money c={t.T - t.G} signed /></td><td className="n"><X r={t.m.roas} /></td><td><BandBadge m={t.m} /></td><td className="n">{t.pedidosAprovados}</td></tr>; })}</tbody></table></div>
    <pre className="txt" style={{ marginTop: 12 }}>{txt}</pre>
    <div className="row"><Btn kind="pri" onClick={() => copy(txt, 'Texto do fechamento')}><Copy size={15} />Copiar texto para o grupo</Btn><Btn onClick={() => copy(csv(), 'CSV do fechamento')}><Download size={15} />Exportar números (CSV)</Btn></div></>;
}

function Goals() {
  const s = useStore(s => s);
  const { filters } = useApp();
  const g = s.goals;
  const pg = pageGoals(s.pages.map(p => ({ pageId: p.id, name: p.nome, followers: p.seguidores, target: g.seguidores })));
  const ativas = s.pages.filter(p => p.status === 'ativa').length;
  const fim = addDays(g.cicloInicio, 29);
  const videos = s.content.filter(c => c.date >= g.cicloInicio && c.date <= fim && ['aprovado', 'agendado', 'publicado'].includes(c.status) && c.canal !== 'Anúncio').length;
  const inf = informedSummary({ from: g.cicloInicio, to: fim, ironPeriodo: s.ironPeriodo });
  const real = filters.base !== 'informados';
  const ate = fim < todaySP() ? fim : todaySP();
  const tc = real ? totals({ from: g.cicloInicio, to: ate }) : null;
  const cob = real ? utmCoverage({ from: g.cicloInicio, to: ate }) : null;
  const [sc, setSc] = useState({ paginas: 5, vendas: 6, ticket: '22,31', org: 30, roas: 1.5, custos: '3000', dias: 30 });
  const proj = projectScenario({ paginas: sc.paginas, vendasDiaPorPagina: sc.vendas, ticketCents: parseBRL(sc.ticket) ?? 0, fatiaOrganica: sc.org / 100, roasPago: sc.roas, custosFixosCents: parseBRL(sc.custos) ?? 0, dias: sc.dias });
  const bar = (v: number, max: number) => <div className="bar" style={{ gridTemplateColumns: 'minmax(0,1fr) auto' }}><div className="track"><i style={{ width: `${Math.min(100, (100 * v) / Math.max(1, max))}%`, background: '#6a2dd8' }} /></div><span className="small num">{Math.round((100 * v) / Math.max(1, max))}%</span></div>;
  return <>
    <h2 className="sec" style={{ marginTop: 0 }}>Ciclo inicial de 30 dias · {dateBR(g.cicloInicio)} a {dateBR(fim)}</h2>
    <div className="grid g3">
      <div className="panel"><b>Páginas ativas</b><p className="num">{ativas} de {g.paginas}</p>{bar(ativas, g.paginas)}</div>
      <div className="panel"><b>Mil seguidores em cada página</b><p className="num">{pg.atingidas} de {pg.total} na meta</p><p className="small muted">{pg.rows.filter(r => r.status === 'sem-dado').length} sem dado. Avaliado página a página; sem compensação.</p></div>
      <div className="panel"><b>Vídeos prontos no ciclo</b><p className="num">{videos} de {g.videosCiclo}</p>{bar(videos, g.videosCiclo)}<p className="small muted">Aprovados ou agendados localmente; nenhum publicado por conector.</p></div>
      {tc ? <>
      <div className="panel"><b>Receita líquida (antes da mídia)</b><p className="num">{brlFmt(tc.T)} de {brlFmt(g.receitaCicloCents)}</p>{bar(tc.T, g.receitaCicloCents)}<p className="small muted">Kiwify, pedidos aprovados de {dateBR(g.cicloInicio)} até {dateBR(ate)} · {tc.pedidosAprovados} pedidos · gasto {brlFmt(tc.G)} · saldo {brlFmt(tc.T - tc.G)}</p></div>
      <div className="panel"><b>ROAS líquido pago mínimo {(g.roasMin / 100).toFixed(2).replace('.', ',')}x</b><p className="num">{tc.G ? `${(tc.R / tc.G).toFixed(2).replace('.', ',')}x pago · ${(tc.T / tc.G).toFixed(2).replace('.', ',')}x total` : 'sem gasto'}</p>{cob && cob.total > 0 && (cob.pct ?? 0) < MIN_COBERTURA ? <Badge tone="warn">Só {cob.pago} de {cob.total} vendas com UTM: ROAS pago não medível</Badge> : <Badge tone={tc.G && tc.R / tc.G >= g.roasMin / 100 ? 'pos' : 'warn'}>{tc.G && tc.R / tc.G >= g.roasMin / 100 ? 'Na meta' : 'Abaixo da meta'}</Badge>}</div>
      </> : <>
      <div className="panel"><b>Receita líquida (antes da mídia)</b><p className="num">{brlFmt(inf.T)} de {brlFmt(g.receitaCicloCents)}</p>{bar(inf.T, g.receitaCicloCents)}<p className="small muted">Dados informados dentro do ciclo. {inf.excluidos.map(e => `${e.nome}: ${e.motivo.toLowerCase()}`).join('; ')}</p></div>
      <div className="panel"><b>ROAS líquido pago mínimo</b><p className="num">{(g.roasMin / 100).toFixed(2).replace('.', ',')}x</p><Badge tone="warn">Não confirmado nos dados informados</Badge></div></>}
      <div className="panel"><b>Meta futura do Digital</b><p className="num">{brlFmt(g.metaFuturaCents)} / mês</p><p className="small muted">Ver cenário abaixo.</p></div>
    </div>
    <section className="panel" style={{ marginTop: 14 }}><header><h2>Cenário para R$ 100 mil mensais</h2><Badge tone="sim">Cenário — não é resultado realizado</Badge></header>
      <div className="fields">
        <Field label="Páginas ativas"><input type="number" min={0} value={sc.paginas} onChange={e => setSc({ ...sc, paginas: +e.target.value })} /></Field>
        <Field label="Vendas por dia por página"><input type="number" min={0} step={0.5} value={sc.vendas} onChange={e => setSc({ ...sc, vendas: +e.target.value })} /></Field>
        <Field label="Ticket líquido (R$)" hint="Padrão: referência histórica R$ 22,31; produtos com outras taxas podem diferir."><input value={sc.ticket} onChange={e => setSc({ ...sc, ticket: e.target.value })} /></Field>
        <Field label="Fatia orgânica (%)"><input type="number" min={0} max={100} value={sc.org} onChange={e => setSc({ ...sc, org: +e.target.value })} /></Field>
        <Field label="ROAS pago"><input type="number" min={0} step={0.05} value={sc.roas} onChange={e => setSc({ ...sc, roas: +e.target.value })} /></Field>
        <Field label="Custos fixos no mês (R$)"><input value={sc.custos} onChange={e => setSc({ ...sc, custos: e.target.value })} /></Field>
      </div>
      <dl className="dl" style={{ marginTop: 12 }}><dt>Pedidos no mês</dt><dd className="num">{intFmt(Math.round(proj.pedidos))}</dd><dt>Receita líquida</dt><dd><Money c={proj.receita} /> {proj.receita >= g.metaFuturaCents ? <Badge tone="pos">atinge R$ 100 mil</Badge> : <Badge tone="warn">faltam {brlFmt(g.metaFuturaCents - proj.receita)}</Badge>}</dd><dt>Paga / orgânica</dt><dd><Money c={proj.paga} /> / <Money c={proj.organica} /></dd><dt>Mídia necessária</dt><dd><Money c={proj.midia} /></dd><dt>Saldo após mídia</dt><dd><Money c={proj.saldo} signed /></dd><dt>Após custos fixos</dt><dd><Money c={proj.resultado} signed /></dd></dl>
    </section>
    {isData(filters.base) && null}
  </>;
}
