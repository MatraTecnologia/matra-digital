import React, { useMemo, useState } from 'react';
import { PauseCircle, Wallet, Sparkles, ChevronRight, ChevronDown, Download } from 'lucide-react';
import { ds, dsCampaign, dsProduct, dsPage, dsCampaignOfAd, isData, dataLabel } from '../data/dataset';
import { useApp } from '../ui/ctx';
import { Badge, Banner, BandBadge, Btn, Dialog, Drawer, Empty, Money, MetaBadge, Tabs, X, useOnce, useSort } from '../ui/kit';
import { campaignRows, adRows, comp, totals, ATTRIBUTION_RULE, utmCoverage, MIN_COBERTURA, UTM_META } from '../lib/analytics';
import { simFilter } from './Overview';
import { brlFmt, dateBR, parseBRL, toCSV, xFmt, addDays, rv } from '../lib/format';
import { metrics, windowRange } from '../lib/hermes';
import { useStore, update, variations } from '../store';
import { requestExternal } from '../services/connectors';
import { api, serverInfo } from '../server-client';
import { BAND_LABEL } from '../lib/hermes';
import type { LexKey } from '../lib/operation';

type T = 'campanhas' | 'criativos' | 'compensacao' | 'rascunhos';
export default function Traffic() {
  const { params, setParams, filters } = useApp();
  const tab = (params.tab as T) ?? (filters.base === 'informados' ? 'rascunhos' : 'campanhas');
  return <>
    <Tabs<T> value={tab} onChange={t => setParams({ ...params, tab: t })} tabs={[{ id: 'campanhas', label: 'Campanhas e conjuntos' }, { id: 'criativos', label: 'Anúncios e criativos' }, { id: 'compensacao', label: 'Quem compensa quem' }, { id: 'rascunhos', label: 'Rascunhos de campanha' }]} />
    {tab !== 'rascunhos' && filters.base === 'informados' ? <Banner tone="warn">Os dados informados não têm campanhas, conjuntos ou anúncios discriminados. Troque a base para <b>Dados reais</b> ou <b>Simulação</b> no filtro para ver a hierarquia, ou consulte os rascunhos de campanha.</Banner> : null}
    {tab === 'campanhas' && isData(filters.base) && <Campaigns />}
    {tab === 'criativos' && isData(filters.base) && <Creatives />}
    {tab === 'compensacao' && isData(filters.base) && <Compensation />}
    {tab === 'rascunhos' && <Drafts />}
    <CampaignDrawer />
  </>;
}

