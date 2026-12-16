// Geocodificação local de cidade → coordenadas (GeoNames via all-the-cities, CC BY 4.0). Sem chamada externa.
import data from './geo/cities.json';

const T = data as unknown as { c: Record<string, [number, number]>; k: Record<string, [number, number]> };
export const normCity = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const ALIAS: Record<string, string> = { 'sao paulo state': 'sao paulo', brasilia: 'brasilia', 'federal district': 'brasilia', 'lisboa': 'lisbon', 'cidade do mexico': 'mexico city', 'ciudad de mexico': 'mexico city' };

export type Geo = { lat: number; lon: number; precision: 'cidade' | 'pais' };
/** Cidade dentro do país (ISO 3166-1 alfa-2). Sem cidade conhecida, cai no maior município do país. */
export function geocode(countryCode: string | null | undefined, city: string | null | undefined): Geo | null {
  const cc = (countryCode ?? '').toUpperCase();
  if (!/^[A-Z]{2}$/.test(cc)) return null;
  if (city && !/^\(not set\)$/i.test(city)) {
    const n = normCity(city);
    const hit = T.c[`${cc}|${ALIAS[n] ?? n}`];
    if (hit) return { lat: hit[0], lon: hit[1], precision: 'cidade' };
  }
  const k = T.k[cc];
  return k ? { lat: k[0], lon: k[1], precision: 'pais' } : null;
}
// UF → capital, para cair na capital do estado quando a cidade não for reconhecida.
const UF_CAPITAL: Record<string, string> = { AC: 'Rio Branco', AL: 'Maceio', AP: 'Macapa', AM: 'Manaus', BA: 'Salvador', CE: 'Fortaleza', DF: 'Brasilia', ES: 'Vitoria', GO: 'Goiania', MA: 'Sao Luis', MT: 'Cuiaba', MS: 'Campo Grande', MG: 'Belo Horizonte', PA: 'Belem', PB: 'Joao Pessoa', PR: 'Curitiba', PE: 'Recife', PI: 'Teresina', RJ: 'Rio de Janeiro', RN: 'Natal', RS: 'Porto Alegre', RO: 'Porto Velho', RR: 'Boa Vista', SC: 'Florianopolis', SP: 'Sao Paulo', SE: 'Aracaju', TO: 'Palmas' };
const COUNTRY_NAMES: Record<string, string> = { brasil: 'BR', brazil: 'BR', portugal: 'PT', espanha: 'ES', spain: 'ES', espana: 'ES', mexico: 'MX', argentina: 'AR', 'estados unidos': 'US', 'united states': 'US', usa: 'US', paraguai: 'PY', paraguay: 'PY', uruguai: 'UY', uruguay: 'UY', chile: 'CL', colombia: 'CO' };
/** País do comprador da Kiwify: código ISO, nome conhecido, ou Brasil quando o estado é uma UF. */
export function buyerCountry(country: string | null, state: string | null): string | null {
  if (country) { const c = country.trim(); if (/^[A-Za-z]{2}$/.test(c)) return c.toUpperCase(); const n = COUNTRY_NAMES[normCity(c)]; if (n) return n; }
  if (state && UF_CAPITAL[state.trim().toUpperCase()]) return 'BR';
  return null;
}
/** Local do comprador: cidade; sem ela, capital da UF; sem UF, o país. */
export function geocodeBuyer(city: string | null, state: string | null, country: string | null): Geo | null {
  const cc = buyerCountry(country, state); if (!cc) return null;
  const byCity = city ? geocode(cc, city) : null;
  if (byCity?.precision === 'cidade') return byCity;
  const cap = cc === 'BR' && state ? UF_CAPITAL[state.trim().toUpperCase()] : undefined;
  if (cap) { const g = geocode('BR', cap); if (g) return { ...g, precision: 'pais' }; }
  return geocode(cc, null);
}
