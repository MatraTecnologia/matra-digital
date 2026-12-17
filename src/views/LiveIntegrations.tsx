// Integrações reais (modo servidor): Kiwify, Gerenciador de Anúncios (Meta), Hermes e sincronização.
import React, { useEffect, useState } from 'react';
import { RefreshCw, Link2, Copy, CheckCircle2 } from 'lucide-react';
import { Badge, Banner, Btn, useOnce } from '../ui/kit';
import { useApp } from '../ui/ctx';
import { api, loadData, loadStatus, useServer, SUser } from '../server-client';
import { brlFmt, parseBRL } from '../lib/format';
import { realDS } from '../data/dataset';
import { Credentials } from './Credentials';

const when = (iso?: string) => (iso ? new Date(iso).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : 'nunca');
const Ok = ({ on, yes = 'Conectado', no = 'Pendente' }: { on: boolean; yes?: string; no?: string }) => <Badge tone={on ? 'pos' : 'warn'}>{on ? yes : no}</Badge>;

export function LiveIntegrations() {
  const s = useServer();
  const { toast, copy } = useApp();
  const st = s.status;
  const once = useOnce();
  const admin = s.user?.role === 'admin';
  useEffect(() => { void loadStatus(); }, []);
  const sync = (dias: number) => once.run(async () => {
    try { const r = await api('sync', { method: 'POST', body: JSON.stringify({ dias }) }); toast(`Kiwify: ${r.kiwify?.erro ?? `${r.kiwify?.vendas} vendas`} · Meta: ${r.meta?.erro ?? `${r.meta?.linhas} linhas`}`, r.kiwify?.erro || r.meta?.erro ? 'warn' : 'ok'); await Promise.all([loadData(), loadStatus()]); }
    catch (e: any) { toast(e.message, 'warn'); }
  });
  const webhook = () => once.run(async () => { try { const r = await api('integrations/kiwify/webhook', { method: 'POST' }); toast(r.atualizado ? 'Webhook da Kiwify atualizado.' : 'Webhook da Kiwify registrado.'); await loadStatus(); } catch (e: any) { toast(e.message, 'warn'); } });
  if (!st) return <p className="muted">Carregando situação das integrações…</p>;
  const yaml = `mcp_servers:\n  matra_digital:\n    url: "${st.hermes.url}"\n    headers:\n      Authorization: "Bearer \${MATRA_DIGITAL_MCP_TOKEN}"`;
  return <div className="stack-sm">
    {admin && <Credentials />}
    <div className="row"><Btn kind="pri" disabled={once.busy} onClick={() => sync(7)}><RefreshCw size={15} />Sincronizar agora (7 dias)</Btn><Btn disabled={once.busy} onClick={() => sync(90)}>Importar histórico (90 dias)</Btn>
      <span className="small muted">Sincronização automática diária às 06:00 {st.cron ? '' : '(CRON_SECRET pendente)'} · webhook da Kiwify em tempo real.</span></div>
    <div className="grid g3">
      <section className="panel"><header><h2>Kiwify</h2><Ok on={st.kiwify.configurada} /></header>
        <dl className="dl small"><dt>Credenciais da API</dt><dd>{st.kiwify.configurada ? 'KIWIFY_CLIENT_ID, SECRET e ACCOUNT_ID ok' : 'Defina KIWIFY_CLIENT_ID, KIWIFY_CLIENT_SECRET e KIWIFY_ACCOUNT_ID'}</dd>
          <dt>Webhook</dt><dd>{st.kiwify.webhook ? <>Registrado {when(st.kiwify.webhook.at)}</> : 'Não registrado'}</dd><dt>Endereço</dt><dd><code>{st.kiwify.webhookUrl}</code></dd>
          <dt>Última sincronização</dt><dd>{when(st.kiwify.ultima?.at)}{st.kiwify.ultima ? ` · ${st.kiwify.ultima.total} vendas` : ''}</dd>
          <dt>Eventos (7 dias)</dt><dd>{st.contagens.eventos7d} recebidos{st.contagens.rejeitados7d ? <span className="neg"> · {st.contagens.rejeitados7d} com assinatura inválida</span> : ''}</dd>
          <dt>Pedidos no banco</dt><dd>{st.contagens.pedidos}</dd></dl>
        {admin && <Btn sm disabled={!st.kiwify.configurada || !st.kiwify.webhookToken || once.busy} onClick={webhook}><Link2 size={14} />{st.kiwify.webhook ? 'Atualizar webhook' : 'Registrar webhook na Kiwify'}</Btn>}
        {st.amostra?.length > 0 && <Banner tone="acc"><b>Confira a unidade dos valores ({st.kiwify.unidade}).</b> Último pedido: {st.amostra[0].product_name} · bruto {brlFmt(st.amostra[0].gross_cents)} · líquido {brlFmt(st.amostra[0].net_cents)}. Se um pedido de R$ 29,90 aparecer como R$ 0,30, defina KIWIFY_AMOUNT_UNIT=reais.</Banner>}
      </section>
      <section className="panel"><header><h2>Gerenciador de Anúncios (Meta)</h2><Ok on={st.meta.configurada} /></header>
        <dl className="dl small"><dt>Contas</dt><dd>{st.meta.contas || 'nenhuma'} (META_AD_ACCOUNT_IDS)</dd><dt>API</dt><dd>{st.meta.versao}</dd>
          <dt>Última sincronização</dt><dd>{when(st.meta.ultima?.at)}{st.meta.ultima ? ` · ${st.meta.ultima.rows} linhas, ${st.meta.ultima.objs} objetos` : ''}</dd>
          <dt>Execução de ações</dt><dd>{st.meta.escrita ? <Badge tone="warn">Ativada: aprovações aplicam na conta</Badge> : <Badge>Desativada: aprovações só ficam registradas</Badge>}</dd></dl>
        <p className="small muted">Para atribuir vendas a anúncios, use nos anúncios o parâmetro de URL: <code>utm_source=FB&amp;utm_medium=pago&amp;utm_campaign={'{{campaign.id}}'}&amp;utm_term={'{{adset.id}}'}&amp;utm_content={'{{ad.id}}'}</code></p>
        <Btn sm onClick={() => copy('utm_source=FB&utm_medium=pago&utm_campaign={{campaign.id}}&utm_term={{adset.id}}&utm_content={{ad.id}}', 'Parâmetros de URL')}><Copy size={13} />Copiar parâmetros</Btn>
      </section>
      <section className="panel"><header><h2>Hermes (MCP)</h2><Ok on={st.hermes.configurado} yes="Pronto" /></header>
        <p className="small">1) No servidor do Hermes, coloque o token abaixo em <code>~/.hermes/.env</code> como <code>MATRA_DIGITAL_MCP_TOKEN=…</code>. 2) Adicione o bloco ao <code>~/.hermes/config.yaml</code>. 3) Rode <code>/reload-mcp</code>.</p>
        {admin && <HermesToken />}
        <pre className="txt">{yaml}</pre><Btn sm onClick={() => copy(yaml, 'Configuração do Hermes')}><Copy size={13} />Copiar configuração</Btn>
        <p className="small muted">Ferramentas: resumo_operacao, campanhas, anuncios, pedidos, alertas_da_regua, criativos_vencedores, registrar_recomendacao, propor_acao, aprovacoes, sincronizar. O Hermes não altera a conta: propostas exigem aprovação no painel.</p>
      </section>
    </div>
    <section className="panel"><header><h2>Google Analytics 4 (painel Ao vivo)</h2><Ok on={!!st.ga4?.configurada} /></header>
      <dl className="dl small"><dt>Propriedades</dt><dd>{st.ga4?.propriedades?.length ? st.ga4.propriedades.join(', ') : 'nenhuma (GA4_PROPERTY_IDS)'}</dd>
        <dt>Conta de serviço</dt><dd>{st.ga4?.contaDeServico ? <code>{st.ga4.contaDeServico}</code> : 'não definida (GA4_SERVICE_ACCOUNT_JSON)'}</dd></dl>
      <ol className="small" style={{ paddingLeft: 18, margin: '8px 0' }}>
        <li>No Google Cloud, ative a <b>Google Analytics Data API</b> e crie uma conta de serviço com uma chave JSON.</li>
        <li>No GA4, em Administrador › Gerenciamento de acesso da propriedade, adicione o e-mail da conta de serviço como <b>Leitor</b>.</li>
        <li>Na Vercel, defina <code>GA4_PROPERTY_IDS</code> (ID numérico da propriedade; várias separadas por vírgula) e <code>GA4_SERVICE_ACCOUNT_JSON</code> (o JSON da chave, marcado como sensível). Publique de novo.</li>
        <li>Para o funil, envie os eventos <code>begin_checkout</code> e <code>purchase</code> da página de vendas.</li>
      </ol>
      <Btn sm disabled={!st.ga4?.configurada || once.busy} onClick={() => once.run(async () => { try { const r = await api('live'); toast(r.gaErro ? `GA4: ${r.gaErro}` : r.ga?.errors?.length ? `GA4: ${r.ga.errors[0]}` : `GA4 respondeu: ${r.ga.activeUsers} visitante(s) agora`, r.gaErro || r.ga?.errors?.length ? 'warn' : 'ok'); } catch (e: any) { toast(e.message, 'warn'); } })}>Testar leitura do GA4</Btn>
    </section>
    <CampaignSettings />
    <ProductSettings />
    <section className="panel"><h2>Execuções recentes</h2><div className="tw" style={{ marginTop: 8 }}><table><thead><tr><th>Fonte</th><th>Início</th><th>Situação</th><th>Detalhe</th></tr></thead><tbody>{(st.execucoes ?? []).map((r: any, i: number) => <tr key={i}><td>{r.source}</td><td className="small">{when(r.started_at)}</td><td>{r.ok == null ? <Badge>Rodando</Badge> : r.ok ? <Badge tone="pos">Ok</Badge> : <Badge tone="neg">Falhou</Badge>}</td><td className="small" style={{ maxWidth: 420, overflowWrap: 'anywhere' }}>{r.detail}</td></tr>)}</tbody></table></div></section>
  </div>;
}

