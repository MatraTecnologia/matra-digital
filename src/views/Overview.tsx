import React, { useMemo, useState } from 'react';
import { Search, Download, ArrowRight, CalendarX2 } from 'lucide-react';
import { ds, dsCampaign, dsProduct, dsPage, dsCampaignOfAd, isData, dataLabel } from '../data/dataset';
import { useApp, Filters } from '../ui/ctx';
import { Badge, Banner, BandBadge, Btn, Drawer, Empty, Money, MetaBadge, X, useSort, Delta, Skeleton } from '../ui/kit';
import { LineChart, CompareBars } from '../ui/charts';
import { informedSummary, INFORMED_HISTORY } from '../data/informed';
import { totals, productRows, dailySeries, comp, previousRange, simRecs, informedRecs, Rec, SimFilter, utmCoverage, MIN_COBERTURA, UTM_META } from '../lib/analytics';
import { brlFmt, dateBR, toCSV, xFmt, intFmt, rv, todaySP } from '../lib/format';
import { useStore } from '../store';
import { contentGaps } from '../lib/contentOps';
import { metrics } from '../lib/hermes';

export const simFilter = (f: Filters): SimFilter => ({ dsid: ds().id, from: f.from ?? ds().start, to: f.to ?? (ds().kind === 'real' ? todaySP() : ds().end), nicho: f.nicho || undefined, pageId: f.pageId || undefined, productId: f.productId || undefined, canal: f.canal });

export function useGapRecs(): Rec[] {
  const s = useStore(s => s);
  return contentGaps(s).filter(g => g.faltam > 0).map(g => ({
    id: `gap-${g.pageId}-${g.date}`, severidade: g.quando === 'hoje' ? 'alta' : 'media', impactoCents: 0,
    titulo: `${g.page}: faltam ${g.faltam} de ${s.goals.videosDia} vídeos para ${g.quando}`, evidencia: [`${g.previstos} previsto(s), ${g.prontos} aprovado(s) ou agendado(s)`],
    acao: 'Abrir calendário da página', aprovacao: false, tipo: 'Conteúdo', alvo: { view: 'conteudo', from: g.date, to: g.date, productId: g.pageId }, base: 'informados' as const,
  }));
}

export function RecQueue({ recs, limit = 7 }: { recs: Rec[]; limit?: number }) {
  const { go, filters } = useApp();
  const decisions = useStore(s => s.decisions);
  const open = (r: Rec) => {
    if (r.alvo.view === 'conteudo') return go('conteudo', { params: { tab: 'calendario', productId: r.alvo.productId, recId: r.id } });
    const f: Partial<Filters> = r.base === 'simulacao' ? { base: 'simulacao', preset: 'personalizado', from: r.alvo.from, to: r.alvo.to, productId: r.alvo.productId ?? '', nicho: '', pageId: '', canal: 'todos' } : { productId: r.alvo.productId ?? filters.productId };
    go(r.alvo.view as any, { params: { campaignId: r.alvo.campaignId, adId: r.alvo.adId, productId: r.alvo.productId, recId: r.id }, filters: f });
  };
  const sev = { critica: ['neg', 'Crítica'], alta: ['neg', 'Alta'], media: ['warn', 'Média'], info: ['acc', 'Info'] } as const;
  if (!recs.length) return <Empty title="Nenhuma ação pendente" text="O Hermes não encontrou alertas para os filtros atuais." />;
  return <div className="queue">{recs.slice(0, limit).map(r => {
    const d = decisions[r.id];
    return <button key={r.id} className="qitem" onClick={() => open(r)}>
      <Badge tone={sev[r.severidade][0]}>{sev[r.severidade][1]}</Badge>
      <span><b>{r.titulo}</b><span className="small muted">{r.evidencia[0]}</span>
        <span className="row small" style={{ marginTop: 4 }}>{r.aprovacao && !d && <Badge tone="acc">Depende de aprovação</Badge>}{d && <Badge tone={d.status === 'aprovada' ? 'pos' : 'neutral'}>{d.status}</Badge>}<span className="muted">{r.tipo}</span></span></span>
      <span className="imp">{r.impactoCents ? brlFmt(r.impactoCents) : ''}<br /><ArrowRight size={14} className="muted" /></span>
    </button>;
  })}</div>;
}