function Campaigns() {
  const { filters, params, setParams, copy } = useApp();
  const sf = simFilter(filters);
  const rows = useMemo(() => campaignRows(sf), [JSON.stringify(sf)]);
  const cob = useMemo(() => utmCoverage(sf), [JSON.stringify(sf)]);
  const semUtm = ds().kind === 'real' && cob.total > 0 && (cob.pct ?? 0) < MIN_COBERTURA;
  const [exp, setExp] = useState<string[]>(params.campaignId ? [params.campaignId] : []);
  const { sorted, th } = useSort(rows, { key: 'saldo', dir: 1 }, (r, k) => k === 'nome' ? r.nome : k === 'G' ? r.m.G : k === 'R' ? r.m.R : k === 'N' ? r.m.N : k === 'roas' ? rv(r.m.roas) ?? -1 : r.m.saldoMidia);
  const csv = () => toCSV([['Campanha', 'Produto', 'Gasto', 'Pedidos', 'Receita atribuída', 'CPA', 'ROAS', 'Saldo', 'Faixa', 'Meta', 'Decisão'], ...sorted.map(r => [r.nome, r.produto, (r.m.G / 100).toFixed(2).replace('.', ','), r.m.N, (r.m.R / 100).toFixed(2).replace('.', ','), r.m.cpa == null ? '' : (r.m.cpa / 100).toFixed(2).replace('.', ','), xFmt(r.m.roas), (r.m.saldoMidia / 100).toFixed(2).replace('.', ','), BAND_LABEL[r.m.band], r.m.meta ? 'atingida' : 'abaixo', r.decisao])]);
  return <>
    <div className="row between" style={{ marginBottom: 8 }}><span className="small muted"><Badge tone={ds().kind === 'real' ? 'pos' : 'sim'}>{dataLabel()}</Badge> {dateBR(sf.from)} a {dateBR(sf.to)} · {ATTRIBUTION_RULE}</span><Btn sm onClick={() => copy(csv(), 'CSV de campanhas')}><Download size={14} />Exportar CSV</Btn></div>
    {semUtm && <Banner tone="warn"><b>Receita por campanha incompleta:</b> só {cob.pago} de {cob.total} vendas do período chegaram com UTM do anúncio, então “Receita atribuída”, ROAS e saldo abaixo contam só essas. Gasto, cliques e visitas são completos. Não pause nada por estes números: primeiro coloque nos anúncios os Parâmetros de URL <code>{UTM_META}</code> <Btn sm onClick={() => copy(UTM_META, 'Parâmetros de URL para os anúncios')}>Copiar</Btn></Banner>}
    {!rows.length ? <Empty title="Sem campanhas neste recorte" /> :
      <div className="tw"><table><thead><tr>{th('nome', 'Campanha / conjunto / anúncio')}{th('G', 'Gasto', true)}{th('N', 'Pedidos', true)}{th('R', 'Receita atribuída', true)}<th className="n">CPA</th>{th('roas', 'ROAS', true)}{th('saldo', 'Saldo', true)}<th>Faixa</th><th>Meta</th><th>Decisão</th></tr></thead><tbody>
        {sorted.map(r => { const open = exp.includes(r.id); const c = dsCampaign(r.id)!; return <React.Fragment key={r.id}>
          <tr className={'click ' + (params.campaignId === r.id ? 'sel' : '')} onClick={() => setParams({ ...params, campaignId: r.id })}>
            <td><button className="btn ghost sm" aria-expanded={open} aria-label="Expandir" onClick={e => { e.stopPropagation(); setExp(x => open ? x.filter(i => i !== r.id) : [...x, r.id]); }}>{open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}</button><b>{r.nome}</b>{!r.maduro && <Badge tone="warn">janela parcial</Badge>}<div className="small muted">{r.produto} · início {dateBR(r.inicio)} · {r.diasVeiculacao} dia(s) de veiculação</div></td>
            <td className="n"><Money c={r.m.G} /></td><td className="n">{r.m.N}</td><td className="n"><Money c={r.m.R} /></td><td className="n">{r.m.cpa == null ? <span className="muted">sem valor</span> : <Money c={r.m.cpa} />}</td><td className="n"><X r={r.m.roas} /></td><td className="n"><Money c={r.m.saldoMidia} signed /></td><td>{semUtm ? <Badge icon={false}>sem UTM</Badge> : <BandBadge m={r.m} />}</td><td>{semUtm ? <Badge icon={false}>não medível</Badge> : <MetaBadge m={r.m} />}</td><td className="small">{semUtm ? 'Colocar UTMs e reavaliar' : r.decisao}</td></tr>
          {open && c.adsets.map(s => { const ads = adRows(r.id, sf).filter(a => a.adset.id === s.id); const sm = metrics(ads.reduce((a, x) => a + x.m.G, 0), ads.reduce((a, x) => a + x.m.R, 0), ads.reduce((a, x) => a + x.m.N, 0)); return <React.Fragment key={s.id}>
            <tr><td style={{ paddingLeft: 36 }}>Conjunto: {s.nome} <Badge>{s.aprendizado}</Badge><div className="small muted">Público: {s.publico}</div></td><td className="n"><Money c={sm.G} /></td><td className="n">{sm.N}</td><td className="n"><Money c={sm.R} /></td><td className="n">{sm.cpa == null ? '—' : <Money c={sm.cpa} />}</td><td className="n"><X r={sm.roas} /></td><td className="n"><Money c={sm.saldoMidia} signed /></td><td colSpan={3} className="small muted">Detalhe explica gargalos; não somar níveis</td></tr>
            {ads.map(a => <tr key={a.ad.id} className={params.adId === a.ad.id ? 'sel' : ''}><td style={{ paddingLeft: 60 }} className="small">Anúncio: {a.ad.nome}<div className="muted">{a.fun.clicks} cliques · {a.fun.visits} visitas · {a.fun.initiated} pagamentos iniciados</div></td><td className="n"><Money c={a.m.G} /></td><td className="n">{a.m.N}</td><td className="n"><Money c={a.m.R} /></td><td className="n">{a.m.cpa == null ? '—' : <Money c={a.m.cpa} />}</td><td className="n"><X r={a.m.roas} /></td><td className="n"><Money c={a.m.saldoMidia} signed /></td><td><BandBadge m={a.m} /></td><td colSpan={2} /></tr>)}
          </React.Fragment>; })}
        </React.Fragment>; })}
      </tbody></table></div>}
  </>;
}

