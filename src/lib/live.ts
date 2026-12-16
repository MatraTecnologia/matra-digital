// Tipos do painel ao vivo e o gerador da simulação (usado só no modo demonstração, sempre rotulado).
export type LiveOrder = { id: string; bump: boolean; status: string; produto: string; em: string | null; liquido: number; canal: 'pago' | 'organico' | 'desconhecida'; cidade: string | null; uf: string | null; lat: number | null; lon: number | null; precisao: 'cidade' | 'pais' | null };
export type LivePoint = { lat: number; lon: number; city: string; country: string; countryCode: string; users: number; precision: 'cidade' | 'pais' };
export type LiveGa = {
  configurado: true; at: string; cached: boolean; properties: string[]; activeUsers: number; byMinute: number[]; points: LivePoint[];
  countries: { code: string; name: string; users: number }[]; cities: { city: string; country: string; users: number }[];
  pages: { title: string; users: number }[]; devices: { device: string; users: number }[]; events: Record<string, number>;
  today: { sessions: number; users: number; sources: { source: string; sessions: number }[] } | null; errors: string[];
};
export type LiveSnapshot = {
  agora: string; hoje: string; simulado?: boolean;
  kiwify: { liquido: number; aprovados: number; bumps: number; pendentes: number; reembolsos: number; porCanal: { canal: string; pedidos: number; liquido: number }[]; porHora: { h: number; pedidos: number; liquido: number }[]; recentes: LiveOrder[]; ultimaSync: string | null };
  meta: { gastoHoje: number; ultimaSync: string | null };
  ga: LiveGa | { configurado: false; propriedades: number };
  gaErro: string | null;
};

const CITIES: [string, string, string, number, number, number][] = [
  ['São Paulo', 'SP', 'BR', -23.55, -46.64, 30], ['Rio de Janeiro', 'RJ', 'BR', -22.91, -43.18, 16], ['Belo Horizonte', 'MG', 'BR', -19.92, -43.94, 9], ['Curitiba', 'PR', 'BR', -25.43, -49.27, 8],
  ['Londrina', 'PR', 'BR', -23.31, -51.16, 7], ['Porto Alegre', 'RS', 'BR', -30.03, -51.23, 7], ['Salvador', 'BA', 'BR', -12.97, -38.5, 7], ['Fortaleza', 'CE', 'BR', -3.72, -38.54, 6],
  ['Recife', 'PE', 'BR', -8.05, -34.88, 6], ['Brasília', 'DF', 'BR', -15.78, -47.93, 6], ['Goiânia', 'GO', 'BR', -16.68, -49.25, 5], ['Manaus', 'AM', 'BR', -3.1, -60.02, 4],
  ['Belém', 'PA', 'BR', -1.46, -48.5, 4], ['Campinas', 'SP', 'BR', -22.91, -47.06, 5], ['Florianópolis', 'SC', 'BR', -27.6, -48.55, 4], ['Maringá', 'PR', 'BR', -23.42, -51.94, 3],
  ['Natal', 'RN', 'BR', -5.79, -35.21, 3], ['Campo Grande', 'MS', 'BR', -20.44, -54.65, 3], ['Lisboa', '', 'PT', 38.72, -9.14, 3], ['Porto', '', 'PT', 41.15, -8.61, 2],
  ['Madrid', '', 'ES', 40.42, -3.7, 2], ['Cidade do México', '', 'MX', 19.43, -99.13, 2], ['Orlando', '', 'US', 28.54, -81.38, 1], ['Buenos Aires', '', 'AR', -34.6, -58.38, 1],
];
const COUNTRY: Record<string, string> = { BR: 'Brasil', PT: 'Portugal', ES: 'Espanha', MX: 'México', US: 'Estados Unidos', AR: 'Argentina' };
const PRODUCTS = [{ nome: 'Do Zero aos Primeiros 5 KM', w: 6 }, { nome: 'Treino Iron', w: 3 }, { nome: 'Futsal Explicado', w: 2 }];
const PAGES = ['Do Zero aos 5 KM | Página de vendas', 'Treino Iron | Oferta', 'Checkout | Do Zero aos 5 KM', 'Futsal Explicado | Página de vendas', 'Obrigado pela compra'];

function rng(seed: number) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const pick = <T,>(r: () => number, items: T[], w: (t: T) => number) => { const tot = items.reduce((a, t) => a + w(t), 0); let x = r() * tot; for (const t of items) { x -= w(t); if (x <= 0) return t; } return items[items.length - 1]; };
const spParts = (d: Date) => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).map(x => [x.type, x.value])); return { date: `${p.year}-${p.month}-${p.day}`, h: Number(p.hour), m: Number(p.minute) }; };
const curve = (h: number) => [0.2, 0.12, 0.08, 0.06, 0.06, 0.1, 0.25, 0.45, 0.6, 0.65, 0.7, 0.75, 0.85, 0.8, 0.7, 0.7, 0.75, 0.85, 1, 1.15, 1.25, 1.2, 0.9, 0.5][h];

