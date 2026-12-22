// Automação do Instagram: OIDC do GitHub, plano da fila, narração, envio e publicação (Graph e ElevenLabs simulados).
import { describe, it, expect, beforeAll } from 'vitest';
import { PGlite } from '@electric-sql/pglite';
import { generateKeyPairSync, createSign } from 'node:crypto';
import { setDriver, db, ensureSchema } from './db';
import { handle } from './router';
import { setOidcVerifier, plan, claim, done, fail, tick, slotsAhead, validatePauta, ensureBank, DEFAULT_VOICE } from './automation';
import banco from './pautas/banco.json';

const call = async (path: string, token: string, body: unknown = {}) => {
  const r = await handle(new Request(`https://x.test/api/index?route=${path}`, { method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` }, body: JSON.stringify(body) }));
  return { status: r.status, body: await r.json() };
};
const claims = (o: Record<string, unknown> = {}) => ({ iss: 'https://token.actions.githubusercontent.com', aud: 'matra-digital', exp: Math.floor(Date.now() / 1000) + 300, repository: 'MatraTecnologia/matra-digital', ref: 'refs/heads/main', ...o });

beforeAll(async () => {
  const pg = new PGlite();
  setDriver(async (text, params = []) => (await pg.query(text, params as any[])).rows as any[]);
  Object.assign(process.env, { SESSION_SECRET: 'x'.repeat(40), META_ACCESS_TOKEN: 'm'.repeat(60), ELEVENLABS_API_KEY: 'e'.repeat(40) });
  await ensureSchema();
  // token "assinado" de teste: o verificador devolve as claims embutidas em JSON
  setOidcVerifier(async t => JSON.parse(Buffer.from(t, 'base64url').toString()));
});
const tok = (o?: Record<string, unknown>) => Buffer.from(JSON.stringify(claims(o))).toString('base64url');

describe('Automação do Instagram', () => {
  it('banco inicial: todas as pautas no formato (13 falas, 4 cartões)', () => {
    for (const p of banco as any[]) expect(() => validatePauta(p)).not.toThrow();
    expect(() => validatePauta({ ...(banco as any[])[0], narracao: ['só uma'] })).toThrow();
  });

  it('OIDC: só o workflow deste repositório na main', async () => {
    expect((await call('automation/pending', tok({ repository: 'outro/fork' }))).status).toBe(403);
    expect((await call('automation/pending', tok({ ref: 'refs/heads/teste' }))).status).toBe(403);
    expect((await call('automation/pending', tok({ aud: 'outra' }))).status).toBe(401);
    expect((await call('automation/pending', tok({ exp: 1 }))).status).toBe(401);
    expect((await call('automation/pending', ''))).toMatchObject({ status: 401 });
    expect((await call('automation/pending', tok())).body).toEqual({ pendentes: 0 });
  });

  it('verificador real recusa assinatura falsa', async () => {
    setOidcVerifier(null);
    const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
    const h = Buffer.from(JSON.stringify({ alg: 'RS256', kid: 'nao-existe' })).toString('base64url');
    const p = Buffer.from(JSON.stringify(claims())).toString('base64url');
    const s = createSign('RSA-SHA256').update(`${h}.${p}`).sign(privateKey).toString('base64url');
    const orig = globalThis.fetch;
    globalThis.fetch = (async () => new Response(JSON.stringify({ keys: [] }))) as any;
    try { expect((await call('automation/pending', `${h}.${p}.${s}`)).status).toBe(401); }
    finally { globalThis.fetch = orig; setOidcVerifier(async t => JSON.parse(Buffer.from(t, 'base64url').toString())); }
  });

  it('horários no fuso de Brasília', () => {
    const now = new Date('2026-12-22T12:00:00Z'); // 09:00 em Brasília
    const s = slotsAhead(['09:00', '18:30'], now, 48).map(d => d.toISOString());
    expect(s).toEqual(['2026-12-22T21:30:00.000Z', '2026-12-23T12:00:00.000Z', '2026-12-23T21:30:00.000Z', '2026-12-24T12:00:00.000Z']);
  });

  it('plano, narração, envio e publicação do Reel', async () => {
    await ensureBank();
    await db()(`insert into ig_accounts (id, username, page_id, page_name, automacao, horarios, tema) values ('17841', 'run5km_oficial', 'p1', 'RUN5K', true, '{09:00,18:30}', '{"nicho":"run5k"}'), ('17842', 'cliente', 'p2', 'Cliente', false, '{09:00}', '{}')`);
    const now = new Date('2026-12-22T12:00:00Z');
    const p1 = await plan(now);
    expect(p1.criados).toBe(4);
    expect((await plan(now)).criados).toBe(0); // não duplica horário
    expect((await db()(`select count(*)::int as n from ig_posts where account_id = '17842'`))[0].n).toBe(0); // conta de cliente sem automação não entra

    const tts: string[] = [];
    const fake11 = (async (url: string, init: any) => { tts.push(url); expect(JSON.parse(init.body).text.split('\n')).toHaveLength(13); return new Response(JSON.stringify({ audio_base64: 'AAAA', alignment: { characters: ['a'], character_start_times_seconds: [0], character_end_times_seconds: [0.1] } })); }) as any;
    const c = await claim(now, fake11);
    expect(c.job).toMatchObject({ handle: '@run5km_oficial', audio_base64: 'AAAA' });
    expect(tts[0]).toContain(DEFAULT_VOICE);
    expect((await db()('select status from ig_posts where id = $1', [c.job!.id]))[0].status).toBe('gerando');

    await expect(done(c.job!.id, 'https://evil.example/x.mp4', 'https://evil.example/x.jpg')).rejects.toThrow('Blob');
    await done(c.job!.id, 'https://abc.public.blob.vercel-storage.com/reels/a.mp4', 'https://abc.public.blob.vercel-storage.com/reels/a.jpg');
    await db()('update ig_posts set agendado_para = $2 where id = $1', [c.job!.id, new Date(now.getTime() - 60000).toISOString()]);

    const graph: string[] = [];
    const fakeG = (async (url: string, init?: any) => {
      const u = String(url); graph.push(`${init?.method ?? 'GET'} ${u.split('?')[0].replace(/^https:\/\/graph\.facebook\.com\/v[\d.]+\//, '')}`);
      if (u.includes('me/permissions')) return new Response(JSON.stringify({ data: [{ permission: 'instagram_basic', status: 'granted' }, { permission: 'instagram_content_publish', status: 'granted' }] }));
      if (u.includes('me/accounts')) return new Response(JSON.stringify({ data: [{ id: 'p1', name: 'RUN5K', instagram_business_account: { id: '17841', username: 'run5km_oficial', followers_count: 1200 } }] }));
      if (u.endsWith('17841/media')) { expect(String(init.body)).toContain('media_type=REELS'); return new Response(JSON.stringify({ id: 'cont1' })); }
      if (u.includes('/cont1?')) return new Response(JSON.stringify({ status_code: 'FINISHED' }));
      if (u.endsWith('17841/media_publish')) return new Response(JSON.stringify({ id: 'media9' }));
      if (u.includes('/media9?')) return new Response(JSON.stringify({ permalink: 'https://www.instagram.com/reel/abc/' }));
      return new Response(JSON.stringify({ error: { message: 'inesperado ' + u } }), { status: 400 });
    }) as any;
    const t = await tick(now, fakeG);
    expect(t.publicados).toEqual([c.job!.id]);
    const row = (await db()('select status, permalink, container_id from ig_posts where id = $1', [c.job!.id]))[0];
    expect(row).toMatchObject({ status: 'publicado', permalink: 'https://www.instagram.com/reel/abc/', container_id: 'cont1' });
    expect((await db()(`select connected from ig_accounts where id = '17842'`))[0].connected).toBe(false); // sumiu do token
  });

  it('falha devolve à fila e desiste depois de 3 tentativas', async () => {
    const id = (await db()(`select id from ig_posts where status = 'fila' order by agendado_para limit 1`))[0].id;
    for (let i = 0; i < 3; i++) { await db()(`update ig_posts set status = 'gerando' where id = $1`, [id]); await fail(id, 'ffmpeg caiu'); }
    expect((await db()('select status, tentativas, erro from ig_posts where id = $1', [id]))[0]).toMatchObject({ status: 'erro', tentativas: 3, erro: 'ffmpeg caiu' });
  });
});