function Creatives() {
  const { filters, params, setParams } = useApp();
  const sf = simFilter(filters);
  const cs = campaignRows(sf).map(r => r.id);
  const ads = cs.flatMap(id => adRows(id, sf).map(a => ({ ...a, campaignId: id })));
  const { sorted, th } = useSort(ads, { key: 'saldo', dir: -1 }, (a, k) => k === 'saldo' ? a.m.saldoMidia : k === 'roas' ? rv(a.m.roas) ?? -1 : a.ad.nome);
  return <div className="tw"><table><thead><tr>{th('nome', 'Criativo')}<th>Gancho</th><th>Campanha</th><th className="n">Gasto</th><th className="n">Pedidos</th>{th('roas', 'ROAS', true)}{th('saldo', 'Saldo', true)}<th>Funil</th><th></th></tr></thead><tbody>
    {sorted.map(a => { const fun = a.fun; const diag = fun.clicks > 30 && fun.visits / fun.clicks < 0.5 ? 'Cliques sem visitas: link ou carregamento (hipótese)' : fun.visits > 50 && fun.initiated / fun.visits < 0.05 ? 'Visitas sem pagamento: oferta ou checkout (hipótese)' : fun.initiated > 10 && a.m.N / fun.initiated < 0.3 ? 'Pagamentos iniciados e poucos aprovados: etapa de pagamento (hipótese)' : '—'; return <tr key={a.ad.id} className={params.adId === a.ad.id ? 'sel' : ''}>
      <td><b>{a.ad.creativeNome}</b></td><td className="small">“{a.ad.hook}”</td><td className="small">{(dsCampaign(a.campaignId)?.nome ?? a.campaignId)}</td><td className="n"><Money c={a.m.G} /></td><td className="n">{a.m.N}</td><td className="n"><X r={a.m.roas} /> <BandBadge m={a.m} /></td><td className="n"><Money c={a.m.saldoMidia} signed /></td><td className="small">{diag}</td>
      <td><Btn sm onClick={() => setParams({ ...params, campaignId: a.campaignId, adId: a.ad.id })}>Abrir</Btn></td></tr>; })}
  </tbody></table></div>;
}

function Compensation() {
  const { filters } = useApp();
  const sf = simFilter(filters);
  const c = comp(sf);
  const t = totals(sf);
  return <div className="stack-sm">
    <Banner tone={c.perdas ? 'neg' : 'acc'}><b>{c.mensagem}</b></Banner>
    <div className="grid g3">
      <div className="panel"><h2>Saldos positivos</h2><p className="num pos" style={{ fontSize: 22 }}>{brlFmt(c.positivos)}</p>{c.ganhadores.map(g => <div key={g.id} className="row between small"><span>{g.label}</span><span className="num pos">+{brlFmt(g.R - g.G)}</span></div>)}</div>
      <div className="panel"><h2>Perdas</h2><p className="num neg" style={{ fontSize: 22 }}>−{brlFmt(c.perdas)}</p>{c.perdedores.map(g => <div key={g.id} className="row between small"><span>{g.label}</span><span className="num neg">−{brlFmt(g.G - g.R)}</span></div>)}{c.semAlocacao > 0 && <div className="row between small"><span>Verba compartilhada sem alocação</span><span className="num neg">−{brlFmt(c.semAlocacao)}</span></div>}</div>
      <div className="panel"><h2>Compensação</h2><p className="num" style={{ fontSize: 22 }}>{c.consumidoPct == null ? 'inaplicável' : c.consumidoPct.toFixed(1).replace('.', ',') + '%'}</p><p className="small muted">do saldo positivo consumido pelas perdas</p>
        <div className="bar" style={{ gridTemplateColumns: 'minmax(0,1fr)' }}><div className="track"><i style={{ width: `${Math.min(100, c.consumidoPct ?? 0)}%`, background: 'var(--neg)' }} /><i style={{ width: `${Math.max(0, 100 - (c.consumidoPct ?? 0))}%`, background: 'var(--pos)' }} /></div></div></div>
    </div>
    <div className="panel"><h2>Consolidado</h2><dl className="dl"><dt>ROAS consolidado</dt><dd><X r={c.roas} /> = Σ receitas pagas ({brlFmt(c.R)}) ÷ Σ gastos ({brlFmt(c.G)}). Nunca média simples dos ROAS.</dd><dt>Saldo final da mídia</dt><dd><Money c={c.saldo} signed /></dd><dt>Receita orgânica</dt><dd><Money c={t.organico} /></dd><dt>Receita sem origem</dt><dd><Money c={t.desconhecida} /> (não rateada)</dd><dt>Saldo global</dt><dd><Money c={t.T - t.G} signed /></dd></dl></div>
  </div>;
}

