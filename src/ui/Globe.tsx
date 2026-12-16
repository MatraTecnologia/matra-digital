// Globo interativo (canvas + d3-geo): arraste para girar, botões de zoom e foco no Brasil.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { geoOrthographic, geoPath, geoGraticule10, geoDistance, geoInterpolate } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
import world from 'world-atlas/countries-110m.json';
import { Plus, Minus, LocateFixed, Pause, Play } from 'lucide-react';

export type GlobePoint = { id: string; lat: number; lon: number; kind: 'visita' | 'pedido'; weight: number; label: string; fresh?: boolean };
const topo = world as any;
const LAND = feature(topo, topo.objects.countries) as any;
const BORDERS = mesh(topo, topo.objects.countries, (a: any, b: any) => a !== b) as any;
const SPHERE = { type: 'Sphere' } as any;
const GRAT = geoGraticule10();
const BRAZIL: [number, number] = [52, 13];

// Variáveis com light-dark() não são entendidas pelo canvas: resolve a cor final num elemento temporário.
const cssVar = (el: Element, name: string, fb: string) => {
  const probe = document.createElement('span'); probe.style.color = `var(${name}, ${fb})`; probe.style.display = 'none'; el.parentElement!.appendChild(probe);
  const c = getComputedStyle(probe).color; probe.remove(); return c || fb;
};

