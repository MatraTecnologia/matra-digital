// Segredos internos: variável de ambiente, se existir; senão gerados uma vez e guardados no banco (nunca passam pelo navegador sem pedido de um admin).
import { randomBytes } from 'node:crypto';
import { kvGet, kvSet } from './db';
const cache = new Map<string, string>();
export const SECRET_NAMES = ['SESSION_SECRET', 'HERMES_MCP_TOKEN', 'KIWIFY_WEBHOOK_TOKEN'] as const;
export type SecretName = typeof SECRET_NAMES[number];
export async function getSecret(name: SecretName): Promise<string> {
  const env = process.env[name]; if (env && env.length >= 16) return env;
  if (cache.has(name)) return cache.get(name)!;
  let v = (await kvGet<{ v: string }>(`secret:${name}`))?.v;
  if (!v) { v = randomBytes(32).toString('base64url'); await kvSet(`secret:${name}`, { v }); v = (await kvGet<{ v: string }>(`secret:${name}`))!.v; }
  cache.set(name, v); return v;
}
export async function rotateSecret(name: SecretName): Promise<string> {
  if (process.env[name]) throw new Error(`${name} está definido na Vercel; troque por lá`);
  const v = randomBytes(32).toString('base64url'); await kvSet(`secret:${name}`, { v }); cache.set(name, v); return v;
}
export const secretFromEnv = (name: SecretName) => !!process.env[name];
