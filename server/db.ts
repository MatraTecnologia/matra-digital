// Acesso ao Postgres (Neon via HTTP). Em testes, um driver alternativo (PGlite) é injetado.
import { neon } from '@neondatabase/serverless';

export type Q = <T = any>(text: string, params?: unknown[]) => Promise<T[]>;
let driver: Q | null = null;
export function setDriver(q: Q) { driver = q; schemaReady = null; }
export function db(): Q {
  if (driver) return driver;
  const url = process.env.DATABASE_URL;
  if (!url) throw new HttpError(503, 'DATABASE_URL não configurada');
  const sql = neon(url);
  driver = (text, params = []) => sql.query(text, params as any[]) as any;
  return driver;
}

export class HttpError extends Error { constructor(public status: number, msg: string) { super(msg); } }

export const SCHEMA = [
  `create table if not exists users (id text primary key, email text unique not null, name text not null, role text not null default 'conteudo', pass_hash text not null, created_at timestamptz not null default now(), last_login timestamptz)`,
  `create table if not exists app_state (id int primary key, doc jsonb not null, version int not null default 1, updated_at timestamptz not null default now(), updated_by text)`,
  `create table if not exists kv (k text primary key, v jsonb not null, updated_at timestamptz not null default now())`,
  `create table if not exists orders (order_id text primary key, parent_order_id text, status text not null, product_id text, product_name text, created_at timestamptz, approved_at timestamptz, refunded_at timestamptz, net_cents int, gross_cents int, fee_cents int, payment_method text, utm_source text, utm_medium text, utm_campaign text, utm_content text, utm_term text, src text, sck text, source text not null, raw jsonb, updated_at timestamptz not null default now())`,
  `create index if not exists orders_created_idx on orders (created_at)`,
  `alter table orders add column if not exists buyer_city text`,
  `alter table orders add column if not exists buyer_state text`,
  `alter table orders add column if not exists buyer_country text`,
  `create table if not exists order_events (id bigserial primary key, order_id text, event_type text, status text, signature_ok boolean not null, received_at timestamptz not null default now(), raw jsonb)`,
  `create table if not exists meta_insights (date date not null, ad_id text not null, account_id text, campaign_id text, campaign_name text, adset_id text, adset_name text, ad_name text, spend_cents int not null default 0, impressions int not null default 0, clicks int not null default 0, link_clicks int not null default 0, landing_views int not null default 0, initiated int not null default 0, pixel_purchases int not null default 0, updated_at timestamptz not null default now(), primary key (date, ad_id))`,
  `create index if not exists meta_insights_campaign_idx on meta_insights (campaign_id, date)`,
  `create table if not exists meta_objects (id text primary key, level text not null, account_id text, parent_id text, campaign_id text, name text, status text, effective_status text, daily_budget_cents int, lifetime_budget_cents int, objective text, updated_at timestamptz not null default now())`,
  `create table if not exists campaign_settings (campaign_id text primary key, product_id text, loss_limit_cents int, cpa_ref_cents int, updated_by text, updated_at timestamptz not null default now())`,
  `create table if not exists products (id text primary key, name text not null, niche text, subcategory text, updated_at timestamptz not null default now())`,
  `create table if not exists sync_runs (id bigserial primary key, source text not null, started_at timestamptz not null default now(), finished_at timestamptz, ok boolean, detail text)`,
  `create table if not exists hermes_recs (id text primary key, created_at timestamptz not null default now(), severity text not null, title text not null, evidence jsonb not null default '[]', action text not null, needs_approval boolean not null default false, campaign_id text, ad_id text, impact_cents int, status text not null default 'aberta', decided_by text, decided_at timestamptz, decision_note text)`,
  `create table if not exists actions (id text primary key, key text unique not null, kind text not null, target_id text not null, target_name text, payload jsonb, status text not null default 'proposta', reason text, requested_by text not null, approved_by text, result text, created_at timestamptz not null default now(), updated_at timestamptz not null default now())`,
  `create table if not exists audit (id bigserial primary key, ts timestamptz not null default now(), author text not null, action text not null, target text, reason text, before text, after text, effect text)`,
  `alter table products add column if not exists included boolean`,
  `alter table products add column if not exists operation text`,
  `alter table campaign_settings add column if not exists included boolean`,
  `create table if not exists ig_accounts (id text primary key, username text not null, name text, page_id text, page_name text, followers int, posts int, picture text, connected boolean not null default true, automacao boolean not null default false, horarios text[] not null default '{09:00,18:30}', tema jsonb not null default '{}', voice_id text, updated_at timestamptz not null default now())`,
  `create table if not exists ig_pautas (id text primary key, account_id text, formato text not null default '4-treinos', titulo text not null, spec jsonb not null, narracao jsonb not null, legenda text not null, usada_em timestamptz, origem text not null default 'banco', created_at timestamptz not null default now())`,
  `create table if not exists ig_posts (id text primary key, account_id text not null, pauta_id text, formato text not null default '4-treinos', titulo text not null, spec jsonb not null, narracao jsonb not null, legenda text not null, agendado_para timestamptz not null, status text not null default 'fila', video_url text, capa_url text, container_id text, media_id text, permalink text, erro text, tentativas int not null default 0, claimed_at timestamptz, publicado_em timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now())`,
  `create index if not exists ig_posts_status_idx on ig_posts (status, agendado_para)`,
  `create unique index if not exists ig_posts_slot_idx on ig_posts (account_id, agendado_para)`,
];
let schemaReady: Promise<void> | null = null;
export function ensureSchema() {
  if (!schemaReady) schemaReady = (async () => { const q = db(); for (const s of SCHEMA) await q(s); })().catch(e => { schemaReady = null; throw e; });
  return schemaReady;
}

export async function kvGet<T>(k: string): Promise<T | null> { const r = await db()<{ v: T }>('select v from kv where k = $1', [k]); return r[0]?.v ?? null; }
export async function kvSet(k: string, v: unknown) { await db()('insert into kv (k, v, updated_at) values ($1, $2, now()) on conflict (k) do update set v = excluded.v, updated_at = now()', [k, JSON.stringify(v)]); }
export async function audit(author: string, action: string, target: string, reason = '', before = '', after = '', effect = '') {
  await db()('insert into audit (author, action, target, reason, before, after, effect) values ($1,$2,$3,$4,$5,$6,$7)', [author, action, target, reason, before, after, effect]);
}
export async function runSync<T>(source: string, fn: () => Promise<T>): Promise<T> {
  const [r] = await db()<{ id: number }>('insert into sync_runs (source) values ($1) returning id', [source]);
  try { const out = await fn(); await db()('update sync_runs set finished_at = now(), ok = true, detail = $2 where id = $1', [r.id, JSON.stringify(out).slice(0, 2000)]); return out; }
  catch (e: any) { await db()('update sync_runs set finished_at = now(), ok = false, detail = $2 where id = $1', [r.id, String(e?.message ?? e).slice(0, 2000)]); throw e; }
}