function CampaignSettings() {
  const { toast } = useApp();
  const d = realDS();
  const [edit, setEdit] = useState<Record<string, { product_id: string; loss: string; cpa: string }>>({});
  if (!d || !d.campaigns.length) return <section className="panel"><h2>Campanhas</h2><p className="muted">Nenhuma campanha sincronizada ainda.</p></section>;
  const save = async (cid: string) => {
    const e = edit[cid]; if (!e) return;
    try { await api('campaign-settings', { method: 'PUT', body: JSON.stringify({ campaign_id: cid, product_id: e.product_id, loss_limit_cents: e.loss ? parseBRL(e.loss) : null, cpa_ref_cents: e.cpa ? parseBRL(e.cpa) : null }) }); toast('Campanha configurada.'); await loadData(); }
    catch (x: any) { toast(x.message, 'warn'); }
  };
  return <section className="panel"><h2>Campanhas: produto, limite de perda e CPA de referência</h2>
    <p className="small muted">Sem limite aprovado, o Hermes mostra “limite de perda pendente”. O CPA de referência ativa o alerta preventivo de 3× sem pedidos.</p>
    <div className="tw" style={{ marginTop: 8 }}><table><thead><tr><th>Campanha</th><th>Produto</th><th>Limite de perda (R$)</th><th>CPA de referência (R$)</th><th></th></tr></thead><tbody>
      {d.campaigns.map(c => { const e = edit[c.id] ?? { product_id: c.productId, loss: c.limitePerdaCents != null ? (c.limitePerdaCents / 100).toFixed(2).replace('.', ',') : '', cpa: '' }; const set = (p: Partial<typeof e>) => setEdit({ ...edit, [c.id]: { ...e, ...p } });
        return <tr key={c.id}><td><b>{c.nome}</b><div className="small muted">{c.id}</div></td>
          <td><select aria-label="Produto" value={e.product_id} onChange={x => set({ product_id: x.target.value })}>{[...d.products, { id: 'sem-produto', nome: 'Sem produto' }].filter((p, i, a) => a.findIndex(q => q.id === p.id) === i).map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}</select></td>
          <td><input aria-label="Limite de perda" inputMode="decimal" placeholder="pendente" value={e.loss} onChange={x => set({ loss: x.target.value })} /></td>
          <td><input aria-label="CPA de referência" inputMode="decimal" placeholder="sem referência" value={e.cpa} onChange={x => set({ cpa: x.target.value })} /></td>
          <td><Btn sm disabled={!edit[c.id]} onClick={() => save(c.id)}><CheckCircle2 size={13} />Salvar</Btn></td></tr>; })}
    </tbody></table></div></section>;
}

