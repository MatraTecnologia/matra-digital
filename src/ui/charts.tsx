import React, { useEffect, useRef, useState } from 'react';
import { brlFmt, dateShort } from '../lib/format';

export function LineChart({ data, series }: { data: { date: string;[k: string]: number | string }[]; series: { key: string; label: string; color: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(600);
  const [hover, setHover] = useState<number | null>(null);
  useEffect(() => { const el = ref.current; if (!el) return; const ro = new ResizeObserver(() => setW(el.clientWidth || 600)); ro.observe(el); return () => ro.disconnect(); }, []);
  const h = 240, pl = 64, pr = 12, pt = 12, pb = 26;
  const max = Math.max(1, ...data.flatMap(d => series.map(s => Number(d[s.key]))));
  const step = niceStep(max / 4);
  const top = Math.ceil(max / step) * step;
  const x = (i: number) => pl + (data.length <= 1 ? 0 : (i * (w - pl - pr)) / (data.length - 1));
  const y = (v: number) => pt + (h - pt - pb) * (1 - v / top);
  const every = Math.max(1, Math.ceil(data.length / Math.max(2, Math.floor((w - pl) / 60))));
  const hv = hover != null ? data[hover] : null;
  return <div ref={ref} style={{ position: 'relative' }}>
    <svg className="chart" width={w} height={h} role="img" aria-label={`Gráfico diário: ${series.map(s => s.label).join(' e ')}`}
      onMouseMove={e => { const r = (e.currentTarget as SVGElement).getBoundingClientRect(); const i = Math.round(((e.clientX - r.left - pl) / (w - pl - pr)) * (data.length - 1)); setHover(Math.max(0, Math.min(data.length - 1, i))); }} onMouseLeave={() => setHover(null)}>
      {Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step).map(v => <g key={v}><line x1={pl} x2={w - pr} y1={y(v)} y2={y(v)} stroke="var(--line)" /><text x={pl - 6} y={y(v) + 4} textAnchor="end">{brlFmt(v).replace(',00', '')}</text></g>)}
      {data.map((d, i) => i % every === 0 ? <text key={d.date} x={x(i)} y={h - 8} textAnchor="middle">{dateShort(d.date)}</text> : null)}
      {series.map(s => <polyline key={s.key} fill="none" stroke={s.color} strokeWidth={2} strokeLinejoin="round" points={data.map((d, i) => `${x(i)},${y(Number(d[s.key]))}`).join(' ')} />)}
      {hover != null && <line x1={x(hover)} x2={x(hover)} y1={pt} y2={h - pb} stroke="var(--muted)" strokeDasharray="3 3" />}
      {hover != null && series.map(s => <circle key={s.key} cx={x(hover)} cy={y(Number(data[hover][s.key]))} r={3.5} fill={s.color} />)}
    </svg>
    {hv && <div className="small" style={{ position: 'absolute', top: 6, left: Math.min(x(hover!) + 10, w - 190), background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: 8, padding: '6px 10px', pointerEvents: 'none' }}>
      <b>{dateShort(hv.date)}</b>{series.map(s => <div key={s.key}><span style={{ color: s.color }}>●</span> {s.label}: {brlFmt(Number(hv[s.key]))}</div>)}
    </div>}
    <div className="legend">{series.map(s => <span key={s.key}><i style={{ background: s.color }} />{s.label}</span>)}</div>
  </div>;
}
function niceStep(raw: number) { const p = Math.pow(10, Math.floor(Math.log10(Math.max(raw, 1)))); const n = raw / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p; }

/** Comparação por produto quando só há totais (sem série diária). */
export function CompareBars({ rows }: { rows: { label: string; receita: number; gasto: number; note?: string }[] }) {
  const max = Math.max(1, ...rows.flatMap(r => [r.receita, r.gasto]));
  return <div className="bars">
    {rows.map(r => <div key={r.label}>
      <div className="bar"><span>{r.label}</span><div className="track"><i style={{ width: `${(100 * r.receita) / max}%`, background: '#6a2dd8' }} /></div><span className="num">{brlFmt(r.receita)}</span></div>
      <div className="bar"><span className="muted small">{r.note ?? ''}</span><div className="track"><i style={{ width: `${(100 * r.gasto) / max}%`, background: '#8a8d9c' }} /></div><span className="num muted">{brlFmt(r.gasto)}</span></div>
    </div>)}
    <div className="legend"><span><i style={{ background: '#6a2dd8' }} />Receita líquida total</span><span><i style={{ background: '#8a8d9c' }} />Gasto de mídia</span></div>
  </div>;
}
