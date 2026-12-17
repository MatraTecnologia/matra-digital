// Google Analytics 4 (Data API v1beta): tempo real e hoje. Autenticação por conta de serviço (JWT RS256 → OAuth).
// Contrato: developers.google.com/analytics/devguides/reporting/data/v1 (runRealtimeReport, runReport).
import { createSign } from 'node:crypto';
import { kvGet, kvSet, HttpError } from './db';
import { geocode } from './geo';

const API = 'https://analyticsdata.googleapis.com/v1beta';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const SCOPE = 'https://www.googleapis.com/auth/analytics.readonly';
type Creds = { client_email: string; private_key: string };

export function gaCreds(): Creds | null {
  const raw = process.env.GA4_SERVICE_ACCOUNT_JSON;
  if (!raw) return null;
  try {
    const txt = raw.trim().startsWith('{') ? raw : Buffer.from(raw, 'base64').toString('utf8');
    const j = JSON.parse(txt);
    return j.client_email && j.private_key ? { client_email: j.client_email, private_key: String(j.private_key).replace(/\\n/g, '\n') } : null;
  } catch { return null; }
}
export const gaProperties = () => (process.env.GA4_PROPERTY_IDS ?? '').split(',').map(s => s.trim().replace(/^properties\//, '')).filter(s => /^\d+$/.test(s));
export const gaConfigured = () => !!gaCreds() && gaProperties().length > 0;

const b64u = (s: string | Buffer) => Buffer.from(s).toString('base64url');
export function signJwt(c: Creds, now = Math.floor(Date.now() / 1000)) {
  const head = b64u(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = b64u(JSON.stringify({ iss: c.client_email, scope: SCOPE, aud: TOKEN_URL, iat: now, exp: now + 3600 }));
  const sig = createSign('RSA-SHA256').update(`${head}.${claim}`).sign(c.private_key).toString('base64url');
  return `${head}.${claim}.${sig}`;
}
let mem: { token: string; exp: number } | null = null;
export async function resetGaToken() { mem = null; await kvSet('ga4_token', { token: '', exp: 0 }); await kvSet('ga4_live', { at: 0, data: null }); await kvSet('ga4_today', { at: 0, data: null }); }
async function token(f: typeof fetch): Promise<string> {
  if (mem && mem.exp > Date.now() + 60_000) return mem.token;
  const cached = await kvGet<{ token: string; exp: number }>('ga4_token');
  if (cached && cached.exp > Date.now() + 60_000) { mem = cached; return cached.token; }
  const c = gaCreds(); if (!c) throw new HttpError(503, 'GA4 não configurado (GA4_SERVICE_ACCOUNT_JSON)');
  const r = await f(TOKEN_URL, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: signJwt(c) }) });
  const j: any = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) throw new HttpError(502, `Google OAuth: ${j.error_description ?? j.error ?? r.status}`);
  mem = { token: j.access_token, exp: Date.now() + (Number(j.expires_in) || 3600) * 1000 };
  await kvSet('ga4_token', mem);
  return mem.token;
}
async function call(f: typeof fetch, property: string, method: 'runRealtimeReport' | 'runReport', body: unknown) {
  const r = await f(`${API}/properties/${property}:${method}`, { method: 'POST', headers: { authorization: `Bearer ${await token(f)}`, 'content-type': 'application/json' }, body: JSON.stringify(body) });
  const j: any = await r.json().catch(() => ({}));
  if (r.status === 401) mem = null;
  if (!r.ok) throw new HttpError(r.status === 429 ? 429 : 502, `GA4 ${property}: ${j.error?.message ?? r.status}`);
  return j;
}
type Row = { d: string[]; m: number[] };
const rows = (j: any): Row[] => (j.rows ?? []).map((r: any) => ({ d: (r.dimensionValues ?? []).map((v: any) => String(v.value ?? '')), m: (r.metricValues ?? []).map((v: any) => Number(v.value) || 0) }));

export type LivePoint = { lat: number; lon: number; city: string; country: string; countryCode: string; users: number; precision: 'cidade' | 'pais' };
export type GaLive = {
  properties: string[]; activeUsers: number; byMinute: number[]; points: LivePoint[];
  countries: { code: string; name: string; users: number }[]; cities: { city: string; country: string; users: number }[];
  pages: { title: string; users: number }[]; devices: { device: string; users: number }[]; events: Record<string, number>;
  today: { sessions: number; users: number; sources: { source: string; sessions: number }[] } | null; errors: string[];
};
const FUNNEL_EVENTS = ['page_view', 'view_item', 'begin_checkout', 'add_payment_info', 'generate_lead', 'purchase'];

