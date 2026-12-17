// Cliente do backend (Vercel). Sem backend (prévia de artefato), o app segue em modo demonstração local.
import { useSyncExternalStore } from 'react';
import { getState, setRemoteState, onLocalChange, State } from './store';
import { buildReal, setReal, RealInput } from './data/dataset';

export type SUser = { id: string; name: string; email: string; role: 'admin' | 'trafego' | 'conteudo' };
export type ServerInfo = { mode: 'checking' | 'local' | 'login' | 'server'; user?: SUser; needsSetup?: boolean; error?: string; dataAt?: string; loadingData?: boolean; status?: any };
let info: ServerInfo = { mode: 'checking' };
const subs = new Set<() => void>();
const set = (p: Partial<ServerInfo>) => { info = { ...info, ...p }; subs.forEach(f => f()); };
export const useServer = () => useSyncExternalStore(cb => { subs.add(cb); return () => { subs.delete(cb); }; }, () => info, () => info);
export const serverInfo = () => info;

export async function api<T = any>(path: string, init: RequestInit = {}): Promise<T> {
  const r = await fetch(`/api/${path}`, { credentials: 'same-origin', ...init, headers: { ...(init.body ? { 'content-type': 'application/json' } : {}), ...(init.headers ?? {}) } });
  const ct = r.headers.get('content-type') ?? '';
  const body = ct.includes('json') ? await r.json() : null;
  if (!r.ok) { const e: any = new Error(body?.erro ?? `Erro ${r.status}`); e.status = r.status; e.body = body; throw e; }
  return body as T;
}

let version = 0;
let saveTimer: any = null;
let saving = false;
export async function boot() {
  try {
    const r = await fetch('/api/auth/me', { credentials: 'same-origin' });
    if (!(r.headers.get('content-type') ?? '').includes('json')) return set({ mode: 'local' });
    const j = await r.json();
    if (r.status === 401) return set({ mode: 'login', needsSetup: !!j.needsSetup });
    if (!r.ok) return set({ mode: 'local', error: j.erro });
    await enter(j.user);
  } catch { set({ mode: 'local' }); }
}
async function enter(user: SUser) {
  set({ mode: 'server', user });
  await loadState();
  void loadData();
  void loadStatus();
  setInterval(() => { void loadData(); }, 60_000);
  window.addEventListener('md-reload-data', () => { void loadData(); });
  window.addEventListener('focus', () => { void loadState(); });
}
export async function login(email: string, password: string) { const j = await api('auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }); await enter(j.user); }
export async function setup(code: string, name: string, email: string, password: string) { const j = await api('auth/setup', { method: 'POST', body: JSON.stringify({ code, name, email, password }) }); await enter(j.user); }
export async function logout() { await api('auth/logout', { method: 'POST' }); location.reload(); }

function withUsers(doc: State, users: SUser[], me: SUser): State {
  return { ...doc, users: users.map(u => ({ id: u.id, nome: u.name, roleId: u.role })), userId: me.id };
}
export async function loadState() {
  if (info.mode !== 'server' || saving) return;
  const [st, us] = await Promise.all([api<{ doc: State | null; version: number }>('state'), api<{ users: SUser[] }>('users')]);
  if (!st.doc) { version = 0; await save(withUsers(getState(), us.users, info.user!)); return; }
  version = st.version;
  setRemoteState(withUsers(st.doc, us.users, info.user!));
}
async function save(doc: State) {
  saving = true;
  try { const j = await api<{ version: number }>('state', { method: 'PUT', body: JSON.stringify({ doc, version }) }); version = j.version; }
  catch (e: any) {
    if (e.status === 409) { saving = false; await loadState(); window.dispatchEvent(new CustomEvent('md-toast', { detail: 'Outra pessoa salvou alterações. A tela foi atualizada; refaça a última edição se ela não aparecer.' })); }
    else window.dispatchEvent(new CustomEvent('md-toast', { detail: 'Não foi possível salvar no servidor: ' + e.message }));
  } finally { saving = false; }
}
onLocalChange(() => {
  if (info.mode !== 'server') return;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => void save(getState()), 800);
});

export async function loadData() {
  if (info.mode !== 'server') return;
  set({ loadingData: true });
  try { const inp = await api<RealInput>('data'); setReal(buildReal(inp)); set({ dataAt: inp.lastSync, loadingData: false }); }
  catch (e: any) { set({ loadingData: false, error: e.message }); }
}
export async function loadStatus() { if (info.mode !== 'server') return; try { set({ status: await api('integrations/status') }); } catch { /* sem permissão */ } }
