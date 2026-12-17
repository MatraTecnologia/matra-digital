// Painel ao vivo: geocodificação, autenticação do GA4, agregação do tempo real e instantâneo do dia.
import { describe, it, expect, beforeAll, afterEach } from 'vitest';
import { PGlite } from '@electric-sql/pglite';
import { generateKeyPairSync, createVerify } from 'node:crypto';
import { setDriver, ensureSchema, db } from './db';
import { geocode, geocodeBuyer, buyerCountry } from './geo';
import { signJwt, gaLive } from './ga4';
import { liveSnapshot, spDayStart, channelOf } from './live';
import { invalidateScope } from './scope';
import { normalizeSale, upsertOrder } from './kiwify';
import { simulateLive, conversion } from '../src/lib/live';

const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const PEM = privateKey.export({ type: 'pkcs8', format: 'pem' }).toString();
const near = (a: number, b: number) => Math.abs(a - b) < 0.2;

beforeAll(async () => {
  const pg = new PGlite();
  setDriver(async (text, params = []) => (await pg.query(text, params as any[])).rows as any[]);
  await ensureSchema();
});
afterEach(() => { delete process.env.GA4_PROPERTY_IDS; delete process.env.GA4_SERVICE_ACCOUNT_JSON; });

describe('Geocodificação local', () => {
  it('acha cidades com e sem acento e cai no país quando não reconhece', () => {
    const l = geocode('BR', 'Londrina')!; expect(near(l.lat, -23.31) && near(l.lon, -51.16)).toBe(true); expect(l.precision).toBe('cidade');
    expect(geocode('BR', 'Sao Paulo')!.precision).toBe('cidade');
    expect(geocode('PT', 'Lisbon')!.precision).toBe('cidade');
    expect(geocode('BR', '(not set)')!.precision).toBe('pais');
    expect(geocode('BR', 'Cidadezinha Inventada')!.precision).toBe('pais');
    expect(geocode('ZZ', 'Qualquer')).toBeNull();
  });
  it('comprador: país por código, nome ou UF; sem cidade, capital do estado', () => {
    expect(buyerCountry('Brasil', null)).toBe('BR'); expect(buyerCountry(null, 'pr')).toBe('BR'); expect(buyerCountry('pt', null)).toBe('PT'); expect(buyerCountry(null, null)).toBeNull();
    const c = geocodeBuyer('Cidadezinha Inventada', 'PR', null)!; expect(near(c.lat, -25.43) && near(c.lon, -49.27)).toBe(true);
    expect(geocodeBuyer('Maringá', 'PR', 'BR')!.precision).toBe('cidade');
  });
});

