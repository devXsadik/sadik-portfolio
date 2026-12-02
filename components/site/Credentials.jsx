'use client';
import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import Spotlight from './Spotlight';
import { EASE, FadeUp, RiseText } from './motion';
import { splitEmphasis } from '@/lib/markdown';

function Item({ c, index, reduce }) {
  const ref = useRef(null);
  const show = useInView(ref, { once: true, margin: '0px 0px -10% 0px' }) || reduce;
  const draw = (delay) => ({
    initial: reduce ? false : { pathLength: 0, opacity: 0 },
    animate: show ? { pathLength: 1, opacity: 1 } : undefined,
    transition: { pathLength: { duration: 0.9, ease: EASE, delay }, opacity: { duration: 0.01, delay } },
  });
  return (
    <motion.li
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      animate={show ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.8, ease: EASE, delay: (index % 2) * 0.1 }}
    >
      <Spotlight className="h-full rounded-2xl border border-line bg-bg p-6 transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-accent md:p-8">
        <div className="flex items-start justify-between gap-4">
          <svg aria-hidden viewBox="0 0 48 48" className="h-11 w-11 shrink-0 stroke-accent" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {c.kind === 'leadership' ? (
              <>
                <motion.path d="M24 6a6 6 0 1 1 0 12a6 6 0 1 1 0-12" {...draw(0.15)} />
                <motion.path d="M24 18 V27 M24 27 H10 V32 M24 27 H38 V32 M24 27 V32" {...draw(0.4)} />
                <motion.path d="M6 32h8v8h-8z M20 32h8v8h-8z M34 32h8v8h-8z" {...draw(0.6)} />
              </>
            ) : (
              <>
                <motion.path d="M24 4a15 15 0 1 1 0 30a15 15 0 1 1 0-30" {...draw(0.15)} />
                <motion.path d="M17 19 L22 24 L31 14" {...draw(0.55)} />
                <motion.path d="M15 31 L12 45 L24 39 L36 45 L33 31" {...draw(0.4)} />
              </>
            )}
          </svg>
          <p className="pt-1 text-right font-mono text-[13px] text-accent">{c.period}</p>
        </div>
        <h3 className="display mt-6 text-[1.4rem] leading-tight">{c.title}</h3>
        <p className="mt-1.5 text-sm text-muted">{c.org}</p>
        <ul className="mt-4 space-y-2 text-soft">
          {(c.points || []).map((p) => (
            <li key={p} className="relative pl-5 leading-relaxed before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent">{p}</li>
          ))}
        </ul>
      </Spotlight>
    </motion.li>
  );
}

export default function Credentials({ heading, credentials, languages }) {
  const reduce = useReducedMotion();
  if (!credentials?.length && !languages?.length) return null;
  return (
    <section id="credentials" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
      <h2 className="display text-balance text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1]">
        <RiseText parts={splitEmphasis(heading)} />
      </h2>
      <ul className="mt-12 grid gap-5 md:grid-cols-2">
        {(credentials || []).map((c, i) => <Item key={c.title} c={c} index={i} reduce={reduce} />)}
      </ul>
      {languages?.length > 0 && (
        <FadeUp className="mt-8 flex flex-wrap items-center gap-3">
          <span className="mr-2 text-muted">I speak</span>
          {languages.map((l) => <span key={l} className="rounded-lg border border-line px-4 py-2 font-medium">{l}</span>)}
        </FadeUp>
      )}
    </section>
  );
}
