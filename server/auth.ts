// Senhas (scrypt), sessão em cookie assinado (HMAC-SHA256) e papéis.
import { scryptSync, randomBytes, timingSafeEqual, createHmac } from 'node:crypto';
import { db, HttpError } from './db';
import { getSecret } from './secrets';

export type Role = 'admin' | 'trafego' | 'conteudo';
export type User = { id: string; email: string; name: string; role: Role };
export const PERMS: Record<Role, string[]> = {
  admin: ['criar-operacao', 'aprovar-conteudo', 'propor-midia', 'aprovar-midia', 'financeiro', 'configurar'],
  trafego: ['criar-operacao', 'propor-midia'],
  conteudo: ['criar-operacao', 'aprovar-conteudo'],
};
export const can = (u: User, p: string) => PERMS[u.role]?.includes(p) ?? false;

export function hashPassword(pw: string) { const salt = randomBytes(16); const h = scryptSync(pw, salt, 64); return `scrypt$${salt.toString('base64')}$${h.toString('base64')}`; }
export function checkPassword(pw: string, stored: string) {
  const [alg, s, h] = stored.split('$'); if (alg !== 'scrypt') return false;
  const want = Buffer.from(h, 'base64'); const got = scryptSync(pw, Buffer.from(s, 'base64'), want.length);
  return timingSafeEqual(want, got);
}
export const safeEq = (a: string, b: string) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); };

const COOKIE = 'md_session';
const secret = () => getSecret('SESSION_SECRET');
const b64u = (b: Buffer | string) => Buffer.from(b).toString('base64url');
export async function sessionCookie(uid: string, days = 7) {
  const payload = b64u(JSON.stringify({ uid, exp: Date.now() + days * 864e5 }));
  const sig = createHmac('sha256', await secret()).update(payload).digest('base64url');
  return `${COOKIE}=${payload}.${sig}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${days * 86400}`;
}
export const clearCookie = () => `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
export async function readSession(req: Request): Promise<string | null> {
  const c = (req.headers.get('cookie') ?? '').split(/;\s*/).find(x => x.startsWith(COOKIE + '='));
  if (!c) return null;
  const [payload, sig] = c.slice(COOKIE.length + 1).split('.');
  if (!payload || !sig) return null;
  const want = createHmac('sha256', await secret()).update(payload).digest('base64url');
  if (!safeEq(want, sig)) return null;
  try { const { uid, exp } = JSON.parse(Buffer.from(payload, 'base64url').toString()); return exp > Date.now() ? uid : null; } catch { return null; }
}
export async function currentUser(req: Request): Promise<User | null> {
  const uid = await readSession(req); if (!uid) return null;
  const r = await db()<User>('select id, email, name, role from users where id = $1', [uid]);
  return r[0] ?? null;
}
export async function requireUser(req: Request, perm?: string): Promise<User> {
  const u = await currentUser(req);
  if (!u) throw new HttpError(401, 'Faça login');
  if (perm && !can(u, perm)) throw new HttpError(403, 'Seu papel não permite esta ação');
  return u;
}
export async function bearerOk(req: Request, envName: string) {
  const want = envName === 'HERMES_MCP_TOKEN' ? await getSecret('HERMES_MCP_TOKEN') : process.env[envName]; const got = (req.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '');
  return !!want && want.length >= 16 && safeEq(want, got);
}
