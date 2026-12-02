'use client';
import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { METRICS } from '@/lib/showcase';
import { EASE } from './motion';

const format = (m, v) =>
  `${m.prefix || ''}${v.toLocaleString('en-US', { minimumFractionDigits: m.decimals || 0, maximumFractionDigits: m.decimals || 0 })}${m.suffix || ''}`;

// Server-rendered with the final number; counts up once when it scrolls in.
function Metric({ m }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView || reduce) return;
    const run = animate(0, m.value, { duration: 1.4, ease: EASE, onUpdate: (v) => { if (ref.current) ref.current.textContent = format(m, v); } });
    return () => run.stop();
  }, [inView, reduce, m]);
  return (
    <div className="flex flex-col-reverse justify-end bg-bg p-5 md:p-7">
      <dt className="mt-1 text-sm text-muted">{m.label}</dt>
      <dd ref={ref} className="display whitespace-nowrap text-[clamp(1.6rem,3vw,2.6rem)] leading-none tabular-nums">{format(m, m.value)}</dd>
    </div>
  );
}

export default function Metrics() {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
      {METRICS.map((m) => <Metric key={m.label} m={m} />)}
    </dl>
  );
}