/** Consolida as propriedades: 3 consultas de tempo real por propriedade e 1 de hoje (cache maior). */
export async function gaLive(f: typeof fetch = fetch, opts: { withToday?: boolean } = {}): Promise<GaLive> {
  const props = gaProperties();
  const out: GaLive = { properties: props, activeUsers: 0, byMinute: Array(30).fill(0), points: [], countries: [], cities: [], pages: [], devices: [], events: {}, today: opts.withToday ? { sessions: 0, users: 0, sources: [] } : null, errors: [] };
  const geo = new Map<string, LivePoint>(); const ctry = new Map<string, { code: string; name: string; users: number }>(); const pages = new Map<string, number>(); const dev = new Map<string, number>(); const src = new Map<string, number>();
  await Promise.all(props.map(async p => {
    // Cada consulta é independente: se o Google recusar uma, as outras continuam aparecendo.
    const errs = new Map<string, string[]>();
    const q = async (label: string, method: 'runRealtimeReport' | 'runReport', body: unknown) => { try { return await call(f, p, method, body); } catch (x: any) { errs.set(x.message, [...(errs.get(x.message) ?? []), label]); return null; } };
    const [g, m, e, pg] = await Promise.all([
      q('local', 'runRealtimeReport', { dimensions: [{ name: 'countryId' }, { name: 'country' }, { name: 'city' }, { name: 'deviceCategory' }], metrics: [{ name: 'activeUsers' }], limit: '2000', metricAggregations: ['TOTAL'] }),
      q('por minuto', 'runRealtimeReport', { dimensions: [{ name: 'minutesAgo' }], metrics: [{ name: 'activeUsers' }], limit: '30' }),
      // No tempo real, eventName só combina com eventCount; páginas vêm de unifiedScreenName + screenPageViews.
      q('eventos', 'runRealtimeReport', { dimensions: [{ name: 'eventName' }], metrics: [{ name: 'eventCount' }], limit: '200' }),
      q('páginas', 'runRealtimeReport', { dimensions: [{ name: 'unifiedScreenName' }], metrics: [{ name: 'screenPageViews' }], limit: '200' }),
    ]);
    if (g) {
      out.activeUsers += Number(g.totals?.[0]?.metricValues?.[0]?.value) || rows(g).reduce((a, r) => a + r.m[0], 0);
      for (const r of rows(g)) {
        const [cc, country, city, device] = r.d; const u = r.m[0];
        dev.set(device || 'desconhecido', (dev.get(device || 'desconhecido') ?? 0) + u);
        const c = ctry.get(cc) ?? { code: cc, name: country, users: 0 }; c.users += u; ctry.set(cc, c);
        const k = `${cc}|${city}`; const ex = geo.get(k);
        if (ex) ex.users += u; else { const pt = geocode(cc, city); if (pt) geo.set(k, { lat: pt.lat, lon: pt.lon, city: city && city !== '(not set)' ? city : '', country, countryCode: cc, users: u, precision: pt.precision }); }
      }
    }
    if (m) for (const r of rows(m)) { const i = Number(r.d[0]); if (i >= 0 && i < 30) out.byMinute[i] += r.m[0]; }
    if (e) for (const r of rows(e)) { const ev = r.d[0]; if (FUNNEL_EVENTS.includes(ev)) out.events[ev] = (out.events[ev] ?? 0) + r.m[0]; }
    if (pg) for (const r of rows(pg)) { const t = r.d[0] || '(sem título)'; pages.set(t, (pages.get(t) ?? 0) + r.m[0]); }
    if (opts.withToday) {
      const t = await q('hoje', 'runReport', { dateRanges: [{ startDate: 'today', endDate: 'today' }], dimensions: [{ name: 'sessionSourceMedium' }], metrics: [{ name: 'sessions' }, { name: 'activeUsers' }], limit: '50', metricAggregations: ['TOTAL'] });
      if (t) {
        out.today!.sessions += Number(t.totals?.[0]?.metricValues?.[0]?.value) || rows(t).reduce((a, r) => a + r.m[0], 0);
        out.today!.users += Number(t.totals?.[0]?.metricValues?.[1]?.value) || 0;
        for (const r of rows(t)) src.set(r.d[0], (src.get(r.d[0]) ?? 0) + r.m[0]);
      }
    }
    for (const [msg, labels] of errs) out.errors.push(`${msg} (${labels.join(', ')})`);
  }));
  out.points = [...geo.values()].sort((a, b) => b.users - a.users);
  out.countries = [...ctry.values()].sort((a, b) => b.users - a.users);
  out.cities = out.points.filter(p => p.city).slice(0, 10).map(p => ({ city: p.city, country: p.country, users: p.users }));
  out.pages = [...pages.entries()].map(([title, users]) => ({ title, users })).sort((a, b) => b.users - a.users).slice(0, 8);
  out.devices = [...dev.entries()].map(([device, users]) => ({ device, users })).sort((a, b) => b.users - a.users);
  if (out.today) out.today.sources = [...src.entries()].map(([source, sessions]) => ({ source, sessions })).sort((a, b) => b.sessions - a.sessions).slice(0, 8);
  return out;
}