/** Simulação do ao vivo: estável dentro do mesmo minuto, muda de minuto a minuto. Nunca representa dado real. */
export function simulateLive(now = new Date()): LiveSnapshot {
  const { date, h, m } = spParts(now);
  const dayStart = new Date(`${date}T00:00:00-03:00`).getTime();
  const seedDay = Number(date.replace(/-/g, ''));
  // Pedidos do dia: gerados por minuto desde a meia-noite com a curva horária; determinísticos para o mesmo dia.
  const rd = rng(seedDay);
  const orders: LiveSnapshot['kiwify']['recentes'] = [];
  const minutes = h * 60 + m;
  for (let i = 0; i <= minutes; i++) {
    const hh = Math.floor(i / 60);
    const p = 0.055 * curve(hh);
    const roll = rd(); const cityRoll = rd(), prodRoll = rd(), chRoll = rd(), stRoll = rd(), bumpRoll = rd();
    if (roll > p) continue;
    const c = pick(() => cityRoll, CITIES, x => x[5]);
    const prod = pick(() => prodRoll, PRODUCTS, x => x.w);
    const canal = chRoll < 0.66 ? 'pago' : chRoll < 0.86 ? 'organico' : 'desconhecida';
    const status = stRoll < 0.8 ? 'aprovado' : stRoll < 0.95 ? 'pix_pendente' : 'reembolsado';
    const em = new Date(dayStart + i * 60_000 + Math.floor(rd() * 59_000)).toISOString();
    const id = `SIM-${date.replace(/-/g, '')}-${i}`;
    orders.push({ id, bump: false, status, produto: prod.nome, em, liquido: status === 'aprovado' ? 2391 : 0, canal, cidade: c[0], uf: c[1] || null, lat: c[3], lon: c[4], precisao: 'cidade' });
    if (status === 'aprovado' && bumpRoll < 0.28) orders.push({ id: id + '-OB', bump: true, status, produto: 'Planilha de treinos (order bump)', em, liquido: 891, canal, cidade: c[0], uf: c[1] || null, lat: c[3], lon: c[4], precisao: 'cidade' });
  }
  orders.sort((a, b) => (b.em ?? '').localeCompare(a.em ?? ''));
  const ap = orders.filter(o => o.status === 'aprovado');
  const porHora = Array.from({ length: 24 }, (_, hh) => ({ h: hh, pedidos: 0, liquido: 0 }));
  for (const o of ap) { const hh = spParts(new Date(o.em!)).h; porHora[hh].pedidos += o.bump ? 0 : 1; porHora[hh].liquido += o.liquido; }
  // Visitantes agora: mudam a cada minuto.
  const rm = rng(seedDay * 1440 + minutes);
  const base = Math.round(18 + 42 * curve(h));
  const byMinute = Array.from({ length: 30 }, (_, i) => Math.max(0, Math.round(base * (0.55 + 0.5 * rm()) / 6 - i * 0.02)));
  const visits = new Map<string, LivePoint>();
  for (let i = 0; i < base; i++) { const c = pick(rm, CITIES, x => x[5]); const k = c[0]; const ex = visits.get(k); if (ex) ex.users++; else visits.set(k, { lat: c[3], lon: c[4], city: c[0], country: COUNTRY[c[2]], countryCode: c[2], users: 1, precision: 'cidade' }); }
  const points = [...visits.values()].sort((a, b) => b.users - a.users);
  const countries = new Map<string, { code: string; name: string; users: number }>();
  for (const p of points) { const c = countries.get(p.countryCode) ?? { code: p.countryCode, name: p.country, users: 0 }; c.users += p.users; countries.set(p.countryCode, c); }
  const pv = Math.round(base * 2.6), co = Math.round(base * 0.22), pu = Math.max(0, Math.round(base * 0.06));
  const sessions = Math.round(ap.filter(o => !o.bump).length / 0.018 + 40);
  const mid = (r: number) => Math.round(r);
  return {
    agora: now.toISOString(), hoje: date, simulado: true,
    kiwify: {
      liquido: ap.reduce((a, o) => a + o.liquido, 0), aprovados: ap.filter(o => !o.bump).length, bumps: ap.filter(o => o.bump).length,
      pendentes: orders.filter(o => o.status === 'pix_pendente').length, reembolsos: orders.filter(o => o.status === 'reembolsado').length,
      porCanal: (['pago', 'organico', 'desconhecida'] as const).map(c => ({ canal: c, pedidos: ap.filter(o => !o.bump && o.canal === c).length, liquido: ap.filter(o => o.canal === c).reduce((a, o) => a + o.liquido, 0) })),
      porHora, recentes: orders.slice(0, 40), ultimaSync: now.toISOString(),
    },
    meta: { gastoHoje: Math.round(ap.filter(o => !o.bump).length * 1650 + 2400), ultimaSync: new Date(now.getTime() - 7 * 60_000).toISOString() },
    ga: {
      configurado: true, at: now.toISOString(), cached: false, properties: ['simulação'], activeUsers: base, byMinute, points,
      countries: [...countries.values()].sort((a, b) => b.users - a.users), cities: points.slice(0, 10).map(p => ({ city: p.city, country: p.country, users: p.users })),
      pages: PAGES.map((title, i) => ({ title, users: mid(base * [0.46, 0.2, 0.14, 0.12, 0.05][i]) })),
      devices: [{ device: 'mobile', users: mid(base * 0.84) }, { device: 'desktop', users: mid(base * 0.14) }, { device: 'tablet', users: base - mid(base * 0.84) - mid(base * 0.14) }],
      events: { page_view: pv, begin_checkout: co, purchase: pu },
      today: { sessions, users: Math.round(sessions * 0.86), sources: [{ source: 'FB / pago', sessions: mid(sessions * 0.58) }, { source: 'instagram / bio', sessions: mid(sessions * 0.2) }, { source: '(direct) / (none)', sessions: mid(sessions * 0.12) }, { source: 'tiktok / organico', sessions: mid(sessions * 0.07) }, { source: 'google / organic', sessions: mid(sessions * 0.03) }] },
      errors: [],
    },
    gaErro: null,
  };
}

/** Conversão do dia: pedidos aprovados (sem order bump) ÷ sessões do GA4. */
export const conversion = (s: LiveSnapshot): number | null => (s.ga.configurado && s.ga.today && s.ga.today.sessions > 0 ? s.kiwify.aprovados / s.ga.today.sessions : null);
