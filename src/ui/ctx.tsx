import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { CheckCircle2, AlertTriangle, Copy } from 'lucide-react';
import { ds } from '../data/dataset';
import { addDays, todaySP } from '../lib/format';
import { Dialog, Btn } from './kit';

export type Base = 'informados' | 'simulacao' | 'reais';
export type Canal = 'todos' | 'pago' | 'organico' | 'desconhecida';
export type Filters = { base: Base; preset: string; from: string | null; to: string | null; nicho: string; pageId: string; productId: string; canal: Canal; comparar: boolean };
export type Params = { campaignId?: string; adId?: string; productId?: string; opId?: string; tab?: string; contentId?: string; recId?: string; kpi?: string };
export type View = 'visao-geral' | 'ao-vivo' | 'operacoes' | 'nova-operacao' | 'conteudo' | 'trafego' | 'vendas' | 'hermes' | 'configuracoes';
export const VIEWS: View[] = ['visao-geral', 'ao-vivo', 'operacoes', 'nova-operacao', 'conteudo', 'trafego', 'vendas', 'hermes', 'configuracoes'];

/** Na base real, os períodos terminam hoje (tempo real); na simulação, no último dia completo da base. */
export function presetRange(p: string): { from: string | null; to: string | null } {
  const real = ds().kind === 'real';
  const today = todaySP();
  if (p === 'hoje') return { from: today, to: today };
  if (p === 'ontem') { const y = real ? addDays(today, -1) : ds().end; return { from: y, to: y }; }
  const end = real ? today : ds().end;
  const n = { '3': 3, '7': 7, '14': 14, '30': 30 }[p];
  if (!n) return { from: null, to: null };
  return { from: addDays(end, -(n - 1)), to: end };
}
export const DEFAULT_FILTERS: Filters = { base: 'informados', preset: 'tudo', from: null, to: null, nicho: '', pageId: '', productId: '', canal: 'todos', comparar: false };
export const dataDefault = (base: 'simulacao' | 'reais'): Filters => ({ ...DEFAULT_FILTERS, base, preset: '7', ...presetRange('7') });
export const REAL_DEFAULT = (): Filters => ({ ...DEFAULT_FILTERS, base: 'reais', preset: '7', ...presetRange('7') });

type Toast = { id: number; text: string; tone: 'ok' | 'warn' };
type Ctx = {
  view: View; params: Params; filters: Filters; history: { view: View; params: Params; filters: Filters }[];
  go: (v: View, o?: { params?: Params; filters?: Partial<Filters> }) => void; back: () => void;
  setFilters: (f: Partial<Filters>) => void; setParams: (p: Params) => void;
  toast: (text: string, tone?: 'ok' | 'warn') => void; copy: (text: string, label?: string) => void;
};
const C = createContext<Ctx>(null as any);
export const useApp = () => useContext(C);

const viewFromHash = (): View => { const h = (typeof location !== 'undefined' ? location.hash.slice(1) : '') as View; return VIEWS.includes(h) ? h : 'visao-geral'; };

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [view, setView] = useState<View>(viewFromHash());
  const [params, setParamsRaw] = useState<Params>(() => { try { const s = localStorage.getItem('matra-digital:params'); if (s) return JSON.parse(s); } catch { } return {}; });
  const setParams = (p: Params) => { setParamsRaw(p); try { localStorage.setItem('matra-digital:params', JSON.stringify(p)); } catch { } };
  const [filters, setF] = useState<Filters>(() => { try { const s = localStorage.getItem('matra-digital:filters'); if (s) return { ...DEFAULT_FILTERS, ...JSON.parse(s) }; } catch { } return DEFAULT_FILTERS; });
  const [history, setHistory] = useState<Ctx['history']>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [copyText, setCopyText] = useState<{ text: string; label: string } | null>(null);

  useEffect(() => { const h = () => setView(viewFromHash()); window.addEventListener('hashchange', h); return () => window.removeEventListener('hashchange', h); }, []);
  useEffect(() => { const h = (e: Event) => toast((e as CustomEvent).detail, 'warn'); window.addEventListener('md-toast', h); return () => window.removeEventListener('md-toast', h); }, []);
  useEffect(() => { try { localStorage.setItem('matra-digital:filters', JSON.stringify(filters)); } catch { } }, [filters]);

  const go: Ctx['go'] = (v, o) => {
    setHistory(h => [...h.slice(-19), { view, params, filters }]);
    setParams(o?.params ?? {});
    if (o?.filters) setF(f => ({ ...f, ...o.filters }));
    if (location.hash.slice(1) !== v) location.hash = v; setView(v);
    window.scrollTo?.(0, 0);
  };
  const back = () => setHistory(h => {
    const last = h[h.length - 1];
    if (!last) return h;
    setF(last.filters); setParams(last.params);
    if (location.hash.slice(1) !== last.view) location.hash = last.view; setView(last.view);
    return h.slice(0, -1);
  });
  const toast = useCallback((text: string, tone: 'ok' | 'warn' = 'ok') => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, text, tone }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 5200);
  }, []);
  const copy = (text: string, label = 'Texto') => {
    const done = () => toast(`${label} copiado para a área de transferência.`);
    try { navigator.clipboard.writeText(text).then(done, () => setCopyText({ text, label })); } catch { setCopyText({ text, label }); }
  };
  return <C.Provider value={{ view, params, filters, history, go, back, setFilters: f => setF(x => ({ ...x, ...f })), setParams, toast, copy }}>
    {children}
    <div className="toasts" aria-live="polite">{toasts.map(t => <div key={t.id} className="toast">{t.tone === 'ok' ? <CheckCircle2 size={16} color="#4cc77a" /> : <AlertTriangle size={16} color="#e5a840" />}<span>{t.text}</span></div>)}</div>
    <Dialog open={!!copyText} title={`Copiar ${copyText?.label ?? ''}`} onClose={() => setCopyText(null)}>
      <p className="muted small">A cópia automática foi bloqueada pelo navegador. Selecione o texto abaixo e copie.</p>
      <textarea readOnly value={copyText?.text ?? ''} style={{ minHeight: 220, fontFamily: 'ui-monospace,monospace', fontSize: 12 }} onFocus={e => e.currentTarget.select()} />
    </Dialog>
  </C.Provider>;
}

export function CopyBtn({ text, label, children }: { text: () => string; label: string; children?: React.ReactNode }) {
  const { copy } = useApp();
  return <Btn sm onClick={() => copy(text(), label)}><Copy size={14} />{children ?? 'Copiar'}</Btn>;
}