type KpiInfo = { titulo: string; formula: string; linhas: [string, string][]; nota?: string };

export default function Overview() {
  const { filters: f } = useApp();
  return f.base === 'informados' ? <InformedOverview /> : <SimOverview />;
}

function GapsPanel() {
  const s = useStore(s => s);
  const { go } = useApp();
  const gaps = contentGaps(s).filter(g => g.faltam > 0 || g.semAprovar > 0);
  return <section className="panel"><header><h2>Páginas sem conteúdo pronto para hoje ou amanhã</h2><Btn sm onClick={() => go('conteudo', { params: { tab: 'calendario' } })}>Calendário</Btn></header>
    {!gaps.length ? <p className="muted">Todas as páginas ativas têm a meta diária prevista.</p> :
      <div className="tw"><table><thead><tr><th>Página</th><th>Dia</th><th className="n">Faltam</th><th className="n">Sem aprovar</th></tr></thead><tbody>
        {gaps.map(g => <tr key={g.pageId + g.date} className="click" onClick={() => go('conteudo', { params: { tab: 'calendario', productId: g.pageId } })}><td>{g.page}</td><td>{g.quando} ({dateBR(g.date).slice(0, 5)})</td><td className={'n ' + (g.faltam ? 'neg' : '')}>{g.faltam ? <><CalendarX2 size={13} /> {g.faltam}</> : 0}</td><td className="n">{g.semAprovar}</td></tr>)}
      </tbody></table></div>}
  </section>;
}

