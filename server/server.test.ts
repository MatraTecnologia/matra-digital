// Testes de integração do backend com Postgres em memória (PGlite).
import { describe, it, expect, beforeAll } from 'vitest';
import { PGlite } from '@electric-sql/pglite';
import { createHmac } from 'node:crypto';
import { setDriver, db } from './db';
import { handle } from './router';
import { buildReal } from '../src/data/dataset';
import { loadRealInput } from './data';

const ORIGIN = 'https://matra.test';
let cookie = '';
const call = async (method: string, path: string, body?: unknown, headers: Record<string, string> = {}) => {
  const r = await handle(new Request(`${ORIGIN}/api/index?route=${path.split('?')[0]}${path.includes('?') ? '&' + path.split('?')[1] : ''}`, { method, headers: { 'content-type': 'application/json', cookie, ...headers }, body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body) }));
  const sc = r.headers.get('set-cookie'); if (sc) cookie = sc.split(';')[0];
  const text = await r.text();
  return { status: r.status, body: text ? JSON.parse(text) : null };
};

beforeAll(async () => {
  const pg = new PGlite();
  setDriver(async (text, params = []) => (await pg.query(text, params as any[])).rows as any[]);
  Object.assign(process.env, { SESSION_SECRET: 'x'.repeat(40), SETUP_CODE: 'codigo-de-teste-123', KIWIFY_WEBHOOK_TOKEN: 'kiwify-token-de-teste', HERMES_MCP_TOKEN: 'h'.repeat(32), CRON_SECRET: 'c'.repeat(32) });
});

