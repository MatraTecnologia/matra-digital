// Ao vivo: visitantes do Google Analytics 4 em tempo real, pedidos de hoje da Kiwify e gasto de mídia da Meta, no estilo do Live View.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RefreshCw, ExternalLink, Smartphone, Monitor, Tablet } from 'lucide-react';
import Globe, { GlobePoint } from '../ui/Globe';
import { Badge, Banner, Btn, Money } from '../ui/kit';
import { useApp } from '../ui/ctx';
import { useServer, api } from '../server-client';
import { simulateLive, conversion, LiveSnapshot, LiveOrder } from '../lib/live';
import { brlFmt, intFmt, pctFmt } from '../lib/format';
import { TweenInt, TweenMoney } from '../ui/useTween';

const hm = (iso: string | null) => (iso ? new Date(iso).toLocaleTimeString('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit' }) : '—');
const hms = (iso: string | null) => (iso ? new Date(iso).toLocaleTimeString('pt-BR', { timeZone: 'America/Sao_Paulo' }) : '—');
const ago = (iso: string | null, now: number) => { if (!iso) return 'nunca'; const m = Math.round((now - new Date(iso).getTime()) / 60000); return m < 1 ? 'agora' : m < 60 ? `há ${m} min` : `há ${Math.floor(m / 60)} h ${m % 60} min`; };
const CANAL: Record<string, [string, 'acc' | 'pos' | 'neutral']> = { pago: ['Pago', 'acc'], organico: ['Orgânico', 'pos'], desconhecida: ['Origem desconhecida', 'neutral'] };
const STATUS: Record<string, [string, 'pos' | 'warn' | 'neg' | 'neutral']> = { aprovado: ['Aprovado', 'pos'], pix_pendente: ['Pix pendente', 'warn'], boleto_gerado: ['Boleto gerado', 'warn'], reembolsado: ['Reembolsado', 'neg'], estornado: ['Estornado', 'neg'], cancelado: ['Cancelado', 'neutral'] };
const DEVICE: Record<string, [string, React.ElementType]> = { mobile: ['Celular', Smartphone], desktop: ['Computador', Monitor], tablet: ['Tablet', Tablet] };
const local = (o: LiveOrder) => [o.cidade, o.uf].filter(Boolean).join('/') || 'Local não informado';

