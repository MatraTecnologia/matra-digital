// Instagram automático: contas, horários, nicho das pautas e a fila de Reels (gerados com narração e publicados sozinhos).
import React, { useCallback, useEffect, useState } from 'react';
import { ExternalLink, Pause, Play, RefreshCw, SkipForward, RotateCcw, Send } from 'lucide-react';
import { api, useServer } from '../server-client';
import { useApp } from '../ui/ctx';
import { Badge, Banner, Btn, Empty } from '../ui/kit';

type Conta = { id: string; username: string; name: string | null; page_name: string; followers: number | null; posts: number | null; picture: string | null; connected: boolean; automacao: boolean; horarios: string[]; tema: { nicho?: string }; voice_id: string | null };
type Post = { id: string; account_id: string; username: string; titulo: string; legenda: string; agendado_para: string; status: string; video_url: string | null; capa_url: string | null; permalink: string | null; erro: string | null; tentativas: number };
type Fila = { posts: Post[]; pautas: { tema: string; livres: number; total: number }[]; pausado: boolean; ultimaRodada: any; alerta: { contas: string[] } | null; elevenlabs: boolean; blob: boolean };

const NICHOS = [{ id: 'run5k', label: 'Corrida (Run5K)' }, { id: 'ironman', label: 'Triathlon (Ironman)' }, { id: 'futsal', label: 'Futsal' }];
const STATUS: Record<string, { label: string; tone: any }> = {
  fila: { label: 'Na fila', tone: 'neutral' }, gerando: { label: 'Gerando vídeo', tone: 'acc' }, pronto: { label: 'Pronto, aguardando horário', tone: 'acc' },
  publicando: { label: 'Publicando', tone: 'acc' }, publicado: { label: 'Publicado', tone: 'pos' }, erro: { label: 'Erro', tone: 'neg' }, cancelado: { label: 'Pulado', tone: 'neutral' },
};
const quando = (iso: string) => new Date(iso).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });

export default function Instagram() {
  const { toast } = useApp();
  const admin = useServer().user?.role === 'admin';
  const [contas, setContas] = useState<Conta[] | null>(null);
  const [sync, setSync] = useState<{ at: string; faltam: string[] } | null>(null);
  const [fila, setFila] = useState<Fila | null>(null);
  const [busy, setBusy] = useState('');
  const [verTodas, setVerTodas] = useState(false);
  const load = useCallback(async () => {
    const [a, f] = await Promise.all([api<{ contas: Conta[]; ultimaSync: any }>('instagram/accounts'), api<Fila>('instagram/posts')]);
    setContas(a.contas); setSync(a.ultimaSync); setFila(f);
  }, []);
  useEffect(() => { void load(); const t = setInterval(() => void load(), 20_000); return () => clearInterval(t); }, [load]);
  const run = async (k: string, fn: () => Promise<unknown>, ok: string) => {
    setBusy(k); try { await fn(); await load(); toast(ok); } catch (e: any) { toast(e.message, 'warn'); } finally { setBusy(''); }
  };
  const salvar = (c: Conta, patch: Partial<{ automacao: boolean; horarios: string[]; nicho: string | null }>) =>
    run(c.id, () => api('instagram/account', { method: 'PUT', body: JSON.stringify({ id: c.id, ...patch }) }), `@${c.username} atualizada`);
  if (!contas || !fila) return <p className="muted">Carregando Instagram…</p>;
  const faltaPerm = sync?.faltam?.length ? sync.faltam : null;
  const ativas = contas.filter(c => c.automacao);
  const lista = verTodas ? contas : contas.filter(c => c.automacao || c.tema?.nicho);
  return <>
    {faltaPerm && <Banner tone="warn"><b>O token da Meta ainda não pode publicar no Instagram.</b> Faltam as permissões {faltaPerm.join(' e ')}. Gere um token novo do usuário do sistema com elas (Business Manager › Usuários do sistema › Gerar token) e cole em Configurações › Integrações › Meta.</Banner>}
    {!fila.elevenlabs && <Banner tone="warn"><b>Narração desligada:</b> falta a chave do ElevenLabs em Configurações › Integrações. Sem ela nenhum vídeo é gerado.</Banner>}
    {fila.alerta?.contas?.length ? <Banner tone="warn"><b>Acabaram as pautas</b> de {fila.alerta.contas.join(', ')}. Peça novas pautas ao Hermes ou ao Muse (ferramenta instagram_nova_pauta).</Banner> : null}
    <div className="row between" style={{ margin: '10px 0' }}>
      <span className="small muted">{ativas.length} conta(s) com postagem automática · {fila.pautas.map(p => `${p.tema}: ${p.livres} pauta(s) livres`).join(' · ') || 'sem pautas'}{fila.ultimaRodada?.at && <> · última rodada {quando(fila.ultimaRodada.at)}</>}</span>
      <span className="row" style={{ gap: 6 }}>
        {admin && <Btn sm disabled={busy === 'sync'} onClick={() => run('sync', () => api('instagram/sync', { method: 'POST', body: '{}' }), 'Contas atualizadas')}><RefreshCw size={14} />Atualizar contas</Btn>}
        {admin && <Btn sm kind={fila.pausado ? 'pri' : 'ghost'} onClick={() => run('pausa', () => api('instagram/pause', { method: 'PUT', body: JSON.stringify({ pausado: !fila.pausado }) }), fila.pausado ? 'Publicações retomadas' : 'Publicações pausadas')}>{fila.pausado ? <><Play size={14} />Retomar publicações</> : <><Pause size={14} />Pausar publicações</>}</Btn>}
      </span>
    </div>
    {fila.pausado && <Banner tone="warn">Publicações pausadas: os vídeos continuam sendo gerados, mas nada vai para o Instagram até retomar.</Banner>}
    <section className="panel"><header><h2>Contas</h2><label className="row small"><input type="checkbox" checked={verTodas} onChange={e => setVerTodas(e.target.checked)} />Mostrar todas as {contas.length} contas que o token alcança</label></header>
      {!lista.length ? <Empty title="Nenhuma conta da Matra Digital ligada ainda" text="Marque “Mostrar todas” para escolher o nicho de uma conta, ou ligue o Instagram da página no Business Manager e clique em Atualizar contas." /> :
        <div className="tw"><table><thead><tr><th>Conta</th><th className="n">Seguidores</th><th>Nicho das pautas</th><th>Horários (Brasília)</th><th>Postagem automática</th></tr></thead><tbody>
          {lista.map(c => <tr key={c.id}>
            <td><div className="row" style={{ gap: 8 }}>{c.picture && <img src={c.picture} alt="" width={28} height={28} style={{ borderRadius: 14 }} />}<div><b>@{c.username}</b><div className="small muted">{c.page_name}{!c.connected && ' · desconectada'}</div></div></div></td>
            <td className="n">{c.followers?.toLocaleString('pt-BR') ?? '—'}</td>
            <td><select aria-label={`Nicho de @${c.username}`} disabled={!admin || busy === c.id} value={c.tema?.nicho ?? ''} onChange={e => void salvar(c, { nicho: e.target.value || null })}><option value="">—</option>{NICHOS.map(n => <option key={n.id} value={n.id}>{n.label}</option>)}</select></td>
            <td><input aria-label={`Horários de @${c.username}`} disabled={!admin} defaultValue={c.horarios.join(', ')} style={{ width: 130 }} onBlur={e => { const h = e.target.value.split(/[,\s]+/).filter(Boolean); if (h.join(',') !== c.horarios.join(',')) void salvar(c, { horarios: h }); }} /></td>
            <td><label className="row" style={{ gap: 6 }}><input type="checkbox" disabled={!admin || busy === c.id || !c.connected} checked={c.automacao} onChange={e => void salvar(c, { automacao: e.target.checked })} />{c.automacao ? <Badge tone="pos" icon={false}>ligada</Badge> : <span className="small muted">desligada</span>}</label></td>
          </tr>)}
        </tbody></table></div>}
    </section>
    <section className="panel" style={{ marginTop: 14 }}><header><h2>Fila de Reels</h2><span className="small muted">Gerados até 26 h antes do horário; publicados no horário, a cada 30 min.</span></header>
      {!fila.posts.length ? <Empty title="Fila vazia" text="Ligue a postagem automática numa conta: a fila das próximas 48 h é montada com as pautas do nicho." /> :
        <div className="tw"><table><thead><tr><th>Horário</th><th>Conta</th><th>Reel</th><th>Situação</th><th /></tr></thead><tbody>
          {fila.posts.map(p => { const st = STATUS[p.status] ?? { label: p.status, tone: 'neutral' }; return <tr key={p.id}>
            <td className="small">{quando(p.agendado_para)}</td><td>@{p.username}</td>
            <td><b>{p.titulo}</b>{p.erro && <div className="small" style={{ color: 'var(--neg)' }}>{p.erro}</div>}</td>
            <td><Badge tone={st.tone} icon={false}>{st.label}</Badge>{p.tentativas > 0 && p.status !== 'publicado' && <div className="small muted">{p.tentativas} tentativa(s)</div>}</td>
            <td><span className="row" style={{ gap: 4, justifyContent: 'flex-end' }}>
              {p.video_url && <a className="btn ghost sm" href={p.video_url} target="_blank" rel="noreferrer">Ver vídeo</a>}
              {p.permalink && <a className="btn ghost sm" href={p.permalink} target="_blank" rel="noreferrer"><ExternalLink size={13} />No Instagram</a>}
              {admin && ['fila', 'pronto'].includes(p.status) && <Btn sm kind="ghost" title="Publicar na próxima rodada" onClick={() => run(p.id, () => api('instagram/post-action', { method: 'POST', body: JSON.stringify({ id: p.id, acao: 'agora' }) }), 'Vai sair na próxima rodada')}><Send size={13} /></Btn>}
              {admin && ['pronto', 'erro', 'cancelado'].includes(p.status) && <Btn sm kind="ghost" title="Gerar o vídeo de novo" onClick={() => run(p.id, () => api('instagram/post-action', { method: 'POST', body: JSON.stringify({ id: p.id, acao: 'refazer' }) }), 'Volta para a fila')}><RotateCcw size={13} /></Btn>}
              {admin && ['fila', 'pronto', 'erro'].includes(p.status) && <Btn sm kind="ghost" title="Pular este post" onClick={() => run(p.id, () => api('instagram/post-action', { method: 'POST', body: JSON.stringify({ id: p.id, acao: 'pular' }) }), 'Post pulado')}><SkipForward size={13} /></Btn>}
            </span></td>
          </tr>; })}
        </tbody></table></div>}
    </section>
  </>;
}
