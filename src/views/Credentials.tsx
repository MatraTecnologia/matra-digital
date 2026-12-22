// Conectar integrações pelo painel: o admin cola as credenciais aqui (vão cifradas para o servidor) e testa na hora.
import React, { useEffect, useState } from 'react';
import { KeyRound, Upload, PlugZap, ExternalLink } from 'lucide-react';
import { Badge, Banner, Btn, useOnce } from '../ui/kit';
import { useApp } from '../ui/ctx';
import { api, loadStatus } from '../server-client';

type Campo = { origem: 'vercel' | 'painel' | null; valor: string | null };
type Status = { campos: Record<string, Campo>; atualizadoEm: string | null; atualizadoPor: string | null };
type Def = { key: string; label: string; secret?: boolean; placeholder?: string; file?: boolean; select?: string[] };
const GROUPS: { alvo: 'kiwify' | 'meta' | 'ga4' | 'elevenlabs'; titulo: string; campos: Def[]; passos: React.ReactNode; link: [string, string] }[] = [
  { alvo: 'kiwify', titulo: 'Kiwify (vendas)', link: ['https://dashboard.kiwify.com.br/apps', 'Abrir Apps da Kiwify'],
    passos: <ol><li>No painel da Kiwify, abra <b>Apps › API</b> e clique em <b>Criar API Key</b>.</li><li>Dê o nome "Matra Digital", marque <b>todos os endpoints</b> e crie.</li><li>Copie os três códigos para os campos ao lado.</li></ol>,
    campos: [{ key: 'KIWIFY_ACCOUNT_ID', label: 'ID da conta (account_id)' }, { key: 'KIWIFY_CLIENT_ID', label: 'ID do cliente (client_id)' }, { key: 'KIWIFY_CLIENT_SECRET', label: 'Segredo (client_secret)', secret: true }, { key: 'KIWIFY_AMOUNT_UNIT', label: 'Valores da API vêm em', select: ['centavos', 'reais'] }] },
  { alvo: 'meta', titulo: 'Gerenciador de Anúncios (Meta)', link: ['https://business.facebook.com/settings/system-users', 'Abrir usuários do sistema'],
    passos: <ol><li>No Business Manager, abra <b>Configurações do negócio › Usuários do sistema</b> e crie (ou escolha) um usuário <b>Administrador</b>.</li><li>Em <b>Atribuir ativos</b>, dê acesso às contas de anúncio.</li><li>Clique em <b>Gerar token</b>, escolha o app, marque <code>ads_read</code>, <code>instagram_basic</code>, <code>instagram_content_publish</code>, <code>pages_show_list</code> e <code>pages_read_engagement</code> (e <code>ads_management</code> se for aprovar pausas e verbas pelo painel) e validade <b>Nunca</b>.</li><li>O ID da conta de anúncio é o número depois de <code>act=</code> na URL do Gerenciador de Anúncios.</li></ol>,
    campos: [{ key: 'META_ACCESS_TOKEN', label: 'Token do usuário do sistema', secret: true }, { key: 'META_AD_ACCOUNT_IDS', label: 'Contas de anúncio (separe por vírgula)', placeholder: '123456789012345' }] },
  { alvo: 'ga4', titulo: 'Google Analytics 4 (Ao vivo)', link: ['https://console.cloud.google.com/iam-admin/serviceaccounts', 'Abrir contas de serviço'],
    passos: <ol><li>Use o arquivo <b>.json</b> da chave da conta de serviço que tem papel <b>Leitor</b> na propriedade.</li><li>O ID da propriedade fica em GA4 › Administrador › Detalhes da propriedade (só números).</li></ol>,
    campos: [{ key: 'GA4_PROPERTY_IDS', label: 'ID da propriedade', placeholder: '570219236' }, { key: 'GA4_SERVICE_ACCOUNT_JSON', label: 'Arquivo .json da conta de serviço', secret: true, file: true }] },
  { alvo: 'elevenlabs', titulo: 'ElevenLabs (narração dos Reels)', link: ['https://elevenlabs.io/app/settings/api-keys', 'Abrir chaves de API'],
    passos: <ol><li>No ElevenLabs, abra <b>Developers › API Keys</b> e clique em <b>Create API Key</b>.</li><li>Dê o nome "Matra Digital" e libere <b>Text to Speech</b> e <b>User (leitura)</b>.</li><li>Cada Reel gasta uns 550 créditos: 6 Reels por dia pedem um plano com cerca de 100 mil créditos por mês.</li></ol>,
    campos: [{ key: 'ELEVENLABS_API_KEY', label: 'Chave de API', secret: true }] },
];