function Drafts() {
  const ops = useStore(s => s.ops);
  const pages = useStore(s => s.pages);
  const { go } = useApp();
  const all = ops.flatMap(o => o.campaigns.map(c => ({ o, c })));
  if (!all.length) return <Empty title="Nenhum rascunho de campanha" action={<Btn kind="pri" onClick={() => go('nova-operacao')}>Criar operação</Btn>} />;
  return <div className="tw"><table><thead><tr><th>Campanha</th><th>Operação</th><th>Página</th><th>Público</th><th className="n">Orçamento/dia</th><th>Limite de perda</th><th>Status</th></tr></thead><tbody>
    {all.map(({ o, c }) => <tr key={c.id} className="click" onClick={() => go('nova-operacao', { params: { opId: o.id } })}><td><b>{c.nome}</b><div className="small muted">{c.evento} · {c.atribuicao}{c.pixelCompartilhado ? ' · pixel do nicho' : ''}</div></td><td className="small">{o.nome}</td><td className="small">{pages.find(p => p.id === c.pageId)?.nome}</td><td className="small">{c.publico}</td><td className="n">{c.orcamentoDiaCents == null ? <Badge tone="warn">pendente</Badge> : brlFmt(c.orcamentoDiaCents)}</td><td>{c.limitePerdaCents == null ? <Badge tone="warn">limite de perda pendente</Badge> : brlFmt(c.limitePerdaCents)}</td><td><Badge>Rascunho — não enviada</Badge></td></tr>)}
  </tbody></table></div>;
}

