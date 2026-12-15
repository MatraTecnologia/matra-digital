// Servidor local para testes: dist estático + /api com PGlite em memória.
import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { setDriver, db } from '../server/db';
import { handle } from '../server/router';
const pg = new PGlite();
setDriver(async (t, p = []) => (await pg.query(t, p as any[])).rows as any[]);
Object.assign(process.env, { SESSION_SECRET: 's'.repeat(40), SETUP_CODE: 'codigo-local-123', KIWIFY_WEBHOOK_TOKEN: 'tok', HERMES_MCP_TOKEN: 'h'.repeat(32), CRON_SECRET: 'c'.repeat(32) });
(globalThis as any).__db = db;
createServer(async (req, res) => {
  const url = new URL(req.url!, 'http://localhost:4173');
  if (url.pathname.startsWith('/api/')) {
    const chunks: Buffer[] = []; for await (const c of req) chunks.push(c as Buffer);
    const r = await handle(new Request(url.toString().replace('http://', 'http://'), { method: req.method, headers: req.headers as any, body: ['GET', 'HEAD'].includes(req.method!) ? undefined : Buffer.concat(chunks) }));
    const h: Record<string, string> = {}; r.headers.forEach((v, k) => (h[k] = v));
    if (h['set-cookie']) h['set-cookie'] = h['set-cookie'].replace('; Secure', '');
    res.writeHead(r.status, h); res.end(Buffer.from(await r.arrayBuffer())); return;
  }
  const f = 'dist' + (url.pathname === '/' ? '/index.html' : url.pathname);
  if (existsSync(f)) { res.writeHead(200, { 'content-type': f.endsWith('.html') ? 'text/html' : 'application/octet-stream' }); res.end(readFileSync(f)); } else { res.writeHead(404); res.end(); }
}).listen(4173, () => console.log('ok 4173'));
// Semente de teste: insights da Meta nos últimos 10 dias.
setTimeout(async () => {
  const { ensureSchema } = await import('../server/db'); await ensureSchema();
  for (let i = 1; i <= 10; i++) {
    const d = new Date(Date.now() - i * 864e5).toISOString().slice(0, 10);
    await db()(`insert into meta_insights (date, ad_id, campaign_id, campaign_name, adset_id, adset_name, ad_name, spend_cents, impressions, link_clicks, landing_views, initiated) values ($1,'ad1','c1','Run5K | Aberto A','s1','Aberto BR','A1 · Dores',6000,4000,90,70,9),($1,'ad2','c2','Run5K | Aberto B','s2','Aberto 25-45','B1 · Tênis',3000,2000,40,12,2) on conflict do nothing`, [d]);
  }
}, 100);
