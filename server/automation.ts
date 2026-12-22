// Automação do Instagram: pautas → fila de posts → narração (ElevenLabs) → vídeo (GitHub Actions) → publicação (API da Meta).
// O gerador roda no GitHub Actions e se autentica com o token OIDC do próprio Actions: nenhum segredo fica guardado no GitHub.
import { createHash, createPublicKey, createVerify, randomUUID } from 'node:crypto';
import { generateClientTokenFromReadWriteToken } from '@vercel/blob/client';
import { db, HttpError, kvGet, kvSet, audit } from './db';
import { igPublishReel, igSync, igLastSync } from './instagram';
import banco from './pautas/banco.json';

export const DEFAULT_VOICE = 'k3f7zOv6LF88v78QHCNh'; // "Gabriel - Shorts & Reels", a voz dos Reels do RUN5K
export const TTS_MODEL = 'eleven_v3';
export const TEMAS = ['run5k', 'ironman', 'futsal'] as const;
const REPO = () => process.env.AUTOMATION_REPO || 'MatraTecnologia/matra-digital';
const TZ = 'America/Sao_Paulo';

// ---------- autenticação do GitHub Actions (OIDC) ----------
type Claims = { iss: string; aud: string | string[]; exp: number; repository: string; ref: string; event_name?: string };
let jwks: { at: number; keys: any[] } | null = null;
let verifierOverride: ((token: string) => Promise<Claims>) | null = null;
export const setOidcVerifier = (f: typeof verifierOverride) => { verifierOverride = f; };
const b64 = (s: string) => Buffer.from(s.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
async function verifyGithubOidc(token: string): Promise<Claims> {
  const [h, p, sig] = token.split('.');
  if (!h || !p || !sig) throw new HttpError(401, 'Token inválido');
  const head = JSON.parse(b64(h).toString());
  if (head.alg !== 'RS256') throw new HttpError(401, 'Algoritmo não aceito');
  if (!jwks || Date.now() - jwks.at > 3600_000 || !jwks.keys.some(k => k.kid === head.kid)) {
    const r = await fetch('https://token.actions.githubusercontent.com/.well-known/jwks');
    jwks = { at: Date.now(), keys: (await r.json()).keys ?? [] };
  }
  const jwk = jwks.keys.find(k => k.kid === head.kid);
  if (!jwk) throw new HttpError(401, 'Chave do GitHub não encontrada');
  const v = createVerify('RSA-SHA256'); v.update(`${h}.${p}`);
  if (!v.verify(createPublicKey({ key: jwk, format: 'jwk' }), b64(sig))) throw new HttpError(401, 'Assinatura inválida');
  return JSON.parse(b64(p).toString());
}
export async function requireActions(req: Request) {
  const tok = (req.headers.get('authorization') ?? '').match(/^Bearer\s+(\S+)$/i)?.[1];
  if (!tok) throw new HttpError(401, 'Sem token');
  let c: Claims;
  try { c = verifierOverride ? await verifierOverride(tok) : await verifyGithubOidc(tok); }
  catch (e) { throw e instanceof HttpError ? e : new HttpError(401, 'Token inválido'); }
  const aud = Array.isArray(c.aud) ? c.aud : [c.aud];
  if (c.iss !== 'https://token.actions.githubusercontent.com' || !aud.includes('matra-digital')) throw new HttpError(401, 'Token de outra origem');
  if (!(c.exp * 1000 > Date.now())) throw new HttpError(401, 'Token vencido');
  if (c.repository !== REPO() || c.ref !== 'refs/heads/main') throw new HttpError(403, 'Repositório ou branch não autorizado');
  return c;
}

// ---------- pautas ----------
type Pauta = { tema: string; titulo: string; spec: any; narracao: string[]; legenda: string };
const pautaId = (p: Pauta) => 'pt_' + createHash('sha256').update(`${p.tema}|${p.titulo}`).digest('hex').slice(0, 16);
export async function ensureBank() {
  const r = await db()('select count(*)::int as n from ig_pautas');
  if (r[0].n > 0) return 0;
  for (const p of banco as Pauta[]) await db()(`insert into ig_pautas (id, account_id, titulo, spec, narracao, legenda, origem) values ($1, $2, $3, $4, $5, $6, 'banco') on conflict (id) do nothing`,
    [pautaId(p), p.tema, p.titulo, JSON.stringify(p.spec), JSON.stringify(p.narracao), p.legenda]);
  return (banco as Pauta[]).length;
}
export function validatePauta(p: any): Pauta {
  const ok = p && typeof p.titulo === 'string' && p.spec?.hook1?.big && p.spec?.hook2?.big && Array.isArray(p.spec?.cards) && p.spec.cards.length === 4
    && p.spec.cards.every((c: any) => Array.isArray(c.title) && Array.isArray(c.formula) && typeof c.reps === 'string' && c.bars)
    && p.spec.rule1?.big && p.spec.rule2?.big && p.spec.cta?.big && Array.isArray(p.narracao) && p.narracao.length === 13 && typeof p.legenda === 'string';
  if (!ok) throw new HttpError(400, 'Pauta fora do formato (13 linhas de narração, 4 cartões, hook1, hook2, rule1, rule2, cta, legenda)');
  return p;
}

// ---------- horários (fuso de Brasília) ----------
function spOffsetMin(d: Date) {
  const s = d.toLocaleString('en-US', { timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
  const [m, dd, y, hh, mm] = s.match(/\d+/g)!.map(Number);
  return Math.round((Date.UTC(y, m - 1, dd, hh, mm) - d.getTime()) / 60000);
}
const spDateStr = (d: Date) => d.toLocaleDateString('en-CA', { timeZone: TZ });
export function slotsAhead(horarios: string[], now: Date, hours = 48): Date[] {
  const out: Date[] = [];
  for (let k = 0; k < Math.ceil(hours / 24) + 1; k++) {
    const day = spDateStr(new Date(now.getTime() + k * 864e5));
    for (const h of horarios) {
      if (!/^\d{2}:\d{2}$/.test(h)) continue;
      const naive = new Date(`${day}T${h}:00Z`);
      const at = new Date(naive.getTime() - spOffsetMin(naive) * 60000);
      if (at.getTime() > now.getTime() + 30 * 60000 && at.getTime() <= now.getTime() + hours * 3600_000) out.push(at);
    }
  }
  return out.sort((a, b) => a.getTime() - b.getTime());
}

/** Garante posts na fila para as próximas 48 h de cada conta com automação ligada. */
export async function plan(now = new Date()) {
  await ensureBank();
  const contas = await db()(`select id, username, horarios, tema from ig_accounts where automacao and connected`);
  let criados = 0; const semPauta: string[] = [];
  for (const c of contas) {
    const tema = c.tema?.nicho;
    if (!tema) { semPauta.push(`@${c.username} (sem nicho definido)`); continue; }
    for (const at of slotsAhead(c.horarios ?? [], now)) {
      const has = await db()('select 1 from ig_posts where account_id = $1 and agendado_para = $2', [c.id, at.toISOString()]);
      if (has.length) continue;
      const p = (await db()(`update ig_pautas set usada_em = now() where id = (select id from ig_pautas where account_id = $1 and usada_em is null order by origem = 'banco' desc, created_at limit 1) and usada_em is null returning *`, [tema]))[0];
      if (!p) { semPauta.push(`@${c.username} (${tema})`); break; }
      await db()(`insert into ig_posts (id, account_id, pauta_id, titulo, spec, narracao, legenda, agendado_para) values ($1,$2,$3,$4,$5,$6,$7,$8) on conflict (account_id, agendado_para) do nothing`,
        ['pp_' + randomUUID(), c.id, p.id, p.titulo, JSON.stringify(p.spec), JSON.stringify(p.narracao), p.legenda, at.toISOString()]);
      criados++;
    }
  }
  if (semPauta.length) await kvSet('ig_alerta_pautas', { at: now.toISOString(), contas: [...new Set(semPauta)] });
  return { criados, semPauta: [...new Set(semPauta)] };
}

// ---------- narração ----------
export async function synthesize(lines: string[], voiceId: string, f: typeof fetch = fetch) {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) throw new HttpError(503, 'ElevenLabs não configurado (Configurações › Integrações)');
  const r = await f(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}/with-timestamps?output_format=mp3_44100_128`, {
    method: 'POST', headers: { 'xi-api-key': key, 'content-type': 'application/json' },
    body: JSON.stringify({ text: lines.join('\n'), model_id: TTS_MODEL, language_code: 'pt' }),
  });
  const j: any = await r.json().catch(() => ({}));
  if (!r.ok) throw new HttpError(502, `ElevenLabs: ${j?.detail?.message ?? j?.detail?.status ?? r.status}`);
  return { audio_base64: j.audio_base64 as string, alignment: j.alignment ?? null };
}

// ---------- etapas chamadas pelo GitHub Actions ----------
const STALE_MIN = 40, MAX_TRIES = 3;
export async function claim(now = new Date(), f: typeof fetch = fetch) {
  if (!process.env.ELEVENLABS_API_KEY) return { job: null, motivo: 'ElevenLabs não configurado' };
  const row = (await db()(`update ig_posts set status = 'gerando', claimed_at = now(), updated_at = now() where id = (
      select p.id from ig_posts p join ig_accounts a on a.id = p.account_id where p.status = 'fila' and a.automacao and p.agendado_para <= $1 order by p.agendado_para limit 1) and status = 'fila' returning *`,
    [new Date(now.getTime() + 26 * 3600_000).toISOString()]))[0];
  if (!row) return { job: null };
  const acc = (await db()('select username, voice_id from ig_accounts where id = $1', [row.account_id]))[0];
  try {
    const tts = await synthesize(row.narracao, acc?.voice_id || DEFAULT_VOICE, f);
    return { job: { id: row.id, spec: row.spec, narracao: row.narracao, handle: acc ? `@${acc.username}` : null, ...tts } };
  } catch (e: any) { await fail(row.id, e.message); throw e; }
}
export async function uploadTokens(id: string) {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) throw new HttpError(503, 'Vercel Blob não conectado');
  const row = (await db()(`select id from ig_posts where id = $1 and status = 'gerando'`, [id]))[0];
  if (!row) throw new HttpError(404, 'Post não está sendo gerado');
  const validUntil = Date.now() + 20 * 60_000;
  const mk = async (ext: string, contentType: string) => {
    const pathname = `reels/${id}-${Date.now().toString(36)}.${ext}`;
    return { pathname, contentType, token: await generateClientTokenFromReadWriteToken({ token, pathname, validUntil, allowedContentTypes: [contentType], maximumSizeInBytes: 200 * 1024 * 1024 } as any) };
  };
  return { video: await mk('mp4', 'video/mp4'), capa: await mk('jpg', 'image/jpeg') };
}
const blobHost = (u: string) => { try { const h = new URL(u).hostname; return h.endsWith('.public.blob.vercel-storage.com'); } catch { return false; } };
export async function done(id: string, videoUrl: string, capaUrl: string) {
  if (!blobHost(videoUrl) || !blobHost(capaUrl)) throw new HttpError(400, 'URL fora do Vercel Blob');
  const r = await db()(`update ig_posts set status = 'pronto', video_url = $2, capa_url = $3, erro = null, updated_at = now() where id = $1 and status = 'gerando' returning id`, [id, videoUrl, capaUrl]);
  if (!r.length) throw new HttpError(409, 'Post não estava sendo gerado');
  return { ok: true };
}
export async function fail(id: string, erro: string) {
  await db()(`update ig_posts set tentativas = tentativas + 1, erro = $2, status = case when tentativas + 1 >= $3 then 'erro' else 'fila' end, updated_at = now() where id = $1 and status in ('gerando', 'publicando', 'pronto')`, [id, String(erro).slice(0, 500), MAX_TRIES]);
  return { ok: true };
}

/** Rodada da automação: devolve à fila o que travou, planeja, publica o que venceu e atualiza as contas 2× por dia. */
export async function tick(now = new Date(), f: typeof fetch = fetch) {
  const out: any = { publicados: [], processando: [], erros: [] };
  await db()(`update ig_posts set status = 'fila', updated_at = now() where status = 'gerando' and claimed_at < $1`, [new Date(now.getTime() - STALE_MIN * 60000).toISOString()]);
  const last = await igLastSync();
  if (!last || now.getTime() - new Date(last.at).getTime() > 12 * 3600_000) { try { const d = await igSync(f); out.sync = d.contas.length; } catch (e: any) { out.syncErro = e.message; } }
  if ((await kvGet<{ pausado: boolean }>('ig_pausa'))?.pausado) return { ...out, pausado: true };
  out.plano = await plan(now);
  const due = await db()(`select p.*, a.id as ig from ig_posts p join ig_accounts a on a.id = p.account_id
     where a.automacao and a.connected and ((p.status = 'pronto' and p.agendado_para <= $1) or p.status = 'publicando') order by p.agendado_para limit 3`, [now.toISOString()]);
  for (const p of due) {
    try {
      await db()(`update ig_posts set status = 'publicando', updated_at = now() where id = $1`, [p.id]);
      const r = await igPublishReel({ igId: p.ig, videoUrl: p.video_url, coverUrl: p.capa_url, caption: p.legenda, containerId: p.container_id },
        { f, waitMs: 25_000, onContainer: async c => { await db()('update ig_posts set container_id = $2 where id = $1', [p.id, c]); } });
      if (r.estado === 'publicado') {
        await db()(`update ig_posts set status = 'publicado', media_id = $2, permalink = $3, publicado_em = now(), erro = null, updated_at = now() where id = $1`, [p.id, (r as any).mediaId, (r as any).permalink]);
        await audit('Automação', 'Instagram: Reel publicado', p.titulo, '', '', (r as any).permalink ?? '', 'Real');
        out.publicados.push(p.id);
      } else out.processando.push(p.id);
    } catch (e: any) {
      // container recusado não se reaproveita: a próxima tentativa cria outro
      await db()('update ig_posts set container_id = null where id = $1', [p.id]);
      await db()(`update ig_posts set tentativas = tentativas + 1, erro = $2, status = case when tentativas + 1 >= $3 then 'erro' else 'pronto' end, updated_at = now() where id = $1`, [p.id, String(e.message).slice(0, 500), MAX_TRIES]);
      out.erros.push({ id: p.id, erro: e.message });
    }
  }
  await kvSet('ig_last_tick', { at: now.toISOString(), ...out, plano: out.plano });
  return out;
}

export async function addPauta(b: any, autor: string) {
  const tema = String(b?.tema ?? '');
  if (!(TEMAS as readonly string[]).includes(tema)) throw new HttpError(400, `Nicho inválido: use ${TEMAS.join(', ')}`);
  const p = validatePauta(b);
  const id = 'pt_' + randomUUID();
  await db()(`insert into ig_pautas (id, account_id, titulo, spec, narracao, legenda, origem) values ($1,$2,$3,$4,$5,$6,$7)`, [id, tema, p.titulo, JSON.stringify(p.spec), JSON.stringify(p.narracao), p.legenda, autor === 'Hermes' ? 'hermes' : 'painel']);
  await audit(autor, 'Instagram: nova pauta', p.titulo, '', '', tema, 'Real');
  return { id, titulo: p.titulo, tema };
}