function InformedOverview() {
  const { filters: f, go, copy } = useApp();
  const iron = useStore(s => s.ironPeriodo);
  const sum = informedSummary({ from: f.from, to: f.to, productId: f.productId || undefined, ironPeriodo: iron });
  const [kpi, setKpi] = useState<KpiInfo | null>(null);
  const gapRecs = useGapRecs();
  const recs = [...informedRecs(), ...gapRecs].sort((a, b) => ({ critica: 0, alta: 1, media: 2, info: 3 }[a.severidade] - { critica: 0, alta: 1, media: 2, info: 3 }[b.severidade]) || b.impactoCents - a.impactoCents);
  const src = sum.rows.map(r => [r.nome, `${brlFmt(r.liquidoCents)} líquidos · ${brlFmt(r.midiaCents)} de mídia · período ${r.periodo ? dateBR(r.periodo.from) + ' a ' + dateBR(r.periodo.to) : 'a confirmar'}`] as [string, string]);
  const ticketHist = INFORMED_HISTORY.liquidoCents / INFORMED_HISTORY.vendas;
  const csv = () => toCSV([['Produto', 'Período', 'Receita líquida', 'Mídia', 'Saldo após mídia', 'Relação global', 'ROAS pago'], ...sum.rows.map(r => [r.nome, r.periodo ? `${dateBR(r.periodo.from)}-${dateBR(r.periodo.to)}` : 'a confirmar', (r.liquidoCents / 100).toFixed(2).replace('.', ','), (r.midiaCents / 100).toFixed(2).replace('.', ','), (r.saldo / 100).toFixed(2).replace('.', ','), xFmt(r.relacao), 'não confirmado']), ['Consolidado (saldos informados, não reconciliado)', '', (sum.T / 100).toFixed(2).replace('.', ','), (sum.G / 100).toFixed(2).replace('.', ','), (sum.saldo / 100).toFixed(2).replace('.', ','), xFmt(sum.relacao), 'não confirmado']]);
  return <>
    <Banner tone="warn"><b>Dados informados pela equipe — apenas totais.</b> Sem pedidos por origem, os índices são <b>relações globais</b> (receita total ÷ mídia), não ROAS pago. Para ver filtros, séries diárias e compensação entre campanhas, troque a base para <b>Simulação</b> (fictícia e isolada).</Banner>
    {sum.excluidos.length > 0 && <Banner tone="acc">{sum.excluidos.map(e => <div key={e.nome}><b>{e.nome}</b> fora deste recorte: {e.motivo}.</div>)}</Banner>}
    <div className="kpis">
      <button className="kpi" onClick={() => setKpi({ titulo: 'Receita líquida total (T)', formula: 'T = soma da receita líquida informada de todas as origens', linhas: src })}><span>Receita líquida total</span><b><Money c={sum.T} /></b><em className="muted">{sum.rows.length} produto(s) informados</em></button>
      <button className="kpi" onClick={() => setKpi({ titulo: 'Gasto efetivo de mídia (G)', formula: 'G = soma do gasto de mídia informado', linhas: src })}><span>Gasto efetivo</span><b><Money c={sum.G} /></b><em className="muted">mídia informada</em></button>
      <button className="kpi" onClick={() => setKpi({ titulo: 'Saldo global após mídia', formula: 'Saldo global = T − G', linhas: [...sum.rows.map(r => [r.nome, `${brlFmt(r.liquidoCents)} − ${brlFmt(r.midiaCents)} = ${brlFmt(r.saldo)}`] as [string, string]), ['Soma', brlFmt(sum.saldo)]], nota: 'Representa a soma dos saldos informados, não um fechamento semanal reconciliado. Não é lucro líquido: faltam ferramentas, equipe e tributos.' })}><span>Saldo global após mídia</span><b><Money c={sum.saldo} signed /></b><em className="muted">não reconciliado</em></button>
      <button className="kpi" onClick={() => setKpi({ titulo: 'ROAS líquido pago', formula: 'ROAS líquido pago = R ÷ G (R = receita atribuída à mídia)', linhas: [['R', 'Não disponível: pedidos sem origem separada'], ['Relação global (T ÷ G)', xFmt(sum.relacao)], ...sum.rows.map(r => [r.nome, `relação global ${xFmt(r.relacao)}`] as [string, string])], nota: 'A relação global não é ROAS pago e não é classificada pela régua.' })}><span>ROAS líquido pago</span><b className="warn" style={{ fontSize: 17 }}>Não confirmado</b><em className="muted">relação global {xFmt(sum.relacao)}</em></button>
      <button className="kpi" onClick={() => setKpi({ titulo: 'Pedidos aprovados', formula: 'N = pedidos pagos únicos por ID', linhas: [['Run', 'não informado'], ['Iron', 'não informado'], ['Histórico de referência', `${INFORMED_HISTORY.vendas} vendas (não somado)`]] })}><span>Pedidos aprovados</span><b className="muted" style={{ fontSize: 17 }}>Não informado</b><em className="muted">sem lista de pedidos</em></button>
    </div>
    <div className="split" style={{ marginTop: 14 }}>
      <section className="panel"><header><h2>Receita líquida e gasto por produto</h2><span className="small muted">Sem registros diários: comparação por produto</span></header>
        {sum.rows.length ? <CompareBars rows={sum.rows.map(r => ({ label: r.nome, receita: r.liquidoCents, gasto: r.midiaCents, note: `saldo ${brlFmt(r.saldo)}` }))} /> : <Empty title="Nenhum total no recorte" text="Ajuste o período ou confirme as datas da Iron." />}
      </section>
      <section className="panel"><header><h2>Fila do Hermes</h2><Btn sm onClick={() => go('hermes')}>Ver todas</Btn></header><RecQueue recs={recs} /></section>
    </div>
    <h2 className="sec">Desempenho por produto</h2>
    <div className="tw"><table><thead><tr><th>Produto</th><th>Página</th><th className="n">Gasto</th><th className="n">Receita total</th><th className="n">CPA</th><th>ROAS</th><th className="n">Saldo</th><th>Meta</th><th>Qualidade dos dados</th><th>Próxima ação</th></tr></thead><tbody>
      {sum.rows.map(r => <tr key={r.id}><td><b>{r.nome}</b><div className="small muted">{r.periodo ? `${dateBR(r.periodo.from)} a ${dateBR(r.periodo.to)}` : 'Datas a confirmar'}</div></td><td>{r.id === 'run' ? 'Página Run5K' : 'Página Iron'}</td><td className="n"><Money c={r.midiaCents} /></td><td className="n"><Money c={r.liquidoCents} /></td><td className="n muted">sem pedidos</td><td><BandBadge m={metrics(r.midiaCents, 0, 0)} global /><div className="small muted">relação global {xFmt(r.relacao)}</div></td><td className="n"><Money c={r.saldo} signed /></td><td><Badge>Não avaliável</Badge></td><td><Badge tone="warn">Totais informados</Badge></td><td className="small">{r.id === 'iron' ? 'Confirmar datas e separar origem' : 'Separar origem dos pedidos'}</td></tr>)}
      <tr className="total"><td colSpan={2}>Consolidado (calculado dos valores originais)</td><td className="n"><Money c={sum.G} /></td><td className="n"><Money c={sum.T} /></td><td className="n">—</td><td>relação global {xFmt(sum.relacao)}</td><td className="n"><Money c={sum.saldo} signed /></td><td colSpan={3} className="small">Soma dos saldos informados — não é fechamento semanal reconciliado</td></tr>
    </tbody></table></div>
    <div className="row" style={{ marginTop: 8 }}><Btn sm onClick={() => copy(csv(), 'CSV da seleção')}><Download size={14} />Exportar CSV da seleção</Btn></div>
    <div className="grid g2" style={{ marginTop: 14 }}>
      <section className="panel"><h2>Onde estamos perdendo dinheiro</h2><p className="muted">Sem campanhas discriminadas nos dados informados, a compensação entre campanhas não pode ser calculada. Ambos os produtos têm saldo informado positivo após mídia ({brlFmt(11821)} e {brlFmt(9200)}), antes de ferramentas, equipe e tributos.</p></section>
      <section className="panel"><h2>Referência histórica de ticket</h2><p className="num" style={{ fontSize: 20, margin: 0 }}>{brlFmt(ticketHist)} <span className="small muted">por pedido</span></p><p className="small muted">{brlFmt(INFORMED_HISTORY.liquidoCents)} ÷ {INFORMED_HISTORY.vendas} vendas. {INFORMED_HISTORY.nota}</p></section>
    </div>
    <div style={{ marginTop: 14 }}><GapsPanel /></div>
    <KpiDrawer k={kpi} onClose={() => setKpi(null)} />
  </>;
}