function ProductSettings() {
  const { toast } = useApp();
  const d = realDS();
  const [edit, setEdit] = useState<Record<string, { niche: string; subcategory: string }>>({});
  if (!d || !d.products.length) return null;
  return <section className="panel"><h2>Produtos da Kiwify: nicho e subcategoria</h2>
    <div className="tw" style={{ marginTop: 8 }}><table><thead><tr><th>Produto</th><th>Nicho</th><th>Subcategoria</th><th></th></tr></thead><tbody>
      {d.products.filter(p => p.id !== 'sem-produto').map(p => { const e = edit[p.id] ?? { niche: p.nicho === 'Sem nicho' ? '' : p.nicho, subcategory: p.subcategoria === 'Sem subcategoria' ? '' : p.subcategoria }; return <tr key={p.id}><td>{p.nome}</td>
        <td><input aria-label="Nicho" value={e.niche} placeholder="ex.: Esportes" onChange={x => setEdit({ ...edit, [p.id]: { ...e, niche: x.target.value } })} /></td>
        <td><input aria-label="Subcategoria" value={e.subcategory} placeholder="ex.: Corrida" onChange={x => setEdit({ ...edit, [p.id]: { ...e, subcategory: x.target.value } })} /></td>
        <td><Btn sm disabled={!edit[p.id]} onClick={async () => { try { await api('products', { method: 'PUT', body: JSON.stringify({ id: p.id, ...e }) }); toast('Produto classificado.'); await loadData(); } catch (x: any) { toast(x.message, 'warn'); } }}>Salvar</Btn></td></tr>; })}
    </tbody></table></div></section>;
}

