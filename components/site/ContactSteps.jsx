'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { EASE, RiseText } from './motion';

const SECONDS = 1.6;

// A letter being read, a reply, a fork in the path. Drawn in order.
const DRAWINGS = [
  ['M14 18 H82 V66 H14 Z', 'M14 18 L48 45 L82 18', 'M26 56 H46'],
  ['M10 14 H62 V44 H30 L20 54 V44 H10 Z', 'M22 25 H50 M22 33 H40', 'M70 32 H86 V62 H76 V72 L66 62 H40 V52'],
  ['M12 42 H34', 'M34 42 C50 42 48 20 64 20 H84 M76 12 L84 20 L76 28', 'M34 42 C50 42 48 64 64 64 H84 M76 56 L84 64 L76 72'],
];

function Drawing({ index, on, reduce }) {
  return (
    <svg aria-hidden viewBox="0 0 96 84" fill="none" className="h-20 w-[5.7rem] md:h-24 md:w-[6.9rem]" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {DRAWINGS[index % DRAWINGS.length].map((d, i) => (
        <g key={d}>
          <path d={d} className="stroke-muted opacity-35" />
          <motion.path
            d={d}
            className={i === 2 ? 'stroke-gold' : 'stroke-accent'}
            initial={false}
            animate={on ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={reduce ? { duration: 0 } : { pathLength: { duration: 0.8, ease: EASE, delay: on ? i * 0.28 : 0 }, opacity: { duration: 0.05, delay: on ? i * 0.28 : 0 } }}
          />
        </g>
      ))}
    </svg>
  );
}

// Plays through once when it scrolls in. Pointing at a step plays it again.
export default function ContactSteps({ title, steps }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [reached, setReached] = useState(-1);
  const [replay, setReplay] = useState(-1);

  useEffect(() => {
    if (!inView || reduce || reached >= steps.length - 1) return;
    const t = setTimeout(() => setReached((n) => n + 1), reached < 0 ? 250 : SECONDS * 1000);
    return () => clearTimeout(t);
  }, [inView, reduce, reached, steps.length]);

  // Switch off for a moment so the lines draw again.
  useEffect(() => {
    if (replay < 0) return;
    const t = setTimeout(() => setReplay(-1), 180);
    return () => clearTimeout(t);
  }, [replay]);

  return (
    <div ref={ref} className="mt-20 md:mt-28">
      <h3 className="display text-[clamp(1.6rem,2.6vw,2.25rem)] leading-tight">
        <RiseText parts={[{ text: title || '' }]} />
      </h3>
      <ol className="mt-8 grid gap-10 md:mt-10 md:auto-cols-fr md:grid-flow-col md:gap-6">
        {steps.map((s, i) => {
          const on = reduce || i <= reached;
          return (
            <li key={i} onPointerEnter={(e) => { if (e.pointerType === 'mouse' && on && !reduce) setReplay(i); }}>
              <span aria-hidden className="block h-0.5 overflow-hidden bg-line">
                <motion.span
                  className="block h-full origin-left bg-accent"
                  initial={false}
                  animate={{ scaleX: on ? 1 : 0 }}
                  transition={reduce ? { duration: 0 } : { duration: SECONDS, ease: 'linear' }}
                />
              </span>
              <motion.div
                className="flex items-center gap-6 pt-6 md:block md:pt-9"
                initial={false}
                animate={{ opacity: on ? 1 : 0.65, y: on || reduce ? 0 : 10 }}
                transition={{ duration: reduce ? 0 : 0.7, ease: EASE }}
              >
                <span className="shrink-0"><Drawing index={i} on={on && replay !== i} reduce={reduce} /></span>
                <div className="md:mt-7">
                  <p className="text-xl font-semibold tracking-tight">{s.title}</p>
                  <p className="mt-2 max-w-xs leading-relaxed text-soft">{s.text}</p>
                </div>
              </motion.div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