describe('Google Analytics 4', () => {
  it('assina o JWT da conta de serviço em RS256', () => {
    const jwt = signJwt({ client_email: 'leitor@projeto.iam.gserviceaccount.com', private_key: PEM }, 1_800_000_000);
    const [h, c, sig] = jwt.split('.');
    expect(JSON.parse(Buffer.from(h, 'base64url').toString())).toEqual({ alg: 'RS256', typ: 'JWT' });
    const claim = JSON.parse(Buffer.from(c, 'base64url').toString());
    expect(claim).toMatchObject({ iss: 'leitor@projeto.iam.gserviceaccount.com', scope: 'https://www.googleapis.com/auth/analytics.readonly', aud: 'https://oauth2.googleapis.com/token', iat: 1_800_000_000, exp: 1_800_003_600 });
    expect(createVerify('RSA-SHA256').update(`${h}.${c}`).verify(publicKey, Buffer.from(sig, 'base64url'))).toBe(true);
  });

  it('consolida tempo real de duas propriedades, com mapa, minutos, eventos e sessões do dia', async () => {
    process.env.GA4_PROPERTY_IDS = '111, properties/222, inválida';
    process.env.GA4_SERVICE_ACCOUNT_JSON = Buffer.from(JSON.stringify({ client_email: 'leitor@p.iam.gserviceaccount.com', private_key: PEM })).toString('base64');
    const calls: { url: string; body: any; auth: string | null }[] = [];
    const row = (d: string[], m: number[]) => ({ dimensionValues: d.map(value => ({ value })), metricValues: m.map(n => ({ value: String(n) })) });
    const f = (async (url: string, init: any) => {
      if (url.includes('oauth2')) return new Response(JSON.stringify({ access_token: 'tok-1', expires_in: 3599 }));
      const body = JSON.parse(init.body); const prop = url.match(/properties\/(\d+)/)![1]; calls.push({ url, body, auth: init.headers.authorization });
      const dims = body.dimensions.map((d: any) => d.name).join(',');
      const k = prop === '111' ? 1 : 2;
      if (dims === 'countryId,country,city,deviceCategory') return new Response(JSON.stringify({ rows: [row(['BR', 'Brazil', 'Londrina', 'mobile'], [3 * k]), row(['BR', 'Brazil', '(not set)', 'desktop'], [1]), row(['PT', 'Portugal', 'Lisbon', 'mobile'], [1])], totals: [{ dimensionValues: [], metricValues: [{ value: String(3 * k + 2) }] }] }));
      if (dims === 'minutesAgo') return new Response(JSON.stringify({ rows: [row(['00'], [2]), row(['05'], [k])] }));
      if (dims === 'eventName') return new Response(JSON.stringify({ rows: [row(['page_view'], [10]), row(['begin_checkout'], [2]), row(['scroll'], [9])] }));
      if (dims === 'unifiedScreenName') return new Response(JSON.stringify({ rows: [row(['Página de vendas'], [4])] }));
      if (dims === 'sessionSourceMedium') return new Response(JSON.stringify({ rows: [row(['FB / pago'], [20 * k, 15]), row(['instagram / bio'], [5, 4])], totals: [{ dimensionValues: [], metricValues: [{ value: String(20 * k + 5) }, { value: '19' }] }] }));
      return new Response('{}', { status: 400 });
    }) as any;
    const out = await gaLive(f, { withToday: true });
    expect(out.properties).toEqual(['111', '222']);
    expect(out.errors).toEqual([]);
    expect(out.activeUsers).toBe(5 + 8);
    const lon = out.points.find(p => p.city === 'Londrina')!; expect(lon.users).toBe(9); expect(lon.precision).toBe('cidade');
    expect(out.points.find(p => p.countryCode === 'BR' && !p.city)!.precision).toBe('pais');
    expect(out.countries[0]).toMatchObject({ code: 'BR', users: 11 });
    expect(out.byMinute[0]).toBe(4); expect(out.byMinute[5]).toBe(3);
    expect(out.events).toEqual({ page_view: 20, begin_checkout: 4 });
    expect(out.pages[0]).toEqual({ title: 'Página de vendas', users: 8 });
    expect(out.today).toMatchObject({ sessions: 70, users: 38 });
    expect(out.today!.sources[0]).toEqual({ source: 'FB / pago', sessions: 60 });
    expect(calls.every(c => c.auth === 'Bearer tok-1')).toBe(true);
    expect(calls.filter(c => c.url.endsWith(':runRealtimeReport'))).toHaveLength(8);
  });

  it('erro de uma propriedade não derruba as outras', async () => {
    process.env.GA4_PROPERTY_IDS = '333,444';
    process.env.GA4_SERVICE_ACCOUNT_JSON = JSON.stringify({ client_email: 'l@p.iam.gserviceaccount.com', private_key: PEM });
    const f = (async (url: string) => {
      if (url.includes('oauth2')) return new Response(JSON.stringify({ access_token: 'tok-2', expires_in: 3599 }));
      if (url.includes('/333:')) return new Response(JSON.stringify({ error: { message: 'User does not have sufficient permissions for this property.' } }), { status: 403 });
      return new Response(JSON.stringify({ rows: [], totals: [{ metricValues: [{ value: '7' }] }] }));
    }) as any;
    const out = await gaLive(f);
    expect(out.errors).toHaveLength(1); expect(out.errors[0]).toContain('333'); expect(out.activeUsers).toBe(7);
  });
});

