// Credenciais das integrações digitadas pelo admin no painel. Ficam cifradas (AES-256-GCM) no banco e valem
// como variáveis de ambiente; uma variável definida na Vercel sempre tem prioridade sobre a do painel.
import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';
import { kvGet, kvSet, HttpError } from './db';

export const CRED_KEYS = ['KIWIFY_CLIENT_ID', 'KIWIFY_CLIENT_SECRET', 'KIWIFY_ACCOUNT_ID', 'KIWIFY_AMOUNT_UNIT', 'META_ACCESS_TOKEN', 'META_AD_ACCOUNT_IDS', 'GA4_PROPERTY_IDS', 'GA4_SERVICE_ACCOUNT_JSON', 'ELEVENLABS_API_KEY'] as const;
export type CredKey = typeof CRED_KEYS[number];
/** Segredos nunca voltam ao navegador; os demais são identificadores e aparecem por inteiro. */
export const SECRET_KEYS: CredKey[] = ['KIWIFY_CLIENT_SECRET', 'META_ACCESS_TOKEN', 'GA4_SERVICE_ACCOUNT_JSON', 'ELEVENLABS_API_KEY'];

const KV = 'integration_creds';
const TTL = 30_000;
const fromEnv = new Set<CredKey>(CRED_KEYS.filter(k => !!process.env[k]));
const injected = new Set<CredKey>();
let loadedAt = 0, loadedVersion = -1;

function key(): Buffer {
  const base = process.env.CREDS_KEY || process.env.CRON_SECRET || process.env.DATABASE_URL;
  if (!base) throw new HttpError(503, 'Defina CRON_SECRET na Vercel para guardar credenciais pelo painel');
  return createHash('sha256').update(`matra-digital:creds:${base}`).digest();
}
const seal = (obj: unknown) => { const iv = randomBytes(12); const c = createCipheriv('aes-256-gcm', key(), iv); const ct = Buffer.concat([c.update(JSON.stringify(obj), 'utf8'), c.final()]); return [iv, c.getAuthTag(), ct].map(b => b.toString('base64url')).join('.'); };
const open = (s: string): Record<string, string> => { const [iv, tag, ct] = s.split('.').map(x => Buffer.from(x, 'base64url')); const d = createDecipheriv('aes-256-gcm', key(), iv); d.setAuthTag(tag); return JSON.parse(Buffer.concat([d.update(ct), d.final()]).toString('utf8')); };

type Stored = { v: number; data: string; updatedAt: string; updatedBy: string };
async function readStored(): Promise<{ values: Partial<Record<CredKey, string>>; meta: Stored | null }> {
  const s = await kvGet<Stored>(KV);
  if (!s) return { values: {}, meta: null };
  try { return { values: open(s.data) as any, meta: s }; } catch { return { values: {}, meta: s }; }
}

/** Aplica as credenciais do painel em process.env (sem sobrescrever a Vercel). Barato: relê no máximo a cada 30 s. */
export async function applyCreds(force = false) {
  if (!force && Date.now() - loadedAt < TTL) return;
  const { values, meta } = await readStored().catch(() => ({ values: {}, meta: null } as Awaited<ReturnType<typeof readStored>>));
  loadedAt = Date.now();
  if (meta && meta.v === loadedVersion && !force) return;
  loadedVersion = meta?.v ?? -1;
  for (const k of injected) if (!fromEnv.has(k)) delete process.env[k];
  injected.clear();
  for (const k of CRED_KEYS) { const v = values[k]; if (v && !fromEnv.has(k)) { process.env[k] = v; injected.add(k); } }
}

const mask = (k: CredKey, v: string) => (SECRET_KEYS.includes(k) ? (k === 'GA4_SERVICE_ACCOUNT_JSON' ? 'arquivo JSON guardado' : `••••${v.slice(-4)}`) : v);
export async function credsStatus() {
  const { values, meta } = await readStored();
  const out: Record<string, { origem: 'vercel' | 'painel' | null; valor: string | null }> = {};
  for (const k of CRED_KEYS) {
    if (fromEnv.has(k)) out[k] = { origem: 'vercel', valor: SECRET_KEYS.includes(k) ? 'definido na Vercel' : process.env[k] ?? '' };
    else if (values[k]) out[k] = { origem: 'painel', valor: mask(k, values[k]!) };
    else out[k] = { origem: null, valor: null };
  }
  return { campos: out, atualizadoEm: meta?.updatedAt ?? null, atualizadoPor: meta?.updatedBy ?? null };
}

