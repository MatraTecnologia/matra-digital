// Roteador único (uma Vercel Function). Rotas: /api/<rota>.
import { randomUUID } from 'node:crypto';
import { db, ensureSchema, HttpError, kvGet, kvSet, audit, runSync } from './db';
import { hashPassword, checkPassword, sessionCookie, clearCookie, currentUser, requireUser, bearerOk, safeEq, can, User } from './auth';
import { kiwifyConfigured, syncSales, handleWebhook, registerWebhook } from './kiwify';
import { metaConfigured, metaWriteEnabled, syncInsights, executeAction } from './meta';
import { loadRealInput } from './data';
import { loadScope, setProductScope, setCampaignScope } from './scope';
import { igSync, igLastSync } from './instagram';
import { requireActions, claim, uploadTokens, done, fail, tick, plan, ensureBank, TEMAS, addPauta } from './automation';
import { handleMcp } from './mcp';
import { liveSnapshot, liveStream } from './live';
import { gaConfigured, gaProperties, gaCreds } from './ga4';
import { getSecret, rotateSecret, secretFromEnv } from './secrets';
import { applyCreds, credsStatus, saveCreds } from './creds';
import { testKiwify } from './kiwify';
import { testMeta } from './meta';
import { gaLive, resetGaToken } from './ga4';

