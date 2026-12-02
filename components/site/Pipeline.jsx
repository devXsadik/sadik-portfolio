'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { EASE } from './motion';

// A run view, like a CI job: pick a project and watch its stages execute.
// `step` counts finished stages; it stops at the end until replayed.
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

  useEffect(() => {
    if (reduce || !inView || step >= total) return;
    const t = setTimeout(() => setStep((s) => s + 1), step === 0 ? 900 : 650);
    return () => clearTimeout(t);
  }, [step, total, inView, reduce]);

  const pick = (i) => { setTab(i); setStep(0); };
  const onKey = (e) => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    const n = (tab + move + pipelines.length) % pipelines.length;
    pick(n);
    e.currentTarget.children[n].focus();
  };

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl border border-line bg-bg shadow-[0_30px_80px_-40px_rgb(0_0_0/0.45)]">
      <div className="flex overflow-x-auto border-b border-line bg-raised" role="tablist" aria-label="Projects" onKeyDown={onKey}>
        {pipelines.map((s, i) => (
          <button
            key={s.file}
            type="button"
            role="tab"
            id={`job-${s.file}`}
            aria-selected={i === tab}
            aria-controls="job-panel"
            tabIndex={i === tab ? 0 : -1}
            onClick={() => pick(i)}
            className={`relative shrink-0 border-r border-line px-4 py-3 font-mono text-[13px] transition-colors ${i === tab ? 'bg-bg text-fg' : 'text-muted hover:text-fg'}`}
          >
            {s.file}
            {i === tab && <motion.span layoutId="job-tab" className="absolute inset-x-0 top-0 h-0.5 bg-accent" transition={{ duration: 0.4, ease: EASE }} />}
          </button>
        ))}
      </div>

      <div id="job-panel" role="tabpanel" aria-labelledby={`job-${job.file}`} className="p-5 md:p-6">
        <p className="text-sm text-muted">Input: <span className="text-fg">{job.input}</span></p>
        <ol className="relative mt-3 sm:min-h-[19.5rem]">
          {job.stages.map(({ title, text }, i) => {
            const ok = i < shown;
            const running = i === shown && !done;
            return (
              <li key={`${job.slug}-${i}`} className={`relative flex items-center gap-4 rounded-lg py-[13px] pr-3 transition-colors duration-300 ${running ? 'bg-raised' : ''}`}>
                {i < total - 1 && <span aria-hidden className={`absolute left-[11px] top-1/2 h-full w-px transition-colors duration-300 ${ok ? 'bg-accent' : 'bg-line'}`} />}
                <span
                  aria-hidden
                  className={`relative z-10 grid h-[23px] w-[23px] shrink-0 place-items-center rounded-full border text-[12px] transition-colors duration-300 ${
                    ok ? 'border-accent bg-accent text-accent-ink' : running ? 'border-accent bg-bg' : 'border-line bg-bg'
                  }`}
                >
                  {ok ? '✓' : running ? <span className="h-2 w-2 animate-pulse rounded-full bg-accent" /> : null}
                </span>
                <span className="min-w-0 sm:flex sm:flex-1 sm:items-baseline sm:gap-3">
                  <span className="block font-mono text-[13px] font-medium text-fg sm:w-[8.5rem] sm:shrink-0">{title}</span>
                  <span className={`block text-sm transition-colors duration-300 ${ok || running ? 'text-soft' : 'text-muted'}`}>{text}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="flex min-h-[60px] flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line bg-raised px-5 py-3 text-sm md:px-6">
        <p className={done ? 'font-medium text-accent' : 'text-muted'}>{done ? job.result : `Running stage ${shown + 1} of ${total}`}</p>
        <span className="flex gap-4">
          {!reduce && done && <button type="button" onClick={() => setStep(0)} className="link-u text-soft hover:text-fg">Run again</button>}
          {job.slug && <Link href={`/work/${job.slug}`} className="link-u font-medium">Case study</Link>}
        </span>
      </div>
    </div>
  );
}