/** Valida e normaliza um valor. Lança HttpError(400) com a mensagem para o admin. */
export function normalizeCred(k: CredKey, raw: string): string {
  const v = raw.trim();
  switch (k) {
    case 'KIWIFY_AMOUNT_UNIT': if (!['centavos', 'reais'].includes(v)) throw new HttpError(400, 'Unidade da Kiwify: centavos ou reais'); return v;
    case 'META_AD_ACCOUNT_IDS': {
      const ids = v.split(/[\s,;]+/).map(s => s.replace(/^act_/, '')).filter(Boolean);
      if (!ids.length || ids.some(s => !/^\d{5,25}$/.test(s))) throw new HttpError(400, 'Contas de anúncio: só números (ex.: 123456789012345), separadas por vírgula');
      return ids.join(',');
    }
    case 'GA4_PROPERTY_IDS': {
      const ids = v.split(/[\s,;]+/).map(s => s.replace(/^properties\//, '')).filter(Boolean);
      if (!ids.length || ids.some(s => !/^\d{6,15}$/.test(s))) throw new HttpError(400, 'ID da propriedade do GA4: só números (não use o G-XXXX)');
      return ids.join(',');
    }
    case 'GA4_SERVICE_ACCOUNT_JSON': {
      let j: any; try { j = JSON.parse(v); } catch { throw new HttpError(400, 'O arquivo da conta de serviço não é um JSON válido'); }
      if (j.type !== 'service_account' || !j.client_email || !String(j.private_key ?? '').includes('PRIVATE KEY')) throw new HttpError(400, 'Use o arquivo .json da chave da conta de serviço (tipo service_account)');
      return JSON.stringify({ type: j.type, project_id: j.project_id, private_key_id: j.private_key_id, private_key: j.private_key, client_email: j.client_email });
    }
    case 'ELEVENLABS_API_KEY': if (!/^[A-Za-z0-9_\-]{20,}$/.test(v)) throw new HttpError(400, 'Chave do ElevenLabs inválida (copie em elevenlabs.io › Developers › API Keys)'); return v;
    case 'META_ACCESS_TOKEN': if (!/^[A-Za-z0-9_\-|.]{40,}$/.test(v)) throw new HttpError(400, 'Token da Meta inválido (cole o token do usuário do sistema, sem espaços)'); return v;
    default: if (v.length < 4 || v.length > 300 || /\s/.test(v)) throw new HttpError(400, `${k}: valor inválido`); return v;
  }
}

/** Grava as mudanças (string = definir, null = apagar). Devolve as chaves alteradas, nunca os valores. */
export async function saveCreds(changes: Record<string, unknown>, author: string): Promise<CredKey[]> {
  const { values, meta } = await readStored();
  const changed: CredKey[] = [];
  for (const [k, raw] of Object.entries(changes)) {
    if (!(CRED_KEYS as readonly string[]).includes(k)) throw new HttpError(400, `Campo desconhecido: ${k}`);
    const ck = k as CredKey;
    if (fromEnv.has(ck)) throw new HttpError(409, `${ck} está definido na Vercel; troque por lá`);
    if (raw === null || raw === '') { if (values[ck]) { delete values[ck]; changed.push(ck); } continue; }
    if (typeof raw !== 'string') throw new HttpError(400, `${ck}: valor inválido`);
    values[ck] = normalizeCred(ck, raw); changed.push(ck);
  }
  if (changed.length) {
    await kvSet(KV, { v: (meta?.v ?? 0) + 1, data: seal(values), updatedAt: new Date().toISOString(), updatedBy: author } satisfies Stored);
    await applyCreds(true);
  }
  return changed;
}
export const __test = { reset: () => { loadedAt = 0; loadedVersion = -1; injected.clear(); } };
