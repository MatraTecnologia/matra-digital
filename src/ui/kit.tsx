import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, CircleSlash, Info, X as XClose, XCircle, FlaskConical, TrendingUp, TrendingDown, Minus, HelpCircle } from 'lucide-react';
import { brlFmt, xFmt, Ratio } from '../lib/format';
import { BAND_LABEL, BAND_TONE, Metrics } from '../lib/hermes';

export type Tone = 'pos' | 'neg' | 'warn' | 'acc' | 'sim' | 'neutral';
const TONE_ICON: Record<Tone, React.ReactNode> = {
  pos: <CheckCircle2 size={13} aria-hidden />, neg: <XCircle size={13} aria-hidden />, warn: <AlertTriangle size={13} aria-hidden />,
  acc: <Info size={13} aria-hidden />, sim: <FlaskConical size={13} aria-hidden />, neutral: <Minus size={13} aria-hidden />,
};
export function Badge({ tone = 'neutral', children, icon = true, title }: { tone?: Tone; children: React.ReactNode; icon?: boolean; title?: string }) {
  return <span className={'badge ' + tone} title={title}>{icon && TONE_ICON[tone]}{children}</span>;
}
export function SimTag() { return <Badge tone="sim">Simulação</Badge>; }

export function Btn({ kind, sm, children, ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { kind?: 'pri' | 'ghost' | 'danger'; sm?: boolean }) {
  return <button type="button" {...p} className={['btn', kind, sm && 'sm', p.className].filter(Boolean).join(' ')}>{children}</button>;
}

export const Money = ({ c, signed, className }: { c: number | null | undefined; signed?: boolean; className?: string }) => {
  if (c == null) return <span className={'num muted ' + (className ?? '')}>—</span>;
  const v = Math.round(c);
  const cls = signed ? (v > 0 ? 'pos' : v < 0 ? 'neg' : '') : '';
  return <span className={['num', cls, className].filter(Boolean).join(' ')}>{signed && v > 0 ? '+' : ''}{signed && v < 0 ? '−' + brlFmt(-v) : brlFmt(v)}</span>;
};
export const X = ({ r }: { r: Ratio | null }) => <span className={'num ' + (r ? '' : 'muted')}>{xFmt(r)}</span>;

export function BandBadge({ m, global }: { m: Metrics; global?: boolean }) {
  if (global) return <Badge tone="warn" title="Relação global (receita total ÷ mídia); não é ROAS pago">ROAS pago não confirmado</Badge>;
  return <Badge tone={BAND_TONE[m.band] === 'neutral' ? 'neutral' : BAND_TONE[m.band]}>{BAND_LABEL[m.band]}</Badge>;
}
export function MetaBadge({ m }: { m: Metrics }) {
  if (m.meta == null) return <Badge>Não aplicável</Badge>;
  return m.meta ? <Badge tone="pos">Meta atingida</Badge> : <Badge tone="neg" icon={false}><TrendingDown size={13} aria-hidden />Abaixo de 1,50x</Badge>;
}
export function Delta({ cur, prev, money = true, invert }: { cur: number; prev: number | null; money?: boolean; invert?: boolean }) {
  if (prev == null) return <em className="muted">sem período anterior</em>;
  const d = cur - prev;
  const good = invert ? d < 0 : d > 0;
  const Icon = d === 0 ? Minus : d > 0 ? TrendingUp : TrendingDown;
  return <em className={d === 0 ? 'muted' : good ? 'pos' : 'neg'}><Icon size={12} aria-hidden /> {money ? (d >= 0 ? '+' : '−') + brlFmt(Math.abs(Math.round(d))) : d} vs. anterior</em>;
}

export function Dialog({ open, title, children, onClose, actions }: { open: boolean; title: string; children: React.ReactNode; onClose: () => void; actions?: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    ref.current?.querySelector<HTMLElement>('button,input,select,textarea')?.focus();
    return () => window.removeEventListener('keydown', k);
  }, [open]);
  if (!open) return null;
  return <div className="dlg" role="dialog" aria-modal="true" aria-label={title} onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <div ref={ref}><h3>{title}</h3>{children}<div className="row" style={{ justifyContent: 'flex-end', marginTop: 14 }}>{actions ?? <Btn onClick={onClose}>Fechar</Btn>}</div></div>
  </div>;
}
export function Drawer({ open, title, onClose, children, extra }: { open: boolean; title: string; onClose: () => void; children: React.ReactNode; extra?: React.ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [open]);
  if (!open) return null;
  return <><div className="scrim" onClick={onClose} /><aside className="drawer" role="dialog" aria-label={title}>
    <header><h3>{title}</h3>{extra}<Btn kind="ghost" sm onClick={onClose} aria-label="Fechar"><XClose size={18} /></Btn></header>
    <div className="body">{children}</div></aside></>;
}

