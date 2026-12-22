// Instagram (API de publicação de conteúdo da Meta): descobre as contas ligadas às páginas do usuário do sistema
// e publica Reels (container → processamento → media_publish). Mesmo token da Meta usado nos anúncios.
import { db, HttpError, kvGet, kvSet } from './db';

const ver = () => process.env.META_API_VERSION || 'v26.0';
export const IG_SCOPES = ['instagram_basic', 'instagram_content_publish', 'pages_show_list', 'pages_read_engagement', 'business_management'];
const REQUIRED = ['instagram_basic', 'instagram_content_publish'];

async function g(path: string, params: Record<string, string> = {}, method: 'GET' | 'POST' = 'GET', f: typeof fetch = fetch): Promise<any> {
  const token = process.env.META_ACCESS_TOKEN;
  if (!token) throw new HttpError(503, 'Token da Meta não configurado (Configurações › Integrações)');
  const base = path.startsWith('https://') ? path : `https://graph.facebook.com/${ver()}/${path}`;
  const q = new URLSearchParams({ ...params, access_token: token });
  const r = method === 'GET' ? await f(path.startsWith('https://') ? base : `${base}?${q}`) : await f(base, { method: 'POST', body: q });
  const j: any = await r.json().catch(() => ({}));
  if (!r.ok || j.error) { const e: any = new HttpError(502, `Instagram: ${j.error?.error_user_msg || j.error?.message || r.status}`); e.code = j.error?.code; e.subcode = j.error?.error_subcode; throw e; }
  return j;
}

export type IgAccount = { id: string; username: string; name: string | null; pageId: string; pageName: string; followers: number | null; posts: number | null; picture: string | null };

/** Permissões do token e contas do Instagram que ele alcança (páginas → instagram_business_account). */
export async function igDiscover(f: typeof fetch = fetch) {
  let granted: string[] = []; let permErro: string | null = null;
  try { const p = await g('me/permissions', {}, 'GET', f); granted = (p.data ?? []).filter((x: any) => x.status === 'granted').map((x: any) => x.permission); }
  catch (e: any) { permErro = e.message; }
  const contas: IgAccount[] = []; let erro: string | null = null;
  try {
    let j = await g('me/accounts', { fields: 'id,name,instagram_business_account{id,username,name,profile_picture_url,followers_count,media_count}', limit: '100' }, 'GET', f);
    for (let i = 0; i < 20; i++) {
      for (const pg of j.data ?? []) { const ig = pg.instagram_business_account; if (ig?.id) contas.push({ id: String(ig.id), username: ig.username ?? '', name: ig.name ?? null, pageId: String(pg.id), pageName: pg.name ?? '', followers: ig.followers_count ?? null, posts: ig.media_count ?? null, picture: ig.profile_picture_url ?? null }); }
      if (!j.paging?.next) break; j = await g(j.paging.next, {}, 'GET', f);
    }
  } catch (e: any) { erro = e.message; }
  const faltam = permErro ? [] : REQUIRED.filter(s => !granted.includes(s));
  return { permissoes: granted, faltam, permErro, contas, erro };
}

/** Grava as contas descobertas; conta que sumiu fica marcada como desconectada (não apaga a fila dela). */
export async function igSync(f: typeof fetch = fetch) {
  const d = await igDiscover(f);
  if (!d.erro) {
    const ids = d.contas.map(c => c.id);
    for (const c of d.contas) await db()(`insert into ig_accounts (id, username, name, page_id, page_name, followers, posts, picture, connected, updated_at) values ($1,$2,$3,$4,$5,$6,$7,$8,true,now())
      on conflict (id) do update set username = excluded.username, name = excluded.name, page_id = excluded.page_id, page_name = excluded.page_name, followers = excluded.followers, posts = excluded.posts, picture = excluded.picture, connected = true, updated_at = now()`,
      [c.id, c.username, c.name, c.pageId, c.pageName, c.followers, c.posts, c.picture]);
    await db()('update ig_accounts set connected = false, updated_at = now() where not (id = any($1))', [ids]);
    await kvSet('ig_last_sync', { at: new Date().toISOString(), faltam: d.faltam, permissoes: d.permissoes });
  }
  return d;
}

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

/** Publica um Reel. Etapas idempotentes: reaproveita o container já criado (status FINISHED) se a chamada anterior caiu no meio. */
export async function igPublishReel(p: { igId: string; videoUrl: string; coverUrl?: string | null; caption: string; containerId?: string | null }, opts: { f?: typeof fetch; waitMs?: number; onContainer?: (id: string) => Promise<void> } = {}) {
  const f = opts.f ?? fetch;
  let container = p.containerId ?? null;
  if (!container) {
    const params: Record<string, string> = { media_type: 'REELS', video_url: p.videoUrl, caption: p.caption.slice(0, 2200), share_to_feed: 'true' };
    if (p.coverUrl) params.cover_url = p.coverUrl;
    container = String((await g(`${p.igId}/media`, params, 'POST', f)).id);
    await opts.onContainer?.(container);
  }
  const deadline = Date.now() + (opts.waitMs ?? 45_000);
  let status = '';
  while (true) {
    const s = await g(container, { fields: 'status_code,status' }, 'GET', f);
    status = s.status_code;
    if (status === 'FINISHED' || status === 'PUBLISHED') break;
    if (status === 'ERROR' || status === 'EXPIRED') throw new HttpError(502, `Instagram recusou o vídeo (${status}: ${s.status ?? 'sem detalhe'})`);
    if (Date.now() > deadline) return { estado: 'processando' as const, container };
    await sleep(4000);
  }
  if (status === 'PUBLISHED') return { estado: 'publicado' as const, container, mediaId: null, permalink: null };
  const pub = await g(`${p.igId}/media_publish`, { creation_id: container }, 'POST', f);
  let permalink: string | null = null;
  try { permalink = (await g(String(pub.id), { fields: 'permalink' }, 'GET', f)).permalink ?? null; } catch { /* link é opcional */ }
  return { estado: 'publicado' as const, container, mediaId: String(pub.id), permalink };
}

export async function igQuota(igId: string, f: typeof fetch = fetch) {
  try { const j = await g(`${igId}/content_publishing_limit`, { fields: 'quota_usage,config' }, 'GET', f); const d = j.data?.[0]; return { usados: d?.quota_usage ?? null, limite: d?.config?.quota_total ?? 50 }; }
  catch { return { usados: null, limite: 50 }; }
}
export const igLastSync = () => kvGet<{ at: string; faltam: string[]; permissoes: string[] }>('ig_last_sync');
