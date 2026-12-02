'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { EASE } from './motion';

// One input travels down the stages to a result. `step` counts finished
// stages; it plays through once, then again only when asked.
export default function Pipeline({ pipelines }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [tab, setTab] = useState(0);
  const [step, setStep] = useState(0);
  const job = pipelines[tab] ?? pipelines[0];
  const total = job.stages.length;
  const shown = reduce ? total : step;
  const done = shown >= total;
  const most = Math.max(...pipelines.map((p) => p.stages.length));

  useEffect(() => {
    if (reduce || !inView || step >= total) return;
    const t = setTimeout(() => setStep((s) => s + 1), step === 0 ? 700 : 600);
    return () => clearTimeout(t);
  }, [step, total, inView, reduce]);

  const pick = (i) => { setTab(i); setStep(0); };
  const onKey = (e) => {
    const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const n = (tab + move + pipelines.length) % pipelines.length;
    pick(n);
    e.currentTarget.children[n].focus();
  };

  return (
    <div ref={ref} className="grid gap-10 lg:grid-cols-12">
      <div role="tablist" aria-label="Projects" aria-orientation="vertical" onKeyDown={onKey} className="border-b border-line lg:col-span-4 lg:self-start">
        {pipelines.map((p, i) => {
          const on = i === tab;
          return (
            <button
              key={p.file}
              type="button"
              role="tab"
              id={`job-${i}`}
              aria-selected={on}
              aria-controls="job-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => pick(i)}
              className="group relative block w-full border-t border-line py-5 text-left"
            >
              {on && (
                <span aria-hidden className="absolute inset-x-0 -top-px h-0.5">
                  <motion.span className="block h-full origin-left bg-accent" initial={false} animate={{ scaleX: shown / total }} transition={reduce ? { duration: 0 } : { duration: 0.5, ease: EASE }} />
                </span>
              )}
              <span className={`display block text-2xl transition-colors duration-300 ${on ? 'text-fg' : 'text-muted group-hover:text-fg'}`}>{p.title}</span>
              <span className={`mt-1 block transition-colors duration-300 ${on ? 'text-soft' : 'text-muted'}`}>{p.result}</span>
            </button>
          );
        })}
      </div>

      <div id="job-panel" role="tabpanel" aria-labelledby={`job-${tab}`} className="lg:col-span-7 lg:col-start-6">
        <div className="sm:min-h-[calc(var(--n)*3.25rem+3.75rem)]" style={{ '--n': most }}>
          <div className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-5">
            <span aria-hidden className="relative">
              <span className="absolute left-[5px] top-2 h-3 w-3 rounded-full bg-accent" />
              <span className="absolute bottom-0 left-[10.5px] top-5 w-px bg-line" />
            </span>
            <p className="pb-7"><span className="text-muted">Input:</span> <span className="font-medium">{job.input}</span></p>
          </div>
          <ol key={tab}>
            {job.stages.map(({ title, text }, i) => {
              const ok = i < shown;
              const running = i === shown && !done;
              return (
                <li key={i} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-5">
                  <span aria-hidden className="relative">
                    <span className={`absolute left-[10.5px] top-0 w-px bg-line ${i === total - 1 ? 'h-4' : 'h-full'}`} />
                    <motion.span
                      className={`absolute left-[10px] top-0 w-0.5 origin-top bg-accent ${i === total - 1 ? 'h-4' : 'h-full'}`}
                      initial={false}
                      animate={{ scaleY: ok ? 1 : 0 }}
                      transition={reduce ? { duration: 0 } : { duration: 0.55, ease: 'linear' }}
                    />
                    <span className={`absolute left-[6px] top-[9px] h-2.5 w-2.5 rounded-full border-2 transition-colors duration-300 ${ok ? 'border-accent bg-accent' : running ? 'border-accent bg-raised' : 'border-line bg-raised'}`} />
                  </span>
                  <div className="pb-6 sm:grid sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:gap-x-6">
                    <p className={`text-lg font-semibold tracking-tight transition-colors duration-500 ${ok || running ? 'text-fg' : 'text-muted'}`}>{title}</p>
                    <p className={`leading-7 transition-colors duration-500 ${ok || running ? 'text-soft' : 'text-muted'}`}>{text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="flex min-h-16 flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line pt-5">
          <p className="text-lg" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={`${tab}-${done}`}
                className={`block ${done ? 'font-semibold text-accent' : 'text-muted'}`}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                {done ? job.result : 'Working through the stages'}
              </motion.span>
            </AnimatePresence>
          </p>
          <span className="flex items-center gap-6">
            {!reduce && <button type="button" disabled={!done} onClick={() => setStep(0)} className="min-h-11 text-soft transition-[color,opacity] hover:text-fg disabled:opacity-0">Run again</button>}
            {job.slug && <Link href={`/work/${job.slug}`} className="font-medium underline decoration-muted/50 decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent">Read the case study</Link>}
          </span>
        </div>
      </div>
    </div>
  );
}