export function Credentials() {
  const { toast } = useApp();
  const once = useOnce();
  const [st, setSt] = useState<Status | null>(null);
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [teste, setTeste] = useState<Record<string, { ok: boolean; msg: string }>>({});
  const load = async () => { try { setSt(await api('integrations/credentials')); } catch (e: any) { toast(e.message, 'warn'); } };
  useEffect(() => { void load(); }, []);
  if (!st) return <p className="muted">Carregando credenciais…</p>;

  const save = (alvo: string, keys: string[]) => once.run(async () => {
    const values = Object.fromEntries(keys.filter(k => draft[k] !== undefined && draft[k] !== '').map(k => [k, draft[k]]));
    if (!Object.keys(values).length) { toast('Preencha pelo menos um campo', 'warn'); return; }
    try {
      const r = await api('integrations/credentials', { method: 'PUT', body: JSON.stringify({ values }) });
      setSt(r); setDraft(d => { const n = { ...d }; keys.forEach(k => delete n[k]); return n; });
      toast('Credenciais guardadas. Testando a conexão…'); await loadStatus();
      await test(alvo);
    } catch (e: any) { toast(e.message, 'warn'); }
  });
  const test = async (alvo: string) => {
    try {
      const r = await api('integrations/test', { method: 'POST', body: JSON.stringify({ alvo }) });
      const msg = alvo === 'kiwify' ? `Conectado. ${r.vendas30d} venda(s) nos últimos 30 dias.` : alvo === 'elevenlabs' ? `Conectado. ${r.restantes?.toLocaleString('pt-BR') ?? '?'} créditos restantes no plano ${r.plano ?? ''}.` : alvo === 'meta' ? r.contas.map((c: any) => c.erro ? `${c.conta}: ${c.erro}` : `${c.nome} (${c.moeda})`).join(' · ') : `Conectado. ${r.visitantesAgora} visitante(s) agora.${r.avisos?.length ? ' ' + r.avisos.join(' ') : ''}`;
      setTeste(t => ({ ...t, [alvo]: { ok: true, msg } }));
    } catch (e: any) { setTeste(t => ({ ...t, [alvo]: { ok: false, msg: e.message } })); }
  };
  const remove = (k: string) => once.run(async () => { try { setSt(await api('integrations/credentials', { method: 'PUT', body: JSON.stringify({ values: { [k]: null } }) })); toast('Removido'); await loadStatus(); } catch (e: any) { toast(e.message, 'warn'); } });
  const readFile = (k: string, f?: File) => { if (!f) return; if (f.size > 20_000) { toast('Arquivo grande demais para uma chave de conta de serviço', 'warn'); return; } f.text().then(t => setDraft(d => ({ ...d, [k]: t }))); };

  return <section className="panel"><header><h2><KeyRound size={17} /> Conectar dados reais</h2><span className="small muted">{st.atualizadoEm ? `Atualizado por ${st.atualizadoPor} em ${new Date(st.atualizadoEm).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}` : 'Nada guardado ainda'}</span></header>
    <p className="small muted">As chaves vão cifradas para o servidor e nunca voltam para a tela. Uma variável definida na Vercel tem prioridade.</p>
    <div className="grid g3">{GROUPS.map(g => {
      const pronto = g.campos.filter(c => c.key !== 'KIWIFY_AMOUNT_UNIT').every(c => st.campos[c.key]?.origem);
      const t = teste[g.alvo];
      return <div key={g.alvo} className="stack-sm" style={{ border: '1px solid var(--line)', borderRadius: 'var(--r)', padding: 12 }}>
        <div className="row between"><b>{g.titulo}</b><Badge tone={pronto ? 'pos' : 'warn'}>{pronto ? 'Preenchido' : 'Pendente'}</Badge></div>
        <details className="small"><summary>Onde pegar</summary>{g.passos}<a href={g.link[0]} target="_blank" rel="noreferrer">{g.link[1]} <ExternalLink size={12} /></a></details>
        {g.campos.map(c => { const cur = st.campos[c.key]; const id = `cred-${c.key}`;
          return <div key={c.key} className="f"><label htmlFor={id}>{c.label}</label>
            {cur?.origem && <div className="small muted">{cur.origem === 'vercel' ? 'Definido na Vercel' : `Atual: ${cur.valor}`}{cur.origem === 'painel' && <> · <button className="btn ghost sm" style={{ padding: 0 }} onClick={() => remove(c.key)}>remover</button></>}</div>}
            {cur?.origem === 'vercel' ? null : c.select ? <select id={id} value={draft[c.key] ?? cur?.valor ?? c.select[0]} onChange={e => setDraft(d => ({ ...d, [c.key]: e.target.value }))}>{c.select.map(o => <option key={o}>{o}</option>)}</select>
              : c.file ? <label className="btn sm" style={{ alignSelf: 'start' }}><Upload size={14} />{draft[c.key] ? 'Arquivo pronto para enviar' : cur?.origem ? 'Trocar arquivo' : 'Escolher arquivo .json'}<input id={id} type="file" accept="application/json,.json" hidden onChange={e => readFile(c.key, e.target.files?.[0])} /></label>
              : <input id={id} type={c.secret ? 'password' : 'text'} autoComplete="off" spellCheck={false} placeholder={cur?.origem ? 'Deixe em branco para manter' : c.placeholder ?? ''} value={draft[c.key] ?? ''} onChange={e => setDraft(d => ({ ...d, [c.key]: e.target.value }))} />}
          </div>; })}
        <div className="row"><Btn sm kind="pri" disabled={once.busy} onClick={() => save(g.alvo, g.campos.map(c => c.key))}><KeyRound size={14} />Salvar e testar</Btn><Btn sm disabled={once.busy || !pronto} onClick={() => once.run(() => test(g.alvo))}><PlugZap size={14} />Testar</Btn></div>
        {t && <Banner tone={t.ok ? 'acc' : 'neg'}>{t.ok ? '✓ ' : ''}{t.msg}</Banner>}
      </div>; })}</div>
  </section>;
}