const json = (body: unknown, status = 200, headers: Record<string, string> = {}) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers } });
async function body<T = any>(req: Request): Promise<T> { try { return await req.json(); } catch { throw new HttpError(400, 'JSON inválido'); } }
const str = (v: unknown, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const origin = (req: Request) => { const u = new URL(req.url); return `${req.headers.get('x-forwarded-proto') ?? u.protocol.replace(':', '')}://${req.headers.get('x-forwarded-host') ?? u.host}`; };

export async function syncAll(days: { kiwify?: number; meta?: number } = {}) {
  const out: Record<string, unknown> = {};
  if (kiwifyConfigured()) { try { out.kiwify = await runSync('kiwify', () => syncSales(days.kiwify ?? 7)); } catch (e: any) { out.kiwify = { erro: e.message }; } } else out.kiwify = { erro: 'não configurada' };
  if (metaConfigured()) { try { out.meta = await runSync('meta', () => syncInsights(days.meta ?? 7)); } catch (e: any) { out.meta = { erro: e.message }; } } else out.meta = { erro: 'não configurada' };
  return out;
}

type Handler = (req: Request, url: URL) => Promise<Response>;
const routes: Record<string, Handler> = {
  'GET auth/me': async req => {
    const u = await currentUser(req);
    if (u) return json({ user: u });
    const [{ n }] = await db()<{ n: number }>('select count(*)::int as n from users');
    return json({ erro: 'Faça login', needsSetup: n === 0 }, 401);
  },
  'POST auth/setup': async req => {
    const b = await body(req);
    const [{ n }] = await db()<{ n: number }>('select count(*)::int as n from users');
    if (n > 0) throw new HttpError(409, 'O primeiro acesso já foi feito');
    const code = process.env.SETUP_CODE;
    if (!code || !safeEq(code, str(b.code, 200))) throw new HttpError(403, 'Código de primeiro acesso inválido');
    const email = str(b.email).toLowerCase(), name = str(b.name, 80), pw = String(b.password ?? '');
    if (!/^[^@\s]+@[^@\s]+$/.test(email) || name.length < 2 || pw.length < 10) throw new HttpError(400, 'Informe nome, e-mail válido e senha com pelo menos 10 caracteres');
    const id = 'u-' + randomUUID();
    await db()('insert into users (id, email, name, role, pass_hash) values ($1,$2,$3,$4,$5)', [id, email, name, 'admin', hashPassword(pw)]);
    await audit(name, 'Primeiro acesso', email, '', '', 'admin', 'Real');
    return json({ user: { id, email, name, role: 'admin' } }, 200, { 'set-cookie': await sessionCookie(id) });
  },
  'POST auth/login': async req => {
    const b = await body(req);
    const r = await db()<User & { pass_hash: string }>('select id, email, name, role, pass_hash from users where email = $1', [str(b.email).toLowerCase()]);
    const u = r[0];
    if (!u || !checkPassword(String(b.password ?? ''), u.pass_hash)) { await new Promise(res => setTimeout(res, 600)); throw new HttpError(401, 'E-mail ou senha incorretos'); }
    await db()('update users set last_login = now() where id = $1', [u.id]);
    return json({ user: { id: u.id, email: u.email, name: u.name, role: u.role } }, 200, { 'set-cookie': await sessionCookie(u.id) });
  },
  'POST auth/logout': async () => json({ ok: true }, 200, { 'set-cookie': clearCookie() }),
  'GET users': async req => { await requireUser(req); return json({ users: await db()('select id, email, name, role, last_login from users order by created_at') }); },
  'POST users': async req => {
    const me = await requireUser(req, 'configurar'); const b = await body(req);
    const email = str(b.email).toLowerCase(), name = str(b.name, 80), role = ['admin', 'trafego', 'conteudo'].includes(b.role) ? b.role : 'conteudo', pw = String(b.password ?? '');
    if (!/^[^@\s]+@[^@\s]+$/.test(email) || name.length < 2 || pw.length < 10) throw new HttpError(400, 'Nome, e-mail e senha inicial (mín. 10 caracteres)');
    const id = 'u-' + randomUUID();
    await db()('insert into users (id, email, name, role, pass_hash) values ($1,$2,$3,$4,$5)', [id, email, name, role, hashPassword(pw)]).catch(() => { throw new HttpError(409, 'E-mail já cadastrado'); });
    await audit(me.name, 'Adicionar pessoa', email, '', '', role, 'Real');
    return json({ id });
  },
  'PATCH users': async req => {
    const me = await requireUser(req); const b = await body(req);
    if (b.password) {
      if (b.id !== me.id && !can(me, 'configurar')) throw new HttpError(403, 'Sem permissão');
      if (String(b.password).length < 10) throw new HttpError(400, 'Senha com pelo menos 10 caracteres');
      await db()('update users set pass_hash = $2 where id = $1', [b.id, hashPassword(String(b.password))]);
      await audit(me.name, 'Trocar senha', b.id, '', '', '', 'Real');
    }
    if (b.role) {
      if (!can(me, 'configurar')) throw new HttpError(403, 'Sem permissão');
      if (b.id === me.id && b.role !== 'admin') throw new HttpError(400, 'Você não pode remover seu próprio papel de administração');
      const [prev] = await db()<{ role: string }>('select role from users where id = $1', [b.id]);
      await db()('update users set role = $2 where id = $1', [b.id, b.role]);
      await audit(me.name, 'Alterar papel', b.id, '', prev?.role ?? '', b.role, 'Real');
    }
    return json({ ok: true });
  },
  'GET state': async req => { await requireUser(req); const r = await db()('select doc, version, updated_at, updated_by from app_state where id = 1'); return json(r[0] ?? { doc: null, version: 0 }); },
  'PUT state': async req => {
    const me = await requireUser(req); const b = await body(req);
    if (!b.doc || typeof b.version !== 'number') throw new HttpError(400, 'doc e version obrigatórios');
    const raw = JSON.stringify(b.doc); if (raw.length > 4_000_000) throw new HttpError(413, 'Estado grande demais');
    if (b.version === 0) {
      const r = await db()<{ version: number }>('insert into app_state (id, doc, version, updated_by) values (1, $1, 1, $2) on conflict (id) do nothing returning version', [raw, me.name]);
      if (!r.length) throw new HttpError(409, 'Estado já existe');
      return json({ version: 1 });
    }
    const r = await db()<{ version: number }>('update app_state set doc = $1, version = version + 1, updated_at = now(), updated_by = $3 where id = 1 and version = $2 returning version', [raw, b.version, me.name]);
    if (!r.length) throw new HttpError(409, 'Versão desatualizada');
    return json({ version: r[0].version });
  },
  'GET live/stream': async req => { await requireUser(req); return liveStream(req); },
  'GET live': async req => { await requireUser(req); return json(await liveSnapshot(new Date(), { refresh: true })); },
  'GET data': async req => { await requireUser(req); return json(await loadRealInput(120)); },
  'POST sync': async req => {
    const me = await requireUser(req); const b = await body(req).catch(() => ({} as any));
    const out = await syncAll({ kiwify: Math.min(90, Number(b.dias) || 7), meta: Math.min(90, Number(b.dias) || 7) });
    await audit(me.name, 'Sincronizar', 'Kiwify e Meta', '', '', JSON.stringify(out).slice(0, 300), 'Real');
    return json(out);
  },
  'GET cron': async req => {
    if (!(await bearerOk(req, 'CRON_SECRET'))) throw new HttpError(401, 'Não autorizado');
    const out: any = await syncAll({ kiwify: 3, meta: 3 });
    try { out.instagram = await tick(); } catch (e: any) { out.instagramErro = e.message; }
    return json(out);
  },
  'POST webhooks/kiwify': async req => json(await handleWebhook(req)),
  'GET integrations/status': async req => {
    await requireUser(req);
    const [kLast, mLast, wh] = await Promise.all([kvGet('kiwify_last_sync'), kvGet('meta_last_sync'), kvGet('kiwify_webhook')]);
    const [counts] = await db()(`select (select count(*)::int from orders) as pedidos, (select count(*)::int from meta_insights) as insights, (select count(*)::int from order_events where received_at > now() - interval '7 days') as eventos7d, (select count(*)::int from order_events where signature_ok = false and received_at > now() - interval '7 days') as rejeitados7d`);
    const sample = await db()('select order_id, status, net_cents, gross_cents, product_name, created_at from orders order by created_at desc nulls last limit 3');
    const runs = await db()('select source, started_at, finished_at, ok, detail from sync_runs order by id desc limit 8');
    const o = origin(req);
    return json({
      kiwify: { configurada: kiwifyConfigured(), webhookToken: true, webhook: wh, ultima: kLast, unidade: process.env.KIWIFY_AMOUNT_UNIT === 'reais' ? 'reais' : 'centavos', webhookUrl: `${o}/api/webhooks/kiwify` },
      meta: { configurada: metaConfigured(), escrita: metaWriteEnabled(), ultima: mLast, versao: process.env.META_API_VERSION || 'v26.0', contas: (process.env.META_AD_ACCOUNT_IDS ?? '').split(',').filter(Boolean).length },
      ga4: { configurada: gaConfigured(), propriedades: gaProperties(), contaDeServico: gaCreds()?.client_email ?? null },
      hermes: { configurado: true, url: `${o}/api/mcp`, tokenNaVercel: secretFromEnv('HERMES_MCP_TOKEN') },
      cron: !!process.env.CRON_SECRET, contagens: counts, amostra: sample, execucoes: runs,
    });
  },
  'POST integrations/hermes-token': async req => {
    const me = await requireUser(req, 'configurar'); const b = await body(req).catch(() => ({} as any));
    const token = b.rotate ? await rotateSecret('HERMES_MCP_TOKEN') : await getSecret('HERMES_MCP_TOKEN');
    await audit(me.name, b.rotate ? 'Gerar novo token do Hermes' : 'Ver token do Hermes', 'MCP', '', '', '', 'Real');
    return json({ token });
  },
  'GET integrations/credentials': async req => { await requireUser(req, 'configurar'); return json(await credsStatus()); },
  'PUT integrations/credentials': async req => {
    const me = await requireUser(req, 'configurar'); const b = await body(req);
    const changed = await saveCreds(b?.values ?? {}, me.name);
    if (changed.some(k => k.startsWith('KIWIFY'))) await kvSet('kiwify_token', { token: '', exp: 0 });
    if (changed.some(k => k.startsWith('GA4'))) await resetGaToken();
    if (changed.length) await audit(me.name, 'Atualizar credenciais de integração', changed.join(', '), '', '', '', 'Real');
    return json({ alterados: changed, ...(await credsStatus()) });
  },
  'POST integrations/test': async req => {
    const me = await requireUser(req, 'configurar'); const b = await body(req); const alvo = str(b.alvo, 20);
    let r: unknown;
    try {
      if (alvo === 'kiwify') { if (!kiwifyConfigured()) throw new HttpError(400, 'Preencha client_id, client_secret e account_id da Kiwify'); r = await testKiwify(); }
      else if (alvo === 'meta') { if (!metaConfigured()) throw new HttpError(400, 'Preencha o token e as contas de anúncio da Meta'); const contas = await testMeta(); if (contas.every(c => c.erro)) throw new HttpError(502, contas[0]?.erro ?? 'Meta recusou'); r = { contas }; }
      else if (alvo === 'ga4') { if (!gaConfigured()) throw new HttpError(400, 'Envie o arquivo .json da conta de serviço e o ID da propriedade'); await resetGaToken(); const g = await gaLive(fetch); if (g.errors.length && !g.activeUsers) throw new HttpError(502, g.errors[0]); r = { visitantesAgora: g.activeUsers, propriedades: g.properties, avisos: g.errors }; }
      else if (alvo === 'elevenlabs') {
        if (!process.env.ELEVENLABS_API_KEY) throw new HttpError(400, 'Cole a chave de API do ElevenLabs');
        const x = await fetch('https://api.elevenlabs.io/v1/user/subscription', { headers: { 'xi-api-key': process.env.ELEVENLABS_API_KEY } });
        const j: any = await x.json().catch(() => ({}));
        if (!x.ok) throw new HttpError(502, `ElevenLabs recusou a chave (${j?.detail?.message ?? x.status})`);
        r = { plano: j.tier, restantes: (j.character_limit ?? 0) - (j.character_count ?? 0) };
      }
      else throw new HttpError(400, 'Alvo inválido');
      await audit(me.name, `Testar conexão ${alvo}`, alvo, '', '', '', 'OK');
      return json({ ok: true, ...(r as object) });
    } catch (e: any) { await audit(me.name, `Testar conexão ${alvo}`, alvo, '', '', '', 'Falhou'); throw e; }
  },
  'POST integrations/kiwify/webhook': async req => { const me = await requireUser(req, 'configurar'); return json(await registerWebhook(origin(req), me.name)); },
  'PUT campaign-settings': async req => {
    const me = await requireUser(req, 'propor-midia'); const b = await body(req);
    const cid = str(b.campaign_id, 64); if (!cid) throw new HttpError(400, 'campaign_id obrigatório');
    const n = (v: unknown) => (v === null || v === '' || v === undefined ? null : Math.max(0, Math.round(Number(v))));
    await db()(`insert into campaign_settings (campaign_id, product_id, loss_limit_cents, cpa_ref_cents, updated_by) values ($1,$2,$3,$4,$5)
      on conflict (campaign_id) do update set product_id = excluded.product_id, loss_limit_cents = excluded.loss_limit_cents, cpa_ref_cents = excluded.cpa_ref_cents, updated_by = excluded.updated_by, updated_at = now()`, [cid, str(b.product_id, 64) || null, n(b.loss_limit_cents), n(b.cpa_ref_cents), me.name]);
    await audit(me.name, 'Configurar campanha', cid, '', '', JSON.stringify(b).slice(0, 300), 'Real');
    return json({ ok: true });
  },
  'PUT products': async req => {
    const me = await requireUser(req, 'configurar'); const b = await body(req);
    await db()('update products set niche = $2, subcategory = $3, updated_at = now() where id = $1', [str(b.id, 64), str(b.niche, 80) || null, str(b.subcategory, 80) || null]);
    await audit(me.name, 'Classificar produto', str(b.id, 64), '', '', `${b.niche}/${b.subcategory}`, 'Real');
    return json({ ok: true });
  },
  'GET instagram/accounts': async req => {
    await requireUser(req);
    const contas = await db()('select id, username, name, page_name, followers, posts, picture, connected, automacao, horarios, tema, voice_id, updated_at from ig_accounts order by connected desc, username');
    return json({ contas, ultimaSync: await igLastSync() });
  },
  'POST instagram/sync': async req => {
    const me = await requireUser(req, 'configurar');
    const d = await igSync();
    await audit(me.name, 'Instagram: sincronizar contas', `${d.contas.length} conta(s)`, '', '', JSON.stringify({ faltam: d.faltam, erro: d.erro }).slice(0, 300), 'Real');
    return json({ contas: d.contas.length, faltam: d.faltam, permissoes: d.permissoes, erro: d.erro, permErro: d.permErro, nomes: d.contas.map(c => '@' + c.username) });
  },
  // ---- automação do Instagram (GitHub Actions, autenticado por OIDC) ----
  'POST automation/claim': async req => { await requireActions(req); return json(await claim()); },
  'POST automation/upload': async req => { await requireActions(req); const b = await body(req); return json(await uploadTokens(str(b.id, 80))); },
  'POST automation/done': async req => { await requireActions(req); const b = await body(req); return json(await done(str(b.id, 80), str(b.videoUrl, 500), str(b.capaUrl, 500))); },
  'POST automation/fail': async req => { await requireActions(req); const b = await body(req); return json(await fail(str(b.id, 80), str(b.erro, 500))); },
  'POST automation/tick': async req => { await requireActions(req); return json(await tick()); },
  'POST automation/pending': async req => {
    await requireActions(req);
    const r = await db()(`select count(*)::int as n from ig_posts p join ig_accounts a on a.id = p.account_id where p.status = 'fila' and a.automacao and p.agendado_para <= now() + interval '26 hours'`);
    return json({ pendentes: process.env.ELEVENLABS_API_KEY ? r[0].n : 0 });
  },
  // ---- Instagram no painel ----
  'GET instagram/posts': async req => {
    await requireUser(req);
    const posts = await db()(`select p.id, p.account_id, a.username, p.titulo, p.legenda, p.agendado_para, p.status, p.video_url, p.capa_url, p.permalink, p.erro, p.tentativas, p.publicado_em
      from ig_posts p join ig_accounts a on a.id = p.account_id where p.agendado_para > now() - interval '7 days' order by p.agendado_para limit 200`);
    await ensureBank();
    const pautas = await db()(`select account_id as tema, count(*) filter (where usada_em is null)::int as livres, count(*)::int as total from ig_pautas group by account_id`);
    return json({ posts, pautas, pausado: !!(await kvGet<any>('ig_pausa'))?.pausado, ultimaRodada: await kvGet('ig_last_tick'), alerta: await kvGet('ig_alerta_pautas'), elevenlabs: !!process.env.ELEVENLABS_API_KEY, blob: !!process.env.BLOB_READ_WRITE_TOKEN });
  },
  'PUT instagram/account': async req => {
    const me = await requireUser(req, 'configurar'); const b = await body(req); const id = str(b.id, 40);
    const cur = (await db()('select * from ig_accounts where id = $1', [id]))[0];
    if (!cur) throw new HttpError(404, 'Conta não encontrada');
    const horarios = Array.isArray(b.horarios) ? [...new Set(b.horarios.map((h: any) => String(h)).filter((h: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(h)))].sort().slice(0, 6) : cur.horarios;
    const nicho = b.nicho === undefined ? cur.tema?.nicho ?? null : (TEMAS as readonly string[]).includes(b.nicho) ? b.nicho : null;
    const voice = b.voiceId === undefined ? cur.voice_id : (str(b.voiceId, 40) || null);
    const automacao = typeof b.automacao === 'boolean' ? b.automacao : cur.automacao;
    if (automacao && !nicho) throw new HttpError(400, 'Escolha o nicho das pautas antes de ligar a automação');
    await db()('update ig_accounts set automacao = $2, horarios = $3, tema = $4, voice_id = $5, updated_at = now() where id = $1', [id, automacao, horarios, JSON.stringify({ ...(cur.tema ?? {}), nicho }), voice]);
    await audit(me.name, 'Instagram: configurar conta', '@' + cur.username, '', JSON.stringify({ automacao: cur.automacao, horarios: cur.horarios, nicho: cur.tema?.nicho ?? null }), JSON.stringify({ automacao, horarios, nicho }), 'Real');
    if (automacao) await plan();
    return json({ ok: true });
  },
  'PUT instagram/pause': async req => {
    const me = await requireUser(req, 'configurar'); const b = await body(req);
    await kvSet('ig_pausa', { pausado: !!b.pausado, por: me.name, at: new Date().toISOString() });
    await audit(me.name, b.pausado ? 'Instagram: pausar publicações' : 'Instagram: retomar publicações', 'Todas as contas', '', '', '', 'Real');
    return json({ ok: true });
  },
  'POST instagram/post-action': async req => {
    const me = await requireUser(req, 'configurar'); const b = await body(req); const id = str(b.id, 80); const acao = str(b.acao, 20);
    const sql: Record<string, string> = {
      pular: `update ig_posts set status = 'cancelado', updated_at = now() where id = $1 and status in ('fila', 'pronto', 'erro') returning id`,
      refazer: `update ig_posts set status = 'fila', tentativas = 0, erro = null, video_url = null, capa_url = null, container_id = null, updated_at = now() where id = $1 and status in ('pronto', 'erro', 'cancelado') returning id`,
      agora: `update ig_posts set agendado_para = now(), updated_at = now() where id = $1 and status in ('fila', 'pronto') returning id`,
    };
    if (!sql[acao]) throw new HttpError(400, 'Ação inválida');
    const r = await db()(sql[acao], [id]);
    if (!r.length) throw new HttpError(409, 'O post não está num estado que permita essa ação');
    await audit(me.name, `Instagram: ${acao}`, id, '', '', '', 'Real');
    return json({ ok: true });
  },
  'POST instagram/pauta': async req => {
    const me = await requireUser(req, 'configurar'); const b = await body(req);
    return json(await addPauta(b, me.name));
  },
  'GET scope': async req => { await requireUser(req); const sc = await loadScope(); return json({ produtos: sc.produtos, campanhas: sc.campanhas }); },
  'PUT scope/product': async req => {
    const me = await requireUser(req, 'configurar'); const b = await body(req); const id = str(b.id, 64);
    const incluido = b.incluido === null ? null : typeof b.incluido === 'boolean' ? b.incluido : undefined;
    const operacao = b.operacao === undefined ? undefined : str(b.operacao, 60) || null;
    if (!(await setProductScope(id, { incluido, operacao }))) throw new HttpError(404, 'Produto não encontrado');
    await kvSet('scope_rev', { at: Date.now() });
    await audit(me.name, 'Escopo: produto', id, '', '', JSON.stringify({ incluido, operacao }), 'Real');
    return json({ ok: true });
  },
  'PUT scope/campaign': async req => {
    const me = await requireUser(req, 'configurar'); const b = await body(req); const id = str(b.id, 64);
    if (!/^\d{1,40}$/.test(id)) throw new HttpError(400, 'Campanha inválida');
    const incluido = b.incluido === null ? null : typeof b.incluido === 'boolean' ? b.incluido : undefined;
    const produtoId = b.produtoId === undefined ? undefined : str(b.produtoId, 64) || null;
    await setCampaignScope(id, { incluido, produtoId }, me.name);
    await kvSet('scope_rev', { at: Date.now() });
    await audit(me.name, 'Escopo: campanha', id, '', '', JSON.stringify({ incluido, produtoId }), 'Real');
    return json({ ok: true });
  },
  'POST actions': async req => { const me = await requireUser(req, 'propor-midia'); return json(await proposeAction(await body(req), me.name)); },
  'POST actions/decide': async req => {
    const me = await requireUser(req, 'aprovar-midia'); const b = await body(req);
    const [a] = await db()('select * from actions where id = $1', [str(b.id, 64)]);
    if (!a) throw new HttpError(404, 'Ação não encontrada');
    if (a.status !== 'proposta') throw new HttpError(409, `Ação já está ${a.status}`);
    if (b.decision === 'rejeitar') { await db()("update actions set status = 'rejeitada', approved_by = $2, result = $3, updated_at = now() where id = $1", [a.id, me.name, str(b.note, 500)]); await audit(me.name, 'Rejeitar ação', a.target_name ?? a.target_id, str(b.note, 500), 'proposta', 'rejeitada', 'Nenhum'); return json({ status: 'rejeitada' }); }
    const lock = await db()("update actions set status = 'executando', approved_by = $2, updated_at = now() where id = $1 and status = 'proposta' returning id", [a.id, me.name]);
    if (!lock.length) throw new HttpError(409, 'Ação já em processamento');
    try {
      const r = await executeAction(a, me.name);
      const st = r.executada ? 'executada' : 'aprovada';
      await db()('update actions set status = $2, result = $3, updated_at = now() where id = $1', [a.id, st, r.resultado]);
      await audit(me.name, 'Aprovar ação', a.target_name ?? a.target_id, str(b.note, 500), 'proposta', st, r.resultado);
      return json({ status: st, resultado: r.resultado });
    } catch (e: any) {
      await db()("update actions set status = 'falhou', result = $2, updated_at = now() where id = $1", [a.id, String(e.message).slice(0, 500)]);
      throw e;
    }
  },
  'POST hermes-recs/decide': async req => {
    const me = await requireUser(req, 'aprovar-midia'); const b = await body(req);
    const st = ['aprovada', 'rejeitada', 'adiada'].includes(b.status) ? b.status : null; if (!st) throw new HttpError(400, 'status inválido');
    await db()('update hermes_recs set status = $2, decided_by = $3, decided_at = now(), decision_note = $4 where id = $1', [str(b.id, 64), st, me.name, str(b.note, 500)]);
    await audit(me.name, `Recomendação do Hermes ${st}`, str(b.id, 64), str(b.note, 500), 'aberta', st, 'Registro');
    return json({ ok: true });
  },
  'GET hermes-feed': async req => {
    await requireUser(req);
    return json({ recs: await db()("select * from hermes_recs order by created_at desc limit 100"), actions: await db()('select * from actions order by created_at desc limit 100') });
  },
  'GET audit': async req => { await requireUser(req); return json({ audit: await db()('select * from audit order by id desc limit 300') }); },
  'POST mcp': async req => handleMcp(req),
  'GET mcp': async () => new Response(null, { status: 405, headers: { allow: 'POST' } }),
  'DELETE mcp': async () => new Response(null, { status: 405, headers: { allow: 'POST' } }),
};

export async function proposeAction(b: any, author: string) {
  const kind = ['pausar', 'ativar', 'verba'].includes(b.kind) ? b.kind : null;
  const target = str(b.target_id, 64);
  if (!kind || !target) throw new HttpError(400, 'kind (pausar|ativar|verba) e target_id obrigatórios');
  const payload = kind === 'verba' ? { daily_budget_cents: Math.round(Number(b.daily_budget_cents)) } : {};
  if (kind === 'verba' && !(payload.daily_budget_cents! > 0)) throw new HttpError(400, 'daily_budget_cents inválido');
  const key = `${kind}:${target}:${payload.daily_budget_cents ?? ''}`;
  const open = await db()("select id, status from actions where key = $1", [key]);
  if (open[0] && ['proposta', 'executando'].includes(open[0].status)) return { id: open[0].id, duplicado: true, status: open[0].status };
  const id = 'act-' + randomUUID();
  const k = open[0] ? `${key}#${Date.now()}` : key;
  await db()('insert into actions (id, key, kind, target_id, target_name, payload, reason, requested_by) values ($1,$2,$3,$4,$5,$6,$7,$8)', [id, k, kind, target, str(b.target_name, 200) || target, JSON.stringify(payload), str(b.reason, 500), author]);
  await audit(author, `Propor ${kind}`, str(b.target_name, 200) || target, str(b.reason, 500), '', JSON.stringify(payload), 'Aguardando aprovação');
  return { id, duplicado: false, status: 'proposta' };
}

export async function handle(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const route = (url.searchParams.get('route') ?? url.pathname.replace(/^\/api\/?/, '')).replace(/\/+$/, '');
  const h = routes[`${req.method} ${route}`];
  if (!h) return json({ erro: 'Rota não encontrada' }, 404);
  try { await ensureSchema(); await applyCreds(); return await h(req, url); }
  catch (e: any) {
    const status = e instanceof HttpError ? e.status : 500;
    if (status >= 500) console.error('[api]', route, e);
    return json({ erro: status >= 500 && !(e instanceof HttpError) ? 'Erro interno' : e.message }, status);
  }
}
