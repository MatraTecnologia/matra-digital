// Números que sobem/descem animados até o valor novo, em vez de saltar.
import React, { useEffect, useRef, useState } from 'react';
import { Money } from './kit';
import { intFmt } from '../lib/format';

const reduce = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export function useTween(target: number, ms = 900): number {
  const [v, setV] = useState(target);
  const from = useRef(target), raf = useRef(0), cur = useRef(target);
  useEffect(() => {
    if (reduce() || !Number.isFinite(target)) { cur.current = target; setV(target); return; }
    from.current = cur.current; const t0 = performance.now();
    cancelAnimationFrame(raf.current);
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / ms), e = 1 - (1 - k) ** 3;
      cur.current = from.current + (target - from.current) * e; setV(cur.current);
      if (k < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [target, ms]);
  return v;
}
export const TweenInt = ({ v }: { v: number }) => <>{intFmt(Math.round(useTween(v)))}</>;
export const TweenMoney = ({ c, signed }: { c: number; signed?: boolean }) => <Money c={Math.round(useTween(c))} signed={signed} />;
