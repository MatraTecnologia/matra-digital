// Gera server/geo/cities.json a partir do GeoNames (pacote all-the-cities, CC BY 4.0).
// Uso: npm i --no-save all-the-cities && node scripts/build-geo.cjs
const cities = require(process.env.ATC_PATH || 'all-the-cities');
const FULL = new Set(['BR', 'PT', 'ES', 'MX', 'AR', 'US', 'PY', 'UY', 'CL', 'CO']);
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const best = {}; const capital = {};
for (const c of cities) {
  const cc = c.country; if (!cc) continue;
  const [lon, lat] = c.loc.coordinates;
  if (!capital[cc] || c.population > capital[cc][2]) capital[cc] = [Math.round(lat * 100) / 100, Math.round(lon * 100) / 100, c.population];
  if (!FULL.has(cc) && c.population < 50000) continue;
  if (FULL.has(cc) && c.population < 5000 && cc !== 'BR') continue;
  for (const nm of new Set([c.name, c.altName].filter(Boolean))) {
    const k = cc + '|' + norm(nm);
    if (!best[k] || c.population > best[k][2]) best[k] = [Math.round(lat * 100) / 100, Math.round(lon * 100) / 100, c.population];
  }
}
const out = { c: {}, k: {} };
for (const [k, v] of Object.entries(best)) out.c[k] = [v[0], v[1]];
for (const [k, v] of Object.entries(capital)) out.k[k] = [v[0], v[1]];
require('fs').writeFileSync(__dirname + '/../server/geo/cities.json', JSON.stringify(out));
console.log(Object.keys(out.c).length, 'cidades', Object.keys(out.k).length, 'países');
