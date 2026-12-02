'use client';
import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { EASE } from './motion';

const places = (m) => Math.min(6, Math.max(0, Number(m.decimals) || 0));
const format = (m, v) =>
  `${m.prefix || ''}${(Number(v) || 0).toLocaleString('en-US', { minimumFractionDigits: places(m), maximumFractionDigits: places(m) })}${m.suffix || ''}`;

// Server-rendered with the final number; counts up once when it scrolls in.
function Metric({ m }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView || reduce) return;
    const run = animate(0, Number(m.value) || 0, { duration: 1.4, ease: EASE, onUpdate: (v) => { if (ref.current) ref.current.textContent = format(m, v); } });
    return () => run.stop();
  }, [inView, reduce, m]);
  return (
    <div className="flex flex-col-reverse justify-end bg-bg p-5 md:p-7">
      <dt className="mt-1 text-sm text-muted">{m.label}</dt>
      <dd ref={ref} className="display whitespace-nowrap text-[clamp(1.6rem,3vw,2.6rem)] leading-none tabular-nums">{format(m, m.value)}</dd>
    </div>
  );
}

export default function Metrics({ metrics }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
      {metrics.map((m) => <Metric key={m.label} m={m} />)}
    </dl>
  );
}