function KpiDrawer({ k, onClose }: { k: KpiInfo | null; onClose: () => void }) {
  return <Drawer open={!!k} title={k?.titulo ?? ''} onClose={onClose}>{k && <>
    <p className="formula">{k.formula}</p><h4>Dados de origem</h4>
    <dl className="dl">{k.linhas.map(([a, b], i) => <React.Fragment key={i}><dt>{a}</dt><dd className="num">{b}</dd></React.Fragment>)}</dl>
    {k.nota && <Banner tone="warn">{k.nota}</Banner>}</>}
  </Drawer>;
}

function SimOverview() {
  const { filters: f, go, copy } = useApp();
  const sf = simFilter(f);
  const [q, setQ] = useState('');
  const [kpi, setKpi] = useState<KpiInfo | null>(null);
  const [sel, setSel] = useState<string | null>(null);
  const t = useMemo(() => totals(sf), [JSON.stringify(sf)]);
  const prev = useMemo(() => (f.comparar ? totals({ ...sf, ...previousRange(sf.from, sf.to) }) : null), [JSON.stringify(sf), f.comparar]);
  const rows = useMemo(() => productRows(sf), [JSON.stringify(sf)]);
  const series = useMemo(() => dailySeries(sf), [JSON.stringify(sf)]);
  const c = useMemo(() => comp(sf), [JSON.stringify(sf)]);
  const recs = useMemo(() => simRecs(), [ds().id]);
  const cob = useMemo(() => utmCoverage(sf), [JSON.stringify(sf)]);
  const semUtm = ds().kind === 'real' && cob.total > 0 && (cob.pct ?? 0) < MIN_COBERTURA;
  const gapRecs = useGapRecs();
  const allRecs = [...recs, ...gapRecs].sort((a, b) => ({ critica: 0, alta: 1, media: 2, info: 3 }[a.severidade] - { critica: 0, alta: 1, media: 2, info: 3 }[b.severidade]) || b.impactoCents - a.impactoCents);
  const filtered = rows.filter(r => ds().kind !== 'real' || r.G > 0 || r.T > 0).filter(r => !q || (r.nome + r.pagina).toLowerCase().includes(q.toLowerCase()));
  const { sorted, th } = useSort(filtered, { key: 'saldo', dir: -1 }, (r, k) => k === 'nome' ? r.nome : k === 'G' ? r.G : k === 'R' ? r.R : k === 'T' ? r.T : k === 'cpa' ? r.m.cpa ?? Infinity : k === 'roas' ? rv(r.m.roas) ?? -1 : r.m.saldoMidia);
  const cons = metrics(rows.reduce((a, r) => a + r.G, 0), rows.reduce((a, r) => a + r.R, 0), rows.reduce((a, r) => a + r.N, 0), rows.reduce((a, r) => a + r.T, 0));
  const periodo = `${dateBR(sf.from)} a ${dateBR(sf.to)}`;
  const csv = () => toCSV([['Produto', 'Página', 'Gasto', 'Receita atribuída', 'Pedidos pagos', 'CPA', 'ROAS', 'Saldo', 'Meta', 'Qualidade', 'Próxima ação'], ...sorted.map(r => [r.nome, r.pagina, (r.G / 100).toFixed(2).replace('.', ','), (r.R / 100).toFixed(2).replace('.', ','), r.N, r.m.cpa == null ? '' : (r.m.cpa / 100).toFixed(2).replace('.', ','), xFmt(r.m.roas), (r.m.saldoMidia / 100).toFixed(2).replace('.', ','), r.m.meta ? 'atingida' : 'abaixo', r.qualidade, r.acao])]);
  const selRow = rows.find(r => r.id === sel);
  const ctx = (view: any, tab?: string) => go(view, { params: { productId: sel!, tab }, filters: { productId: sel! } });
  return <>
    {ds().kind === 'real' ? <Banner tone="acc"><b>Dados reais</b> da Kiwify e do Gerenciador de Anúncios. Período: {periodo}. Só produtos e campanhas da Matra Digital (ajuste em Configurações › Escopo). ROAS pago usa as UTMs do checkout; venda sem UTM conta na receita total, não no ROAS.</Banner> : <Banner tone="sim"><b>Simulação:</b> base fictícia e isolada para demonstrar filtros, séries e compensação. Nunca é somada aos dados informados. Período: {periodo}. Atribuição: último clique pago, 7 dias.</Banner>}
    {ds().kind === 'real' && !ds().events.length && !ds().spend.length && <Empty title="Ainda não há dados reais" text="Configure a Kiwify e a Meta em Configurações → Integrações e clique em Sincronizar agora." action={<Btn kind="pri" onClick={() => go('configuracoes', { params: { tab: 'integracoes' } })}>Abrir integrações</Btn>} />}
    <div className="kpis">
      <button className="kpi" onClick={() => setKpi({ titulo: 'Receita líquida total (T)', formula: 'T = Σ líquido dos pedidos aprovados únicos (entrada + adicionais), menos estornos e reembolsos', linhas: [['Paga atribuída (R)', brlFmt(t.R)], ['Recompra posterior', brlFmt(t.recompra)], ['Orgânica', brlFmt(t.organico)], ['Origem desconhecida', brlFmt(t.desconhecida)], ['Pedidos aprovados', intFmt(t.pedidosAprovados)]] })}><span>Receita líquida total</span><b><Money c={t.T} /></b>{f.comparar ? <Delta cur={t.T} prev={prev?.T ?? null} /> : <em className="muted">{periodo}</em>}</button>
      <button className="kpi" onClick={() => setKpi({ titulo: 'Gasto efetivo (G)', formula: 'G = Σ gasto efetivo (inclui anúncios sem venda, pausados que gastaram e testes que falharam); não usa orçamento programado', linhas: [['Campanhas', brlFmt(t.G - t.semAlocacao)], ['Verba compartilhada sem alocação', brlFmt(t.semAlocacao)]] })}><span>Gasto efetivo</span><b><Money c={t.G} /></b>{f.comparar ? <Delta cur={t.G} prev={prev?.G ?? null} invert /> : <em className="muted">inclui {brlFmt(t.semAlocacao)} sem alocação</em>}</button>
      <button className="kpi" onClick={() => setKpi({ titulo: 'Saldo global após mídia', formula: 'Saldo global = T − G', linhas: [['T', brlFmt(t.T)], ['G', brlFmt(t.G)], ['Resultado', brlFmt(t.T - t.G)]], nota: 'Não é lucro líquido. Custos de ferramentas, equipe e tributos ficam em Vendas e financeiro.' })}><span>Saldo global após mídia</span><b><Money c={t.T - t.G} signed /></b>{f.comparar ? <Delta cur={t.T - t.G} prev={prev ? prev.T - prev.G : null} /> : <em className="muted">antes de outros custos</em>}</button>
      <button className="kpi" onClick={() => setKpi({ titulo: 'ROAS líquido pago', formula: 'ROAS = R ÷ G', linhas: [['R (atribuída à mídia, 1ª compra + adicionais)', brlFmt(t.R)], ['G', brlFmt(t.G)], ['Faixa', t.m.band], ['Falta para 1,50x', brlFmt(Math.round(t.m.faltaMeta))]] })}><span>ROAS líquido pago</span>{semUtm ? <><b className="warn" style={{ fontSize: 17 }}>Não medível</b><em className="muted">só {cob.pago} de {cob.total} vendas com UTM · total {t.G ? (t.T / t.G).toFixed(2).replace('.', ',') : '—'}x</em></> : <><b><X r={t.m.roas} /></b><em><MetaBadge m={t.m} /></em></>}</button>
      <button className="kpi" onClick={() => setKpi({ titulo: 'Pedidos aprovados', formula: 'Contagem única por ID; exclui Pix pendente, boleto gerado, duplicados, estornos e reembolsos', linhas: [['Aprovados no recorte', intFmt(t.pedidosAprovados)], ['Pagos atribuídos (N)', intFmt(t.N)], ['CPA pago', t.m.cpa == null ? 'sem valor' : brlFmt(t.m.cpa)]] })}><span>Pedidos aprovados</span><b className="num">{intFmt(t.pedidosAprovados)}</b>{f.comparar ? <Delta cur={t.pedidosAprovados} prev={prev?.pedidosAprovados ?? null} money={false} /> : <em className="muted">{intFmt(t.N)} pagos atribuídos</em>}</button>
    </div>
    <div className="split" style={{ marginTop: 14 }}>
      <section className="panel"><header><h2>Receita líquida e gasto por dia</h2><SimTagInline /></header>
        {series.length > 1 ? <LineChart data={series} series={[{ key: 'T', label: 'Receita líquida total', color: '#6a2dd8' }, { key: 'G', label: 'Gasto efetivo', color: '#8a8d9c' }]} /> : <CompareBars rows={rows.map(r => ({ label: r.nome, receita: r.T, gasto: r.G }))} />}
      </section>
      <section className="panel"><header><h2>Fila do Hermes</h2><Btn sm onClick={() => go('hermes')}>Ver todas</Btn></header><RecQueue recs={allRecs} /></section>
    </div>
    {semUtm ? <section className="banner warn" style={{ marginTop: 14 }}><div>
      <b>Sem UTM nos anúncios, não dá para saber qual campanha dá lucro.</b>
      <div className="small">Só {cob.pago} de {cob.total} vendas aprovadas chegaram com a origem do anúncio. No total do período: receita líquida {brlFmt(t.T)} − mídia {brlFmt(t.G)} = <b>{brlFmt(t.T - t.G)}</b> (relação {t.G ? (t.T / t.G).toFixed(2).replace('.', ',') : '—'}x, somando vendas pagas e orgânicas).</div>
      <div className="small" style={{ marginTop: 4 }}>Para medir ROAS por campanha: no Gerenciador, em cada anúncio, preencha <b>Parâmetros de URL</b> com <code>{UTM_META}</code></div>
      <Btn sm style={{ marginTop: 6 }} onClick={() => copy(UTM_META, 'Parâmetros de URL para os anúncios')}>Copiar parâmetros</Btn></div></section> : <section className={'banner ' + (c.perdas > 0 ? 'neg' : 'acc')} style={{ marginTop: 14 }}><div>
      <b>{c.mensagem}</b>
      <div className="small">Consolidado: gasto {brlFmt(c.G)}, receita paga {brlFmt(c.R)}, ROAS {xFmt(c.roas)}, saldo {brlFmt(c.saldo)}. {c.consumidoPct == null ? 'Percentual inaplicável.' : `Perdas consumiram ${c.consumidoPct.toFixed(1).replace('.', ',')}% do saldo positivo.`} {c.perdedores.map(p => `${p.label}: ${brlFmt(p.R - p.G)}`).join(' · ')}</div>
      <Btn sm style={{ marginTop: 6 }} onClick={() => go('trafego', { params: { tab: 'compensacao' } })}>Ver quem compensa quem</Btn></div></section>}
    <div className="row between" style={{ marginTop: 18 }}><h2 className="sec" style={{ margin: 0 }}>Desempenho por produto</h2>
      <div className="row"><label className="row" style={{ position: 'relative' }}><Search size={15} className="muted" style={{ position: 'absolute', left: 10 }} /><input aria-label="Buscar produto ou página" placeholder="Buscar produto ou página" value={q} onChange={e => setQ(e.target.value)} style={{ paddingLeft: 32, width: 240 }} /></label>
        <Btn sm onClick={() => copy(csv(), 'CSV da seleção')}><Download size={14} />Exportar CSV</Btn></div></div>
    <div className="tw" style={{ marginTop: 8 }}><table><thead><tr>{th('nome', 'Produto')}<th>Página</th>{th('G', 'Gasto', true)}{th('T', 'Receita total', true)}{th('R', 'Receita via anúncio (UTM)', true)}{th('cpa', 'CPA', true)}{th('roas', 'ROAS', true)}{th('saldo', 'Saldo', true)}<th>Meta</th><th>Qualidade</th><th>Próxima ação</th></tr></thead><tbody>
      {sorted.map(r => <tr key={r.id} className={'click ' + (sel === r.id ? 'sel' : '')} onClick={() => setSel(r.id)} tabIndex={0} onKeyDown={e => e.key === 'Enter' && setSel(r.id)}>
        <td><b>{r.nome}</b></td><td className="small">{r.pagina}</td><td className="n"><Money c={r.G} /></td><td className="n"><Money c={r.T} /></td><td className="n"><Money c={r.R} />{r.cobertura != null && ds().kind === 'real' && <div className="small muted">{Math.round(r.cobertura * 100)}% das vendas com UTM</div>}</td><td className="n">{r.m.cpa == null ? <span className="muted">sem valor</span> : <Money c={r.m.cpa} />}</td>
        {r.qualidade === 'Sem UTM' ? <><td><span className="num">{r.G ? (r.T / r.G).toFixed(2).replace('.', ',') : '—'}x</span> <Badge tone="warn" icon={false}>total, não pago</Badge></td><td className="n"><Money c={r.T - r.G} signed /></td><td><Badge icon={false}>não medível</Badge></td></> : <><td><X r={r.m.roas} /> <BandBadge m={r.m} /></td><td className="n"><Money c={r.m.saldoMidia} signed /></td><td><MetaBadge m={r.m} /></td></>}<td><Badge tone={r.qualidade === 'Confiável' ? 'pos' : 'warn'}>{r.qualidade}</Badge></td><td className="small">{r.acao}</td></tr>)}
      <tr className="total"><td colSpan={2}>Consolidado (dos valores originais)</td><td className="n"><Money c={cons.G} /></td><td className="n"><Money c={rows.reduce((a, r) => a + r.T, 0)} /></td><td className="n"><Money c={cons.R} /></td><td className="n">{cons.cpa == null ? '—' : <Money c={cons.cpa} />}</td><td><X r={cons.roas} /></td><td className="n"><Money c={cons.saldoMidia} signed /></td><td><MetaBadge m={cons} /></td><td colSpan={2} className="small muted">Exclui {brlFmt(t.semAlocacao)} de verba sem alocação (somada no indicador geral)</td></tr>
    </tbody></table></div>
    <div style={{ marginTop: 14 }}><GapsPanel /></div>
    <KpiDrawer k={kpi} onClose={() => setKpi(null)} />
    <Drawer open={!!selRow} title={selRow?.nome ?? ''} onClose={() => setSel(null)}>{selRow && <>
      <dl className="dl"><dt>Período</dt><dd>{periodo}</dd><dt>Gasto</dt><dd><Money c={selRow.G} /></dd><dt>Receita atribuída</dt><dd><Money c={selRow.R} /></dd><dt>Receita total do produto</dt><dd><Money c={selRow.T} /></dd><dt>Pedidos pagos</dt><dd>{selRow.N}</dd><dt>CPA / ticket</dt><dd>{selRow.m.cpa == null ? 'sem valor' : brlFmt(selRow.m.cpa)} / {selRow.m.ticket == null ? '—' : brlFmt(selRow.m.ticket)}</dd><dt>CPA de referência p/ meta</dt><dd>{selRow.m.cpaMeta == null ? '—' : brlFmt(selRow.m.cpaMeta)}</dd><dt>ROAS</dt><dd><X r={selRow.m.roas} /> <BandBadge m={selRow.m} /> <MetaBadge m={selRow.m} /></dd><dt>Margem após mídia</dt><dd>{selRow.m.margemPct == null ? 'não aplicável' : selRow.m.margemPct.toFixed(1).replace('.', ',') + '%'}</dd></dl>
      <h4>Abrir com este produto e período</h4>
      <div className="row"><Btn onClick={() => ctx('trafego')}>Campanhas</Btn><Btn onClick={() => ctx('trafego', 'criativos')}>Criativos</Btn><Btn onClick={() => ctx('vendas', 'pedidos')}>Pedidos</Btn><Btn onClick={() => go('conteudo', { params: { tab: 'calendario' } })}>Calendário</Btn></div>
      <p className="small muted" style={{ marginTop: 10 }}>Use “Voltar” no topo para retornar aos filtros anteriores.</p></>}
    </Drawer>
  </>;
}
const SimTagInline = () => <Badge tone={ds().kind === 'real' ? 'pos' : 'sim'}>{dataLabel()}</Badge>;
export { Skeleton };