describe('Instantâneo do dia', () => {
  it('início do dia em São Paulo', () => { expect(spDayStart(new Date('2026-12-16T02:30:00Z'))).toBe('2026-12-15T03:00:00.000Z'); });
  it('canal pela UTM', () => {
    expect(channelOf({ utm_source: 'FB', utm_medium: 'pago', utm_content: '1203' })).toBe('pago');
    expect(channelOf({ utm_source: 'instagram', utm_medium: null, utm_content: null })).toBe('organico');
    expect(channelOf({ utm_source: null, utm_medium: null, utm_content: null })).toBe('desconhecida');
  });
  it('lê só a localização aproximada do comprador e soma o dia', async () => {
    const now = new Date();
    const sale = { order_id: 'K-1', order_status: 'paid', payment_method: 'pix', created_at: now.toISOString(), approved_date: now.toISOString(), Product: { product_id: 'p1', product_name: 'Do Zero aos 5 KM' }, Commissions: { charge_amount: 2990, my_commission: 2391 }, TrackingParameters: { utm_source: 'FB', utm_medium: 'pago', utm_content: '120200' }, Customer: { full_name: 'Fulana de Tal', email: 'fulana@exemplo.com', CPF: '00000000000', city: 'Londrina', state: 'PR' } };
    const o = normalizeSale(sale)!; expect(o).toMatchObject({ buyer_city: 'Londrina', buyer_state: 'PR', buyer_country: null });
    expect(JSON.stringify(o)).not.toContain('fulana');
    await upsertOrder(o, 'webhook', sale);
    await upsertOrder(normalizeSale({ ...sale, order_id: 'K-2', order_status: 'waiting_payment', approved_date: null, Customer: { state: 'SP' }, TrackingParameters: {} })!, 'webhook', {});
    const [raw] = await db()('select raw from orders where order_id = $1', ['K-1']); expect(JSON.stringify(raw)).not.toContain('fulana');
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(now);
    await db()('insert into meta_insights (date, ad_id, campaign_id, campaign_name, spend_cents) values ($1, $2, $3, $4, $5), ($1, $6, $7, $8, $9)', [today, 'ad-1', 'c-run', 'INFO - RUN5KM | Brasil', 1500, 'ad-2', 'c-spot', '[SPOTFORM] Vendas', 9900]);
    invalidateScope();
    const s = await liveSnapshot(now);
    expect(s.kiwify).toMatchObject({ liquido: 2391, aprovados: 1, pendentes: 1 });
    expect(s.meta.gastoHoje).toBe(1500);
    expect(s.ga.configurado).toBe(false);
    const k1 = s.kiwify.recentes.find(r => r.id === 'K-1')!; expect(k1.canal).toBe('pago'); expect(near(k1.lat!, -23.31)).toBe(true);
    const k2 = s.kiwify.recentes.find(r => r.id === 'K-2')!; expect(k2.precisao).toBe('pais'); expect(near(k2.lat!, -23.55)).toBe(true);
    expect(s.kiwify.porCanal.find(c => c.canal === 'pago')!.pedidos).toBe(1);
  });
});

describe('Simulação do ao vivo', () => {
  it('é estável no mesmo minuto, cresce ao longo do dia e sempre se declara simulação', () => {
    const a = simulateLive(new Date('2026-12-16T20:00:10Z')), b = simulateLive(new Date('2026-12-16T20:00:50Z'));
    expect(a.simulado).toBe(true); expect(a.kiwify.aprovados).toBe(b.kiwify.aprovados);
    const early = simulateLive(new Date('2026-12-16T12:00:00Z'));
    expect(a.kiwify.aprovados).toBeGreaterThan(early.kiwify.aprovados);
    expect(a.kiwify.liquido).toBe(a.kiwify.recentes.length >= 40 ? a.kiwify.liquido : a.kiwify.recentes.filter(o => o.status === 'aprovado').reduce((x, o) => x + o.liquido, 0));
    expect(a.ga.configurado && a.ga.activeUsers).toBeGreaterThan(0);
    expect(conversion(a)).toBeGreaterThan(0);
    expect(a.kiwify.recentes.every(o => o.id.startsWith('SIM-'))).toBe(true);
  });
});