export default function Globe({ points, height: maxH = 420, label }: { points: GlobePoint[]; height?: number; label: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const st = useRef({ rot: [BRAZIL[0], BRAZIL[1]] as [number, number], zoom: 1, drag: null as null | { x: number; y: number; rot: [number, number] }, spin: true, t0: performance.now(), anim: null as null | { from: [number, number]; to: [number, number]; start: number }, proj: [] as { p: GlobePoint; x: number; y: number; r: number }[] });
  const [w, setW] = useState(600);
  const height = Math.min(maxH, Math.max(280, w));
  const [spin, setSpin] = useState(() => !(typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches));
  const [tip, setTip] = useState<{ x: number; y: number; text: string } | null>(null);
  const pts = useRef(points); pts.current = points;
  const maxW = useMemo(() => Math.max(1, ...points.filter(p => p.kind === 'visita').map(p => p.weight)), [points]);
  const maxRef = useRef(maxW); maxRef.current = maxW;
  st.current.spin = spin;

  useEffect(() => {
    const el = wrap.current; if (!el) return;
    const ro = new ResizeObserver(e => setW(Math.max(260, Math.floor(e[0].contentRect.width))));
    ro.observe(el); return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const c = canvas.current; if (!c) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = w * dpr; c.height = height * dpr;
    const ctx = c.getContext('2d')!; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const proj = geoOrthographic().translate([w / 2, height / 2]).clipAngle(90);
    const path = geoPath(proj, ctx);
    let colors = {} as Record<string, string>;
    const readColors = () => { colors = { ocean: cssVar(c, '--panel2', '#f7f7fa'), land: cssVar(c, '--line', '#e2e2ea'), border: cssVar(c, '--panel', '#fff'), grat: cssVar(c, '--line', '#e2e2ea'), visit: cssVar(c, '--accent', '#6a2dd8'), order: cssVar(c, '--pos', '#157a3a'), ink: cssVar(c, '--muted', '#5b5e6c') }; };
    readColors();
    const mq = matchMedia('(prefers-color-scheme: dark)'); mq.addEventListener('change', readColors);
    let raf = 0, last = performance.now();
    const frame = (now: number) => {
      const s = st.current; const dt = Math.min(64, now - last); last = now;
      if (s.anim) { const k = Math.min(1, (now - s.anim.start) / 900); const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; const ip = geoInterpolate([-s.anim.from[0], -s.anim.from[1]], [-s.anim.to[0], -s.anim.to[1]])(e); s.rot = [-ip[0], -ip[1]]; if (k >= 1) s.anim = null; }
      else if (s.spin && !s.drag) s.rot = [s.rot[0] + dt * 0.006, s.rot[1]];
      const R = (Math.min(w, height) / 2 - 8) * s.zoom;
      proj.scale(R).rotate([s.rot[0], s.rot[1]]);
      ctx.clearRect(0, 0, w, height);
      ctx.beginPath(); path(SPHERE); ctx.fillStyle = colors.ocean; ctx.fill(); ctx.lineWidth = 1; ctx.strokeStyle = colors.grat; ctx.stroke();
      ctx.beginPath(); path(GRAT); ctx.globalAlpha = 0.5; ctx.strokeStyle = colors.grat; ctx.lineWidth = 0.5; ctx.stroke(); ctx.globalAlpha = 1;
      ctx.beginPath(); path(LAND); ctx.fillStyle = colors.ink; ctx.globalAlpha = 0.22; ctx.fill(); ctx.globalAlpha = 1;
      ctx.beginPath(); path(BORDERS); ctx.strokeStyle = colors.border; ctx.lineWidth = 0.6; ctx.stroke();
      const center: [number, number] = [-s.rot[0], -s.rot[1]];
      const out: typeof s.proj = [];
      const pulse = (now % 1800) / 1800;
      for (const p of pts.current) {
        if (geoDistance([p.lon, p.lat], center) > Math.PI / 2 - 0.02) continue;
        const xy = proj([p.lon, p.lat]); if (!xy) continue;
        const r = p.kind === 'visita' ? 2.5 + 7 * Math.sqrt(p.weight / maxRef.current) : 4.5;
        out.push({ p, x: xy[0], y: xy[1], r });
        const col = p.kind === 'visita' ? colors.visit : colors.order;
        if (p.kind === 'pedido' && p.fresh) { ctx.beginPath(); ctx.arc(xy[0], xy[1], r + 14 * pulse, 0, 2 * Math.PI); ctx.strokeStyle = col; ctx.globalAlpha = 1 - pulse; ctx.lineWidth = 2; ctx.stroke(); ctx.globalAlpha = 1; }
        ctx.beginPath(); ctx.arc(xy[0], xy[1], r, 0, 2 * Math.PI); ctx.fillStyle = col; ctx.globalAlpha = p.kind === 'visita' ? 0.55 : 0.95; ctx.fill(); ctx.globalAlpha = 1;
        if (p.kind === 'pedido') { ctx.lineWidth = 1.5; ctx.strokeStyle = colors.border; ctx.stroke(); }
      }
      s.proj = out;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); mq.removeEventListener('change', readColors); };
  }, [w, height]);

  const pos = (e: React.PointerEvent) => { const r = canvas.current!.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const onDown = (e: React.PointerEvent) => { (e.target as Element).setPointerCapture(e.pointerId); const { x, y } = pos(e); st.current.drag = { x, y, rot: [...st.current.rot] as [number, number] }; st.current.anim = null; };
  const onMove = (e: React.PointerEvent) => {
    const s = st.current; const { x, y } = pos(e);
    if (s.drag) { const k = 0.35 / s.zoom; s.rot = [s.drag.rot[0] + (x - s.drag.x) * k, Math.max(-80, Math.min(80, s.drag.rot[1] - (y - s.drag.y) * k))]; setTip(null); return; }
    let best: (typeof s.proj)[number] | null = null, bd = 14 ** 2;
    for (const q of s.proj) { const d = (q.x - x) ** 2 + (q.y - y) ** 2; if (d < Math.max(bd, q.r ** 2) && (!best || d < bd)) { best = q; bd = d; } }
    setTip(best ? { x: best.x, y: best.y, text: best.p.label } : null);
  };
  const onUp = () => { st.current.drag = null; };
  const zoom = (f: number) => { st.current.zoom = Math.max(0.8, Math.min(4, st.current.zoom * f)); };
  const focusBR = () => { const s = st.current; s.anim = { from: [...s.rot] as [number, number], to: BRAZIL, start: performance.now() }; s.zoom = Math.max(s.zoom, 1.6); setSpin(false); };

  return <div ref={wrap} className="globe" style={{ position: 'relative', height }}>
    <canvas ref={canvas} role="img" aria-label={label} style={{ width: w, height, touchAction: 'none', cursor: 'grab', display: 'block' }}
      onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} onPointerLeave={() => { onUp(); setTip(null); }}
      onWheel={e => { if (e.ctrlKey || e.metaKey) { e.preventDefault(); zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15); } }} />
    {tip && <div className="globe-tip" style={{ left: Math.min(w - 220, Math.max(0, tip.x + 12)), top: Math.max(0, tip.y - 12) }}>{tip.text}</div>}
    <div className="globe-ctl" role="group" aria-label="Controles do globo">
      <button className="btn sm" onClick={() => zoom(1.25)} aria-label="Aproximar"><Plus size={15} /></button>
      <button className="btn sm" onClick={() => zoom(0.8)} aria-label="Afastar"><Minus size={15} /></button>
      <button className="btn sm" onClick={focusBR} aria-label="Centralizar no Brasil" title="Centralizar no Brasil"><LocateFixed size={15} /></button>
      <button className="btn sm" onClick={() => setSpin(v => !v)} aria-label={spin ? 'Parar rotação' : 'Girar globo'} aria-pressed={spin}>{spin ? <Pause size={15} /> : <Play size={15} />}</button>
    </div>
  </div>;
}