export default function Live() {
  const server = useServer();
  const { go, toast } = useApp();
  const real = server.mode === 'server';
  const [sim, setSim] = useState(!real);
  const [snap, setSnap] = useState<LiveSnapshot | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [now, setNow] = useState(Date.now());
  const seen = useRef(new Set<string>());
  const [fresh, setFresh] = useState(new Set<string>());

  const [conexao, setConexao] = useState<'conectando' | 'ao vivo' | 'reconectando' | 'consulta'>('conectando');
  const [lastBeat, setLastBeat] = useState(Date.now());
  const apply = useCallback((s: LiveSnapshot) => {
    const ids = s.kiwify.recentes.map(o => o.id);
    const novos = seen.current.size ? s.kiwify.recentes.filter(o => !seen.current.has(o.id)) : [];
    seen.current = new Set(ids); setFresh(new Set(novos.map(o => o.id)));
    for (const o of novos.filter(o => o.status === 'aprovado' && !o.bump).slice(0, 3)) toast(`Nova venda: ${o.produto} · ${brlFmt(o.liquido)}`);
    setSnap(s); setErro(null); setLastBeat(Date.now());
  }, [toast]);
  const load = useCallback(async () => {
    setLoading(true);
    try { apply(sim ? simulateLive() : await api<LiveSnapshot>('live')); }
    catch (e: any) { setErro(e.message); } finally { setLoading(false); }
  }, [sim, apply]);

  useEffect(() => { seen.current = new Set(); setSnap(null); void load(); }, [load]);
  // Relógio de 1 s para "há X s" e para a simulação.
  useEffect(() => { const c = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(c); }, []);
  // Simulação: recalcula a cada segundo. Dados reais: fluxo contínuo do servidor (SSE), com consulta a cada 5 s se o fluxo cair.
  useEffect(() => {
    if (sim) { setConexao('ao vivo'); const t = setInterval(() => apply(simulateLive()), 1000); return () => clearInterval(t); }
    if (typeof EventSource === 'undefined') { setConexao('consulta'); const t = setInterval(() => void load(), 5000); return () => clearInterval(t); }
    let es: EventSource | null = null, falhas = 0, poll: ReturnType<typeof setInterval> | null = null, stop = false;
    const open = () => {
      es = new EventSource('/api/live/stream', { withCredentials: true });
      es.addEventListener('snapshot', ev => { falhas = 0; setConexao('ao vivo'); try { apply(JSON.parse((ev as MessageEvent).data)); } catch { /* ignora quadro inválido */ } });
      es.addEventListener('tick', () => { falhas = 0; setConexao('ao vivo'); setLastBeat(Date.now()); });
      es.onerror = () => {
        falhas++; setConexao('reconectando');
        if (falhas >= 5 && !poll) { es?.close(); setConexao('consulta'); poll = setInterval(() => void load(), 5000); setTimeout(() => { if (stop) return; if (poll) { clearInterval(poll); poll = null; } falhas = 0; open(); }, 60_000); }
      };
    };
    open();
    return () => { stop = true; es?.close(); if (poll) clearInterval(poll); };
  }, [sim, apply, load]);

  const syncMeta = async () => { try { await api('sync', { method: 'POST', body: JSON.stringify({ dias: 1 }) }); toast('Mídia de hoje atualizada'); void load(); } catch (e: any) { toast(e.message, 'warn'); } };

  const ga = snap?.ga.configurado ? snap.ga : null;
  const points = useMemo<GlobePoint[]>(() => {
    if (!snap) return [];
    const v: GlobePoint[] = (ga?.points ?? []).map(p => ({ id: 'v' + p.countryCode + p.city, lat: p.lat, lon: p.lon, kind: 'visita', weight: p.users, label: `${p.city ? p.city + ', ' : ''}${p.country}${p.precision === 'pais' ? ' (cidade não identificada)' : ''}\n${p.users} ${p.users === 1 ? 'visitante' : 'visitantes'} nos últimos 30 min` }));
    const o: GlobePoint[] = snap.kiwify.recentes.filter(x => x.lat != null && !x.bump && x.status === 'aprovado').map(x => ({ id: 'o' + x.id, lat: x.lat!, lon: x.lon!, kind: 'pedido', weight: 1, fresh: fresh.has(x.id) || (x.em ? now - new Date(x.em).getTime() < 15 * 60_000 : false), label: `Pedido aprovado · ${brlFmt(x.liquido)}\n${x.produto}\n${local(x)} · ${hm(x.em)}` }));
    return [...v, ...o];
  }, [snap, ga, fresh, now]);

  if (!snap) return erro ? <Banner tone="neg"><b>Não foi possível carregar o painel ao vivo.</b> {erro} <Btn sm onClick={() => void load()}>Tentar de novo</Btn></Banner> : <div className="panel muted">Carregando o painel ao vivo…</div>;

  const k = snap.kiwify;
  const saldo = k.liquido - snap.meta.gastoHoje;
  const conv = conversion(snap);
  const maxMin = Math.max(1, ...(ga?.byMinute ?? [0]));
  const ev = ga?.events ?? {};
  const funnel = [['Viram uma página', ev.page_view], ['Iniciaram o checkout', ev.begin_checkout], ['Compraram', ev.purchase]] as [string, number | undefined][];
  const fMax = Math.max(1, ...funnel.map(f => f[1] ?? 0));
  const maxHour = Math.max(1, ...k.porHora.map(h => h.liquido));
  const curH = Number(new Date(now).toLocaleString('en-US', { timeZone: 'America/Sao_Paulo', hour: '2-digit', hourCycle: 'h23' }));

  return <>
    {snap.simulado && <Banner tone="sim"><b>Simulação.</b> {real ? 'Exemplo fictício para conhecer a tela; nada aqui vem da Kiwify, da Meta ou do Google Analytics.' : 'Modo demonstração: visitantes, pedidos e mídia são fictícios. Publicado na Vercel, esta tela lê o Google Analytics 4, a Kiwify e a Meta de verdade.'}{real && <> <Btn sm onClick={() => setSim(false)}>Voltar aos dados reais</Btn></>}</Banner>}
    {!snap.simulado && !ga && <Banner tone="warn"><b>Google Analytics 4 não conectado.</b> Pedidos e mídia já são reais; faltam os visitantes. Configure a conta de serviço em <button className="btn ghost sm" style={{ padding: 0, textDecoration: 'underline' }} onClick={() => go('configuracoes', { params: { tab: 'integracoes' } })}>Configurações › Integrações</button>. <Btn sm onClick={() => setSim(true)}>Ver exemplo simulado</Btn></Banner>}
    {snap.gaErro && <Banner tone="neg"><b>Google Analytics respondeu com erro.</b> {snap.gaErro}</Banner>}
    {ga && ga.errors.length > 0 && <Banner tone="warn">{ga.errors.map((e, i) => <div key={i}>{e}</div>)}</Banner>}
    {erro && <Banner tone="warn">Última atualização falhou: {erro}. Mostrando os dados de {hms(snap.agora)}.</Banner>}

    <div className="row between" style={{ flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
      <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
        <span className="row" style={{ fontWeight: 600 }}><span className="live-dot" aria-hidden />Ao vivo</span>
        <span className="small muted">{conexao === 'ao vivo' ? `Conectado · último sinal há ${Math.max(0, Math.round((now - lastBeat) / 1000))} s` : conexao === 'reconectando' ? 'Reconectando…' : conexao === 'consulta' ? 'Atualizando a cada 5 s' : 'Conectando…'} · dados de {hms(snap.agora)} · horário de Brasília</span>
      </div>
      <div className="row" style={{ gap: 6, flexWrap: 'wrap' }}>
        <Badge tone={ga ? 'pos' : 'neutral'}>GA4 {ga ? (snap.simulado ? 'simulado' : `${ga.properties.length} propriedade(s)`) : 'não conectado'}</Badge>
        <Badge tone="neutral" icon={false}>Kiwify: {snap.simulado ? 'simulada' : `sinc. ${ago(k.ultimaSync, now)}`}</Badge>
        <Badge tone="neutral" icon={false}>Meta: {snap.simulado ? 'simulada' : `sinc. ${ago(snap.meta.ultimaSync, now)}`}</Badge>
        <Btn sm onClick={() => void load()} disabled={loading} aria-label="Atualizar agora"><RefreshCw size={14} className={loading ? 'spin' : ''} />Atualizar</Btn>
      </div>
    </div>

    <div className="kpis k7">
      <div className="kpi" tabIndex={0}><span>Visitantes agora</span><b>{ga ? <TweenInt v={ga.activeUsers} /> : '—'}</b><em className="muted">{ga ? 'últimos 30 min (GA4)' : 'GA4 não conectado'}</em></div>
      <div className="kpi" tabIndex={0}><span>Sessões hoje</span><b>{ga?.today ? <TweenInt v={ga.today.sessions} /> : '—'}</b><em className="muted">{ga?.today ? `${intFmt(ga.today.users)} usuários` : 'GA4'}</em></div>
      <div className="kpi" tabIndex={0}><span>Receita líquida hoje</span><b><TweenMoney c={k.liquido} /></b><em className="muted">Kiwify, aprovados</em></div>
      <div className="kpi" tabIndex={0}><span>Pedidos aprovados</span><b><TweenInt v={k.aprovados} /></b><em className="muted">+{k.bumps} order bump · {k.pendentes} pendente(s)</em></div>
      <div className="kpi" tabIndex={0}><span>Gasto de mídia hoje</span><b><TweenMoney c={snap.meta.gastoHoje} /></b><em className="muted">{snap.simulado ? 'Meta (simulado)' : `até a sinc. ${hm(snap.meta.ultimaSync)}`}</em></div>
      <div className="kpi" tabIndex={0}><span>Saldo após mídia</span><b><TweenMoney c={saldo} signed /></b><em className="muted">receita líquida − mídia</em></div>
      <div className="kpi" tabIndex={0}><span>Conversão do dia</span><b>{conv == null ? '—' : pctFmt(conv * 100, 2)}</b><em className="muted">pedidos ÷ sessões</em></div>
    </div>

    <div className="live-grid" style={{ marginTop: 14 }}>
      <section className="panel" aria-labelledby="h-mapa">
        <header><h2 id="h-mapa">Onde estão agora</h2>
          <div className="legend"><span><i style={{ background: 'var(--accent)', height: 10, width: 10, borderRadius: 5 }} />Visitantes (GA4, 30 min)</span><span><i style={{ background: 'var(--pos)', height: 10, width: 10, borderRadius: 5 }} />Pedidos aprovados hoje</span></div>
        </header>
        <Globe points={points} height={430} label={`Globo com ${ga?.activeUsers ?? 0} visitantes ativos em ${ga?.points.length ?? 0} locais e ${points.filter(p => p.kind === 'pedido').length} pedidos aprovados hoje. A lista de locais está ao lado.`} />
        <div className="small muted" style={{ marginTop: 6 }}>Arraste para girar. O local vem da cidade estimada pelo IP no GA4 e da cidade informada no checkout da Kiwify; o mapa não guarda nome nem endereço do comprador.</div>
        <div className="grid g2" style={{ marginTop: 12 }}>
          <div>
            <h3 className="small" style={{ margin: '0 0 6px' }}>Visitantes por minuto (últimos 30 min)</h3>
            {ga ? <><div className="mini-bars" role="img" aria-label={`Visitantes por minuto; minuto atual: ${ga.byMinute[0]}`}>{[...ga.byMinute].reverse().map((v, i) => <i key={i} style={{ height: `${(v / maxMin) * 100}%` }} title={`${29 - i === 0 ? 'agora' : `há ${29 - i} min`}: ${v}`} />)}</div>
              <div className="row between small muted"><span>−30 min</span><span>agora</span></div></> : <p className="small muted">Disponível com o GA4 conectado.</p>}
          </div>
          <div>
            <h3 className="small" style={{ margin: '0 0 6px' }}>Comportamento (eventos, últimos 30 min)</h3>
            {ga ? <div className="funnel">{funnel.map(([l, v]) => <div className="step" key={l}><span>{l}</span><b className="num">{v == null ? <span className="muted small">não instrumentado</span> : intFmt(v)}</b><span className="track"><i style={{ width: `${((v ?? 0) / fMax) * 100}%` }} /></span></div>)}</div> : <p className="small muted">Disponível com o GA4 conectado.</p>}
            {ga && ev.begin_checkout == null && !snap.simulado && <p className="small muted" style={{ marginTop: 6 }}>Sem o evento <code>begin_checkout</code> no GA4: marque o clique em “comprar” como evento na página de vendas.</p>}
          </div>
        </div>
      </section>

      <section className="panel" aria-labelledby="h-feed">
        <header><h2 id="h-feed">Pedidos de hoje</h2><span className="small muted">{k.recentes.length >= 40 ? 'últimos 40' : `${k.recentes.length} evento(s)`}</span></header>
        {k.recentes.length ? <div className="feed" aria-live="polite">{k.recentes.map(o => <div key={o.id} className={fresh.has(o.id) ? 'new' : ''}>
          <span className="num small muted">{hm(o.em)}</span>
          <span style={{ minWidth: 0 }}><b style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{o.produto}</b><span className="small muted">{local(o)} · </span><Badge tone={CANAL[o.canal][1]} icon={false}>{CANAL[o.canal][0]}</Badge></span>
          <span style={{ textAlign: 'right' }}>{o.status === 'aprovado' ? <Money c={o.liquido} /> : <Badge tone={STATUS[o.status]?.[1] ?? 'neutral'}>{STATUS[o.status]?.[0] ?? o.status}</Badge>}</span>
        </div>)}</div> : <p className="muted">Nenhum pedido hoje até agora.</p>}
        {!snap.simulado && real && <div className="row" style={{ marginTop: 10, gap: 6, flexWrap: 'wrap' }}><Btn sm onClick={() => void syncMeta()}><RefreshCw size={14} />Atualizar mídia de hoje</Btn><span className="small muted">Pedidos chegam pelo webhook da Kiwify; a mídia da Meta só muda quando sincroniza.</span></div>}
      </section>
    </div>

    <div className="grid g3" style={{ marginTop: 14 }}>
      <section className="panel"><h2>Locais agora</h2>
        {ga?.cities.length ? <TopList rows={ga.cities.map(c => [`${c.city}, ${c.country}`, c.users])} /> : <p className="small muted">{ga ? 'Ninguém no site nos últimos 30 min.' : 'Disponível com o GA4 conectado.'}</p>}
        {ga && ga.countries.length > 1 && <><h3 className="small" style={{ margin: '12px 0 6px' }}>Países</h3><TopList rows={ga.countries.slice(0, 6).map(c => [c.name, c.users])} /></>}
      </section>
      <section className="panel"><h2>Páginas mais vistas agora</h2>
        {ga?.pages.length ? <TopList rows={ga.pages.map(p => [p.title, p.users])} unit="visitantes" /> : <p className="small muted">{ga ? 'Sem visualizações nos últimos 30 min.' : 'Disponível com o GA4 conectado.'}</p>}
        {ga && ga.devices.length > 0 && <><h3 className="small" style={{ margin: '12px 0 6px' }}>Dispositivos</h3><div className="row" style={{ gap: 12, flexWrap: 'wrap' }}>{ga.devices.map(d => { const [l, I] = DEVICE[d.device.toLowerCase()] ?? [d.device, Monitor]; return <span key={d.device} className="row small"><I size={15} aria-hidden /> {l}: <b className="num">{Math.round(d.users / Math.max(1, ga.activeUsers) * 100)}%</b></span>; })}</div></>}
      </section>
      <section className="panel"><h2>Origem hoje</h2>
        <h3 className="small" style={{ margin: '0 0 6px' }}>Pedidos aprovados por canal (Kiwify, pela UTM)</h3>
        <TopList rows={k.porCanal.map(c => [CANAL[c.canal]?.[0] ?? c.canal, c.pedidos, brlFmt(c.liquido)])} />
        <h3 className="small" style={{ margin: '12px 0 6px' }}>Sessões por origem/mídia (GA4)</h3>
        {ga?.today?.sources.length ? <TopList rows={ga.today.sources.map(s => [s.source, s.sessions])} /> : <p className="small muted">{ga ? 'Sem sessões hoje.' : 'Disponível com o GA4 conectado.'}</p>}
      </section>
    </div>

    <section className="panel" style={{ marginTop: 14 }}>
      <header><h2>Receita líquida por hora, hoje</h2><span className="small muted">{intFmt(k.aprovados)} pedidos · <Money c={k.liquido} /></span></header>
      <div className="mini-bars" style={{ height: 90 }} role="img" aria-label={`Receita líquida por hora; maior hora ${brlFmt(maxHour)}`}>
        {k.porHora.map(h => <i key={h.h} style={{ height: `${(h.liquido / maxHour) * 100}%`, background: h.h === curH ? 'var(--pos)' : undefined, opacity: h.h > curH ? 0.15 : 0.8 }} title={`${String(h.h).padStart(2, '0')}h: ${brlFmt(h.liquido)} · ${h.pedidos} pedido(s)`} />)}
      </div>
      <div className="row between small muted"><span>00h</span><span>06h</span><span>12h</span><span>18h</span><span>23h</span></div>
    </section>

    {!real && <p className="small muted" style={{ marginTop: 10 }}><ExternalLink size={12} /> Para dados reais: publique na Vercel e informe <code>GA4_PROPERTY_IDS</code> e <code>GA4_SERVICE_ACCOUNT_JSON</code>.</p>}
  </>;
}

function TopList({ rows, unit }: { rows: [string, number, string?][]; unit?: string }) {
  const max = Math.max(1, ...rows.map(r => r[1]));
  if (!rows.length) return <p className="small muted">Sem dados.</p>;
  return <div className="toplist">{rows.map(([l, v, extra]) => <div key={l}><span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={l}>{l}</span><b className="num">{intFmt(v)}{extra ? <span className="muted small"> · {extra}</span> : null}{unit ? <span className="sr-only"> {unit}</span> : null}</b><span className="track"><i style={{ width: `${(v / max) * 100}%` }} /></span></div>)}</div>;
}
