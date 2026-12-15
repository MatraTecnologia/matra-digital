// Formatação e datas. Dinheiro sempre em centavos (inteiros); razões mantidas como fração até a exibição.
export const TZ = 'America/Sao_Paulo';

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const dec2 = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const dec1 = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const int = new Intl.NumberFormat('pt-BR');

export const brlFmt = (cents: number | null | undefined): string =>
  cents == null || !Number.isFinite(cents) ? '—' : brl.format(cents / 100).replace(/ /g, ' ');
export const brlSigned = (cents: number) => (cents > 0 ? '+' : cents < 0 ? '−' : '') + brlFmt(Math.abs(cents));
export const intFmt = (n: number | null | undefined) => (n == null ? '—' : int.format(n));
export const pctFmt = (v: number | null | undefined, digits = 1) =>
  v == null || !Number.isFinite(v) ? 'não aplicável' : (digits === 1 ? dec1 : dec2).format(v) + '%';

export type Ratio = { n: number; d: number };
export const ratio = (n: number, d: number): Ratio | null => (d === 0 ? null : { n, d });
export const rv = (r: Ratio | null) => (r ? r.n / r.d : null);
export const xFmt = (r: Ratio | null) => (r ? dec2.format(r.n / r.d) + 'x' : 'não aplicável');

/** Converte "29,90", "R$ 1.137,85" ou "29.90" em centavos. */
export function parseBRL(s: string): number | null {
  const t = s.replace(/[^\d,.-]/g, '');
  if (!t) return null;
  let norm = t;
  if (t.includes(',')) norm = t.replace(/\./g, '').replace(',', '.');
  const v = Number(norm);
  return Number.isFinite(v) ? Math.round(v * 100) : null;
}

// Datas: strings 'AAAA-MM-DD' sempre interpretadas como dia civil em São Paulo.
export function todaySP(now = new Date()): string {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
  return p; // en-CA => AAAA-MM-DD
}
export function nowSPLabel(now = new Date()) {
  return new Intl.DateTimeFormat('pt-BR', { timeZone: TZ, day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).format(now);
}
export function addDays(d: string, n: number): string {
  const [y, m, dd] = d.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, dd + n));
  return t.toISOString().slice(0, 10);
}
export function daysBetween(a: string, b: string): number {
  const ta = Date.UTC(+a.slice(0, 4), +a.slice(5, 7) - 1, +a.slice(8, 10));
  const tb = Date.UTC(+b.slice(0, 4), +b.slice(5, 7) - 1, +b.slice(8, 10));
  return Math.round((tb - ta) / 86400000);
}
export const dateBR = (d: string | null | undefined) => (d ? `${d.slice(8, 10)}/${d.slice(5, 7)}/${d.slice(0, 4)}` : 'a confirmar');
export const dateShort = (d: string) => `${d.slice(8, 10)}/${d.slice(5, 7)}`;
const WD = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
export const weekday = (d: string) => WD[new Date(Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10))).getUTCDay()];
export function rangeDays(from: string, to: string): string[] {
  const out: string[] = [];
  for (let d = from; d <= to; d = addDays(d, 1)) out.push(d);
  return out;
}

export function uid(prefix = 'id'): string {
  const r = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36).slice(-4)}${r}`;
}

export function slug(s: string) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function toCSV(rows: (string | number | null)[][]): string {
  return rows.map(r => r.map(c => {
    const s = c == null ? '' : String(c);
    return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }).join(';')).join('\n');
}