function CampaignDrawer() {
  const { params, setParams, filters, toast, go } = useApp();
  const c = params.campaignId ? dsCampaign(params.campaignId) : null;
  const [dlg, setDlg] = useState<null | { tipo: 'pausar' | 'verba'; adId?: string }>(null);
  const [motivo, setMotivo] = useState('');
  const [valor, setValor] = useState('');
  const [hip, setHip] = useState('');
  const [varAd, setVarAd] = useState<string | null>(null);
  const once = useOnce();
  if (!c || !isData(filters.base)) return null;
  const sf = simFilter(filters);
  const r = campaignRows({ ...sf, productId: undefined, pageId: undefined, nicho: undefined }).find(x => x.id === c.id);
  const W = (days: number, end = ds().end) => { const w = windowRange(end, days); return { label: '', ...w, r: campaignRows(w).find(x => x.id === c.id) }; };
  const wins = [{ ...W(1), label: 'Ontem' }, { ...W(3), label: '3 dias' }, { ...W(7), label: '7 dias' }, { ...W(7, addDays(ds().end, -7)), label: 'Semana anterior' }];
  const ads = adRows(c.id, sf);
  const doExternal = (tipo: 'pausar' | 'verba') => once.run(async () => {
    if (filters.base === 'reais' && serverInfo().mode === 'server') {
      const ad = dlg?.adId ? ads.find(a => a.ad.id === dlg.adId)?.ad : null;
      try { const r = await api('actions', { method: 'POST', body: JSON.stringify({ kind: tipo, target_id: ad?.id ?? c.id, target_name: ad?.nome ?? c.nome, daily_budget_cents: tipo === 'verba' ? parseBRL(valor) : undefined, reason: motivo }) });
        toast(r.duplicado ? 'Já existe uma proposta igual pendente; nada foi duplicado.' : 'Proposta registrada. Aguarda aprovação de Administração em Hermes → Pendências.', 'warn'); }
      catch (e: any) { toast(e.message, 'warn'); }
      setDlg(null); setMotivo(''); setValor(''); return;
    }
    let msg = '';
    const alvo = tipo === 'pausar' ? (dlg?.adId ? ads.find(a => a.ad.id === dlg.adId)?.ad.nome ?? c.nome : c.nome) : c.nome;
    update(d => { msg = requestExternal(d, { key: `${tipo}:${dlg?.adId ?? c.id}:${tipo === 'verba' ? parseBRL(valor) : ''}`, conector: 'midia', acao: tipo === 'pausar' ? 'Pausar anúncio' : 'Alterar verba diária', alvo, motivo: motivo || 'Sem motivo informado', anterior: tipo === 'pausar' ? 'Ativo (simulação)' : brlFmt(c.diaCents) + '/dia', proposto: tipo === 'pausar' ? 'Pausado' : brlFmt(parseBRL(valor) ?? 0) + '/dia' }).mensagem; });
    toast(msg, 'warn'); setDlg(null); setMotivo(''); setValor('');
  });
  const doVariations = () => once.run(() => {
    const a = ads.find(x => x.ad.id === varAd)!;
    let res: any;
    const map: Record<string, [string, LexKey]> = { 'sp-run5k': ['pg-run', 'corrida'], 'sp-iron': ['pg-iron', 'musculacao'], 'sp-futsal': ['pg-futsal', 'futsal'], 'sp-fe': ['pg-fe1', 'fe'] };
    const [pg, lx] = map[c.productId] ?? ['pg-run', 'generico'];
    update(d => { res = variations(d, { creativeId: a.ad.creativeId, nome: a.ad.nome, hook: a.ad.hook, productId: c.productId, pageId: pg, lex: lx, produtoNome: (dsProduct(c.productId)?.nome ?? c.productId).replace(' (Sim.)', '') }, hip || 'Variar o gancho mantendo a promessa'); });
    toast('3 variações enviadas ao estúdio (em revisão). Original preservado.');
    setVarAd(null); setHip('');
    go('conteudo', { params: { tab: 'fila', contentId: res.created[0] } });
  });
  return <Drawer open title={c.nome} onClose={() => setParams({ ...params, campaignId: undefined, adId: undefined })} extra={<Badge tone={filters.base === 'reais' ? 'pos' : 'sim'}>{dataLabel()}</Badge>}>
    {r && <><dl className="dl"><dt>Período</dt><dd>{dateBR(sf.from)} a {dateBR(sf.to)}{!r.maduro && ' · janela parcial'}</dd><dt>Produto / página</dt><dd>{(dsProduct(c.productId)?.nome ?? c.productId)} · {(dsPage(c.pageId)?.nome ?? "—")}</dd><dt>Gasto efetivo</dt><dd><Money c={r.m.G} /></dd><dt>Pedidos pagos</dt><dd>{r.m.N}</dd><dt>Receita atribuída</dt><dd><Money c={r.m.R} /></dd><dt>ROAS</dt><dd><X r={r.m.roas} /> <BandBadge m={r.m} /> <MetaBadge m={r.m} /></dd><dt>Falta para meta</dt><dd><Money c={Math.round(r.m.faltaMeta)} /></dd><dt>Limite de perda</dt><dd>{c.limitePerdaCents == null ? <Badge tone="warn">limite de perda pendente</Badge> : <>{brlFmt(c.limitePerdaCents)} · saldo desde o início <Money c={r.saldoVida} signed /></>}</dd><dt>Decisão</dt><dd>{r.decisao}</dd><dt>Alterações</dt><dd>{c.mudancas.length ? c.mudancas.map(m => `${dateBR(m.date)}: ${m.texto}`).join('; ') : 'Nenhuma registrada'}</dd></dl>
      <h4>Comparação de janelas (não somadas)</h4>
      <div className="tw"><table><thead><tr><th>Janela</th><th className="n">Gasto</th><th className="n">Pedidos</th><th className="n">ROAS</th><th className="n">Saldo</th></tr></thead><tbody>{wins.map(w => <tr key={w.label}><td>{w.label}<div className="small muted">{dateBR(w.from).slice(0, 5)}–{dateBR(w.to).slice(0, 5)}</div></td><td className="n">{w.r ? <Money c={w.r.m.G} /> : '—'}</td><td className="n">{w.r?.m.N ?? '—'}</td><td className="n">{w.r ? <X r={w.r.m.roas} /> : '—'}</td><td className="n">{w.r ? <Money c={w.r.m.saldoMidia} signed /> : '—'}</td></tr>)}</tbody></table></div></>}
    <h4>Anúncios</h4>
    {ads.map(a => <div key={a.ad.id} className={'card ' + (params.adId === a.ad.id ? 'on' : '')} style={{ marginBottom: 8 }}>
      <div className="row between"><b>{a.ad.nome}</b><span><X r={a.m.roas} /> <BandBadge m={a.m} /></span></div>
      <div className="small muted">“{a.ad.hook}” · {a.fun.clicks} cliques → {a.fun.visits} visitas → {a.fun.initiated} pagamentos iniciados → {a.m.N} pedidos</div>
      <div className="row" style={{ marginTop: 6 }}><Btn sm onClick={() => setDlg({ tipo: 'pausar', adId: a.ad.id })}><PauseCircle size={14} />Pausar anúncio</Btn><Btn sm kind="pri" onClick={() => setVarAd(a.ad.id)}><Sparkles size={14} />Gerar 3 variações</Btn></div>
    </div>)}
    <div className="row" style={{ marginTop: 8 }}><Btn onClick={() => setDlg({ tipo: 'verba' })}><Wallet size={15} />Alterar verba</Btn><Btn onClick={() => go('vendas', { params: { tab: 'pedidos', campaignId: c.id }, filters: { productId: c.productId } })}>Ver pedidos desta campanha</Btn></div>
    <p className="small muted">Atribuição indica crédito pela venda, não prova causa. Verifique sobreposição com outras campanhas do mesmo produto antes de cortar.</p>
    <Dialog open={!!dlg} title={dlg?.tipo === 'pausar' ? 'Pausar anúncio' : 'Alterar verba diária'} onClose={() => setDlg(null)} actions={<><Btn onClick={() => setDlg(null)}>Cancelar</Btn><Btn kind="pri" disabled={once.busy || (dlg?.tipo === 'verba' && parseBRL(valor) == null)} onClick={() => doExternal(dlg!.tipo)}>Registrar proposta</Btn></>}>
      {filters.base === 'reais' ? <Banner tone="warn">Vira uma <b>proposta</b> que só Administração aprova. A execução na conta só acontece se META_WRITE_ENABLED=true. Reenvio idêntico é bloqueado.</Banner> : <Banner tone="warn">Demonstração: conector de mídia indisponível. A ação será registrada no histórico com autor, motivo, valor anterior e proposto, <b>sem efeito real</b>. Reenvio idêntico é bloqueado.</Banner>}
      {dlg?.tipo === 'verba' && <label className="f"><span>Nova verba diária (atual {brlFmt(c.diaCents)})</span><input inputMode="decimal" value={valor} onChange={e => setValor(e.target.value)} placeholder="ex.: 120,00" /></label>}
      <label className="f" style={{ marginTop: 8 }}><span>Motivo</span><textarea value={motivo} onChange={e => setMotivo(e.target.value)} /></label>
    </Dialog>
    <Dialog open={!!varAd} title="Gerar 3 variações no estúdio" onClose={() => setVarAd(null)} actions={<><Btn onClick={() => setVarAd(null)}>Cancelar</Btn><Btn kind="pri" disabled={once.busy} onClick={doVariations}><Sparkles size={14} />Gerar 3 variações</Btn></>}>
      <p>O criativo original é preservado. Cada variação registra a hipótese testada e os resultados futuros ficam vinculados à versão correta.</p>
      <label className="f"><span>Hipótese testada</span><input value={hip} onChange={e => setHip(e.target.value)} placeholder="ex.: gancho com 'andar também conta' aumenta retenção" /></label>
    </Dialog>
  </Drawer>;
}