function HermesToken() {
  const { copy, toast } = useApp();
  const [t, setT] = useState('');
  const get = async (rotate = false) => { try { const r = await api('integrations/hermes-token', { method: 'POST', body: JSON.stringify({ rotate }) }); setT(r.token); if (rotate) toast('Novo token gerado. O anterior deixou de funcionar; atualize o Hermes.', 'warn'); } catch (e: any) { toast(e.message, 'warn'); } };
  return <div className="row" style={{ margin: '6px 0' }}>{t ? <><code style={{ overflowWrap: 'anywhere' }}>{t}</code><Btn sm onClick={() => copy(`MATRA_DIGITAL_MCP_TOKEN=${t}`, 'Linha do .env')}><Copy size={13} />Copiar linha do .env</Btn><Btn sm onClick={() => setT('')}>Ocultar</Btn></> : <Btn sm onClick={() => get()}>Mostrar token</Btn>}<Btn sm kind="danger" onClick={() => get(true)}>Gerar novo token</Btn></div>;
}

export function LiveTeam() {
  const s = useServer();
  const { toast } = useApp();
  const [users, setUsers] = useState<(SUser & { last_login?: string })[]>([]);
  const [n, setN] = useState({ name: '', email: '', role: 'conteudo', password: '' });
  const [pw, setPw] = useState('');
  const admin = s.user?.role === 'admin';
  const load = async () => setUsers((await api('users')).users);
  useEffect(() => { void load(); }, []);
  return <>
    <section className="panel"><h2>Minha senha</h2><div className="row" style={{ marginTop: 8 }}><input type="password" aria-label="Nova senha" placeholder="Nova senha (mín. 10)" autoComplete="new-password" value={pw} onChange={e => setPw(e.target.value)} style={{ width: 240 }} />
      <Btn disabled={pw.length < 10} onClick={async () => { try { await api('users', { method: 'PATCH', body: JSON.stringify({ id: s.user!.id, password: pw }) }); setPw(''); toast('Senha alterada.'); } catch (e: any) { toast(e.message, 'warn'); } }}>Trocar senha</Btn></div></section>
    <div className="tw" style={{ marginTop: 14 }}><table><thead><tr><th>Pessoa</th><th>E-mail</th><th>Papel</th><th>Último acesso</th></tr></thead><tbody>{users.map(u => <tr key={u.id}><td>{u.name}</td><td className="small">{u.email}</td>
      <td>{admin ? <select aria-label={`Papel de ${u.name}`} style={{ width: 'auto' }} value={u.role} onChange={async e => { try { await api('users', { method: 'PATCH', body: JSON.stringify({ id: u.id, role: e.target.value }) }); await load(); toast('Papel alterado.'); } catch (x: any) { toast(x.message, 'warn'); } }}><option value="admin">Administração</option><option value="trafego">Tráfego</option><option value="conteudo">Conteúdo</option></select> : u.role}</td>
      <td className="small">{when(u.last_login)}</td></tr>)}</tbody></table></div>
    {admin && <section className="panel" style={{ marginTop: 14 }}><h2>Adicionar pessoa</h2><p className="small muted">Combine a senha inicial pessoalmente; a pessoa troca em “Minha senha”.</p><div className="row" style={{ marginTop: 8 }}>
      <input aria-label="Nome" placeholder="Nome" value={n.name} onChange={e => setN({ ...n, name: e.target.value })} style={{ width: 160 }} />
      <input aria-label="E-mail" type="email" placeholder="E-mail" value={n.email} onChange={e => setN({ ...n, email: e.target.value })} style={{ width: 220 }} />
      <select aria-label="Papel" value={n.role} onChange={e => setN({ ...n, role: e.target.value })} style={{ width: 160 }}><option value="admin">Administração</option><option value="trafego">Tráfego</option><option value="conteudo">Conteúdo</option></select>
      <input aria-label="Senha inicial" type="password" autoComplete="new-password" placeholder="Senha inicial (mín. 10)" value={n.password} onChange={e => setN({ ...n, password: e.target.value })} style={{ width: 200 }} />
      <Btn kind="pri" onClick={async () => { try { await api('users', { method: 'POST', body: JSON.stringify(n) }); setN({ name: '', email: '', role: 'conteudo', password: '' }); await load(); toast('Pessoa adicionada.'); } catch (e: any) { toast(e.message, 'warn'); } }}>Adicionar</Btn></div></section>}
  </>;
}