export function Tabs<T extends string>({ tabs, value, onChange }: { tabs: { id: T; label: string }[]; value: T; onChange: (t: T) => void }) {
  return <div className="tabs" role="tablist">{tabs.map(t => <button key={t.id} role="tab" aria-selected={t.id === value} onClick={() => onChange(t.id)}>{t.label}</button>)}</div>;
}
export function Seg<T extends string>({ opts, value, onChange, label }: { opts: { id: T; label: string }[]; value: T; onChange: (t: T) => void; label: string }) {
  return <div className="seg" role="group" aria-label={label}>{opts.map(o => <button key={o.id} aria-pressed={o.id === value} onClick={() => onChange(o.id)}>{o.label}</button>)}</div>;
}
export function Empty({ title, text, action, icon }: { title: string; text?: string; action?: React.ReactNode; icon?: React.ReactNode }) {
  return <div className="panel" style={{ textAlign: 'center', padding: 28 }}>{icon ?? <CircleSlash size={22} className="muted" />}<h3 style={{ margin: '6px 0' }}>{title}</h3>{text && <p className="muted">{text}</p>}{action}</div>;
}
export function Banner({ tone = 'acc', children, icon }: { tone?: 'sim' | 'warn' | 'neg' | 'acc'; children: React.ReactNode; icon?: React.ReactNode }) {
  const I = tone === 'sim' ? FlaskConical : tone === 'warn' ? AlertTriangle : tone === 'neg' ? XCircle : Info;
  return <div className={'banner ' + tone} role={tone === 'neg' ? 'alert' : undefined}>{icon ?? <I size={18} aria-hidden />}<div>{children}</div></div>;
}
export const Help = ({ t }: { t: string }) => <span title={t} aria-label={t} style={{ display: 'inline-flex' }}><HelpCircle size={13} className="muted" /></span>;

/** Bloqueia duplo clique / reenvio enquanto a ação roda. */
export function useOnce() {
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const run = async (fn: () => void | Promise<void>) => {
    if (lock.current) return;
    lock.current = true; setBusy(true);
    try { await fn(); } finally { setTimeout(() => { lock.current = false; setBusy(false); }, 600); }
  };
  return { busy, run };
}

export function useSort<T>(rows: T[], init: { key: keyof T | string; dir: 1 | -1 }, get: (r: T, k: string) => number | string) {
  const [s, setS] = useState(init);
  const sorted = [...rows].sort((a, b) => { const x = get(a, s.key as string), y = get(b, s.key as string); return (x < y ? -1 : x > y ? 1 : 0) * s.dir; });
  const th = (k: string, label: string, n?: boolean) => <th className={n ? 'n' : ''} aria-sort={s.key === k ? (s.dir === 1 ? 'ascending' : 'descending') : 'none'}>
    <button onClick={() => setS({ key: k, dir: s.key === k ? (s.dir === 1 ? -1 : 1) : -1 })}>{label}{s.key === k ? (s.dir === 1 ? ' ▲' : ' ▼') : ''}</button></th>;
  return { sorted, th };
}

export function Field({ label, children, inferred, hint }: { label: string; children: React.ReactNode; inferred?: boolean; hint?: string }) {
  return <label className="f"><span>{label}{inferred && <Badge tone="warn">inferido — confira</Badge>}{hint && <Help t={hint} />}</span>{children}</label>;
}
export function Skeleton({ lines = 3 }: { lines?: number }) { return <div className="stack-sm" aria-busy="true" aria-label="Carregando">{Array.from({ length: lines }, (_, i) => <div key={i} className="skel" style={{ width: `${90 - i * 12}%` }} />)}</div>; }