describe('Backend Matra Digital', () => {
  it('primeiro acesso exige código e cria administrador; login e sessão', async () => {
    expect((await call('GET', 'auth/me')).body.needsSetup).toBe(true);
    expect((await call('POST', 'auth/setup', { code: 'errado', name: 'Jeremias', email: 'j@matra.test', password: 'senha-forte-123' })).status).toBe(403);
    const ok = await call('POST', 'auth/setup', { code: 'codigo-de-teste-123', name: 'Jeremias', email: 'j@matra.test', password: 'senha-forte-123' });
    expect(ok.status).toBe(200); expect(cookie).toMatch(/^md_session=/);
    expect((await call('POST', 'auth/setup', { code: 'codigo-de-teste-123', name: 'X', email: 'x@matra.test', password: 'senha-forte-123' })).status).toBe(409);
    expect((await call('GET', 'auth/me')).body.user.role).toBe('admin');
    await call('POST', 'users', { name: 'Ryan', email: 'r@matra.test', role: 'trafego', password: 'senha-do-ryan-1' });
    const saved = cookie; cookie = '';
    expect((await call('GET', 'state')).status).toBe(401);
    expect((await call('POST', 'auth/login', { email: 'r@matra.test', password: 'errada-errada' })).status).toBe(401);
    expect((await call('POST', 'auth/login', { email: 'r@matra.test', password: 'senha-do-ryan-1' })).status).toBe(200);
    expect((await call('POST', 'users', { name: 'Z', email: 'z@matra.test', password: 'senha-forte-123' })).status).toBe(403);
    cookie = saved;
  });
  it('estado compartilhado com controle de versão', async () => {
    expect((await call('PUT', 'state', { doc: { v: 1, a: 1 }, version: 0 })).body.version).toBe(1);
    expect((await call('PUT', 'state', { doc: { v: 1, a: 2 }, version: 1 })).body.version).toBe(2);
    expect((await call('PUT', 'state', { doc: { v: 1, a: 3 }, version: 1 })).status).toBe(409);
    expect((await call('GET', 'state')).body.doc.a).toBe(2);
  });
  it('webhook da Kiwify: assinatura HMAC-SHA1, pedido único e estorno', async () => {
    const send = async (obj: any, token = 'kiwify-token-de-teste') => { const raw = JSON.stringify(obj); const sig = createHmac('sha1', token).update(raw).digest('hex'); return call('POST', `webhooks/kiwify?signature=${sig}`, raw); };
    const base = { order_id: 'K1', order_status: 'paid', webhook_event_type: 'order_approved', payment_method: 'pix', created_at: '2026-12-10 10:00:00', approved_date: '2026-12-10 10:01:00', Product: { product_id: 'p-run', product_name: 'Run5K' }, Commissions: { charge_amount: 2990, my_commission: 2391 }, TrackingParameters: { utm_source: 'FB', utm_content: 'ad1' }, Customer: { email: 'comprador@exemplo.com', full_name: 'Fulano' } };
    expect((await send(base, 'token-errado')).status).toBe(401);
    expect((await send(base)).status).toBe(200);
    expect((await send(base)).status).toBe(200);
    await send({ ...base, order_id: 'K2', TrackingParameters: { utm_source: 'instagram' } });
    await send({ ...base, order_id: 'K3', TrackingParameters: {} });
    await send({ ...base, order_id: 'K4', order_status: 'refunded', webhook_event_type: 'order_refunded' });
    const rows = await db()('select order_id, status, net_cents, gross_cents, raw from orders order by order_id');
    expect(rows.map((r: any) => r.order_id)).toEqual(['K1', 'K2', 'K3', 'K4']);
    expect(rows[0].net_cents).toBe(2391); expect(rows[0].gross_cents).toBe(2990);
    expect(JSON.stringify(rows[0].raw)).not.toContain('comprador@exemplo.com');
    const ev = await db()('select count(*)::int as n from order_events where signature_ok = false'); expect(ev[0].n).toBe(1);
  });
  it('base real: atribuição pela UTM do anúncio, orgânico e sem origem, sem duplicar', async () => {
    await db()(`insert into meta_insights (date, ad_id, campaign_id, campaign_name, adset_id, adset_name, ad_name, spend_cents, impressions, link_clicks, landing_views, initiated) values ('2026-12-10','ad1','c1','INFO - RUN5KM | Aberto','s1','Aberto','A1', 1500, 1000, 40, 30, 5)`);
    const inp = await loadRealInput(400);
    const d = buildReal({ ...inp, today: '2026-12-15' });
    const byId = Object.fromEntries(d.events.map(e => [e.orderId, e]));
    expect(byId.K1.claims[0].campaignId).toBe('c1'); expect(byId.K2.organicPageId).toBe('org-instagram'); expect(byId.K3.claims.length).toBe(0); expect(byId.K3.organicPageId).toBeUndefined();
    expect(byId.K4.status).toBe('reembolsado'); expect(d.campaigns[0].productId).toBe('p-run'); expect(d.spend[0].cents).toBe(1500);
  });
  it('escopo da operação: só produtos e campanhas da Matra Digital, com ajuste manual auditado', async () => {
    await db()(`insert into orders (order_id, status, product_id, product_name, created_at, approved_at, net_cents, gross_cents, source) values ('S1','paid','p-spot','SpotForm Mensal', now(), now(), 9000, 9700, 'api'), ('I1','paid','p-iron','Ironman explicado', now(), now(), 2400, 2990, 'api')`);
    await db()(`insert into products (id, name) values ('p-spot','SpotForm Mensal'), ('p-iron','Ironman explicado') on conflict do nothing`);
    await db()(`insert into meta_insights (date, ad_id, campaign_id, campaign_name, adset_id, adset_name, ad_name, spend_cents) values (current_date,'ad9','c9','[SPOTFORM - QUIZZ] [CAMP. VENDA]','s9','x','A9', 5000), (current_date,'ad8','c8','INFO - IRON MAN | Brasil','s8','y','A8', 700)`);
    (await import('./scope')).invalidateScope();
    let inp = await loadRealInput(400);
    expect(inp.orders.map(o => o.order_id)).not.toContain('S1'); expect(inp.orders.map(o => o.order_id)).toContain('I1');
    expect(inp.insights.map(i => i.campaign_id)).toEqual(expect.arrayContaining(['c1', 'c8'])); expect(inp.insights.map(i => i.campaign_id)).not.toContain('c9');
    expect(inp.settings.find(s => s.campaign_id === 'c8')?.product_id).toBe('p-iron');
    const live = (await call('GET', 'live')).body; expect(live.meta.gastoHoje).toBe(700);
    const sc = (await call('GET', 'scope')).body;
    expect(sc.produtos.find((p: any) => p.id === 'p-iron')).toMatchObject({ incluido: true, operacao: 'Ironman', auto: true });
    expect(sc.campanhas.find((c: any) => c.id === 'c9').incluido).toBe(false);
    expect((await call('PUT', 'scope/product', { id: 'p-spot', incluido: true, operacao: 'SpotForm' })).status).toBe(200);
    expect((await call('PUT', 'scope/campaign', { id: 'c9', incluido: true })).status).toBe(400);
    await (await import('./scope')).invalidateScope();
    inp = await loadRealInput(400); expect(inp.orders.map(o => o.order_id)).toContain('S1');
    await call('PUT', 'scope/product', { id: 'p-spot', incluido: null, operacao: null });
    const au = await db()(`select count(*)::int as n from audit where action like 'Escopo%'`); expect(au[0].n).toBe(2);
  });
  it('MCP do Hermes: autenticação, initialize, ferramentas e propostas que exigem aprovação', async () => {
    const H = { authorization: 'Bearer ' + 'h'.repeat(32) };
    expect((await call('POST', 'mcp', { jsonrpc: '2.0', id: 1, method: 'tools/list' })).status).toBe(401);
    const init = await call('POST', 'mcp', { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'hermes', version: '1' } } }, H);
    expect(init.body.result.protocolVersion).toBe('2025-03-26');
    expect((await call('POST', 'mcp', { jsonrpc: '2.0', method: 'notifications/initialized' }, H)).status).toBe(202);
    const list = await call('POST', 'mcp', { jsonrpc: '2.0', id: 2, method: 'tools/list' }, H);
    expect(list.body.result.tools.map((t: any) => t.name)).toContain('propor_acao');
    const res = await call('POST', 'mcp', { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'resumo_operacao', arguments: { dias: 30 } } }, H);
    expect(res.body.result.isError).toBe(false);
    const p1 = await call('POST', 'mcp', { jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'propor_acao', arguments: { tipo: 'pausar', alvo_id: 'ad1', motivo: 'Perda em 7 dias' } } }, H);
    const p2 = await call('POST', 'mcp', { jsonrpc: '2.0', id: 5, method: 'tools/call', params: { name: 'propor_acao', arguments: { tipo: 'pausar', alvo_id: 'ad1', motivo: 'Perda em 7 dias' } } }, H);
    expect(p2.body.result.structuredContent.duplicado).toBe(true);
    const id = p1.body.result.structuredContent.id;
    const dec = await call('POST', 'actions/decide', { id, decision: 'aprovar' });
    expect(dec.body.status).toBe('aprovada'); expect(dec.body.resultado).toMatch(/desativada/);
    expect((await call('POST', 'actions/decide', { id, decision: 'aprovar' })).status).toBe(409);
    const rec = await call('POST', 'mcp', { jsonrpc: '2.0', id: 6, method: 'tools/call', params: { name: 'registrar_recomendacao', arguments: { titulo: 'Teste', severidade: 'media', evidencias: ['ROAS 0,8x'], acao: 'Revisar' } } }, H);
    expect(rec.body.result.structuredContent.status).toBe('aberta');
  });
  it('cron exige CRON_SECRET', async () => {
    expect((await call('GET', 'cron')).status).toBe(401);
    expect((await call('GET', 'cron', undefined, { authorization: 'Bearer ' + 'c'.repeat(32) })).status).toBe(200);
  });
  it('painel ao vivo exige sessão e responde sem GA4 configurado', async () => {
    const r = await call('GET', 'live'); expect(r.status).toBe(200);
    expect(r.body.ga.configurado).toBe(false); expect(typeof r.body.kiwify.liquido).toBe('number');
    const saved = cookie; cookie = ''; expect((await call('GET', 'live')).status).toBe(401); cookie = saved;
  });
  it('credenciais pelo painel: só admin, validadas, cifradas, mascaradas e aplicadas ao servidor', async () => {
    const pk = '-----BEGIN PRIVATE KEY-----\nabc\n-----END PRIVATE KEY-----\n';
    expect((await call('PUT', 'integrations/credentials', { values: { META_AD_ACCOUNT_IDS: 'act_12' } })).status).toBe(400);
    expect((await call('PUT', 'integrations/credentials', { values: { GA4_SERVICE_ACCOUNT_JSON: '{"type":"user"}' } })).status).toBe(400);
    expect((await call('PUT', 'integrations/credentials', { values: { QUALQUER: 'x' } })).status).toBe(400);
    const r = await call('PUT', 'integrations/credentials', { values: { KIWIFY_CLIENT_ID: 'cli-123456', KIWIFY_CLIENT_SECRET: 'segredo-muito-secreto-9876', KIWIFY_ACCOUNT_ID: 'acc-777777', META_AD_ACCOUNT_IDS: 'act_123456789, 987654321', GA4_PROPERTY_IDS: '570219236', GA4_SERVICE_ACCOUNT_JSON: JSON.stringify({ type: 'service_account', client_email: 'x@p.iam.gserviceaccount.com', private_key: pk, extra: 'fora' }) } });
    expect(r.status).toBe(200);
    expect(r.body.campos.KIWIFY_CLIENT_SECRET).toEqual({ origem: 'painel', valor: '••••9876' });
    expect(r.body.campos.META_AD_ACCOUNT_IDS.valor).toBe('123456789,987654321');
    expect(r.body.campos.GA4_SERVICE_ACCOUNT_JSON.valor).toBe('arquivo JSON guardado');
    expect(JSON.stringify(r.body)).not.toContain('segredo-muito-secreto');
    expect(process.env.KIWIFY_CLIENT_SECRET).toBe('segredo-muito-secreto-9876');
    expect(JSON.parse(process.env.GA4_SERVICE_ACCOUNT_JSON!)).not.toHaveProperty('extra');
    const [row] = await db()("select v from kv where k = 'integration_creds'");
    expect(JSON.stringify(row)).not.toContain('segredo-muito-secreto');
    const st = await call('GET', 'integrations/status'); expect(st.body.kiwify.configurada).toBe(true); expect(st.body.ga4.propriedades).toEqual(['570219236']);
    await call('PUT', 'integrations/credentials', { values: { KIWIFY_CLIENT_SECRET: null } });
    expect(process.env.KIWIFY_CLIENT_SECRET).toBeUndefined();
    expect((await call('POST', 'integrations/test', { alvo: 'kiwify' })).status).toBe(400);
    const saved = cookie; cookie = '';
    await call('POST', 'auth/login', { email: 'r@matra.test', password: 'senha-do-ryan-1' });
    expect((await call('GET', 'integrations/credentials')).status).toBe(403);
    expect((await call('PUT', 'integrations/credentials', { values: { KIWIFY_ACCOUNT_ID: 'acc-x' } })).status).toBe(403);
    cookie = saved;
  });
  it('fluxo ao vivo (SSE) envia o painel e exige sessão', async () => {
    const r = await handle(new Request(`${ORIGIN}/api/index?route=live/stream`, { headers: { cookie } }));
    expect(r.headers.get('content-type')).toContain('text/event-stream');
    const reader = r.body!.getReader(); let txt = '';
    while (!txt.includes('event: snapshot')) { const { value, done } = await reader.read(); if (done) break; txt += new TextDecoder().decode(value); }
    await reader.cancel();
    expect(txt).toContain('retry: 1000');
    const data = JSON.parse(txt.split('event: snapshot\ndata: ')[1].split('\n')[0]);
    expect(data.kiwify).toHaveProperty('liquido');
    const saved = cookie; cookie = '';
    expect((await call('GET', 'live/stream')).status).toBe(401);
    cookie = saved;
  });
});
