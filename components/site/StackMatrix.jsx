'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { EASE } from './motion';

const clean = (t) => t.replace(/\s+\d+(\.\d+)*$/, '').trim();

// Projects are columns, tools are rows, and a tile marks where they meet.
// Built from each project's own tech list. It tours the tools on its own
// until someone points at, focuses or pauses it.
export default function StackMatrix({ projects }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { amount: 0.25 });
  const seen = useInView(ref, { once: true, amount: 0.15 });
  const [sel, setSel] = useState({ kind: 'tool', i: 0 });
  const [touring, setTouring] = useState(true);

  const { cols, rows } = useMemo(() => {
    const list = projects.map((p) => ({ ...p, tech: new Set((p.tech || []).map(clean)) }));
    const count = new Map();
    list.forEach((p) => p.tech.forEach((t) => count.set(t, (count.get(t) || 0) + 1)));
    const top = [...count].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]).slice(0, 12);
    return { rows: top, cols: list.filter((p) => top.some(([t]) => p.tech.has(t))) };
  }, [projects]);

  const tour = touring && inView && !reduce;
  useEffect(() => {
    if (!tour) return;
    const t = setInterval(() => setSel((s) => ({ kind: 'tool', i: s.kind === 'tool' ? (s.i + 1) % rows.length : 0 })), 2400);
    return () => clearInterval(t);
  }, [tour, rows.length]);

  if (!rows.length) return null;
  const pick = (kind, i) => {
    setTouring(false);
    setSel((s) => (s.kind === kind && s.i === i ? s : { kind, i }));
  };
  const isTool = sel.kind === 'tool';
  const tool = rows[sel.i]?.[0];
  const project = cols[sel.i];
  const used = isTool ? cols.filter((p) => p.tech.has(tool)) : [];
  const key = `${sel.kind}-${sel.i}`;
  const share = isTool ? used.length / cols.length : 0;
  const grid = { gridTemplateColumns: `repeat(${cols.length}, minmax(0, 1fr))` };

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl border border-line bg-bg shadow-[0_30px_80px_-50px_rgb(0_0_0/0.5)]">
      <div className="flex items-center justify-between gap-4 border-b border-line bg-raised px-5 py-3 md:px-7">
        <p className="text-sm text-muted">
          <span className="font-medium text-fg">{rows.length} tools</span> across <span className="font-medium text-fg">{cols.length} projects</span>
        </p>
        {!reduce && (
          <button type="button" onClick={() => setTouring((v) => !v)} className="link-u text-sm text-soft hover:text-fg">
            {touring ? 'Pause tour' : 'Play tour'}
          </button>
        )}
      </div>

      <div className="grid lg:grid-cols-12">
        <div className="min-w-0 p-4 md:p-7 lg:col-span-8">
          {/* project names along the top, desktop only */}
          <div className="mb-2 hidden grid-cols-[8.5rem_minmax(0,1fr)] gap-3 md:grid">
            <span />
            <div className="grid" style={grid}>
              {cols.map((p, x) => {
                const lit = isTool ? p.tech.has(tool) : x === sel.i;
                return (
                  <button
                    key={p.slug}
                    type="button"
                    aria-pressed={!isTool && x === sel.i}
                    onPointerEnter={() => pick('project', x)}
                    onFocus={() => pick('project', x)}
                    onClick={() => pick('project', x)}
                    className={`flex h-[8.5rem] items-end justify-center pb-1 text-[13px] transition-colors duration-300 ${lit ? 'text-accent' : 'text-muted hover:text-fg'}`}
                  >
                    <span className="max-h-full rotate-180 truncate [writing-mode:vertical-rl]">{p.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {rows.map(([t, n], y) => {
            const onRow = isTool && sel.i === y;
            const lit = onRow || (!isTool && project?.tech.has(t));
            return (
              <button
                key={t}
                type="button"
                aria-pressed={onRow}
                aria-label={`${t}, used in ${n} projects`}
                onPointerEnter={(e) => { if (e.pointerType === 'mouse') pick('tool', y); }}
                onFocus={() => pick('tool', y)}
                onClick={() => pick('tool', y)}
                className="relative grid w-full grid-cols-[6rem_minmax(0,1fr)] items-center gap-3 rounded-lg px-1 py-[3px] text-left md:grid-cols-[8.5rem_minmax(0,1fr)] md:px-0"
              >
                {onRow && (
                  <motion.span layoutId="stack-row" aria-hidden className="absolute -inset-x-1 inset-y-0 rounded-lg bg-raised md:-inset-x-3" transition={reduce ? { duration: 0 } : { duration: 0.45, ease: EASE }} />
                )}
                <span className="relative flex items-baseline justify-between gap-2">
                  <span className={`truncate text-[13px] transition-colors duration-300 md:text-sm ${lit ? 'font-medium text-accent' : 'text-soft'}`}>{t}</span>
                  <span className="hidden font-mono text-[13px] text-muted md:inline">{n}</span>
                </span>
                <span aria-hidden className="relative grid" style={grid}>
                  {/* the line that joins this tool's projects */}
                  <span
                    className="absolute left-0 right-0 top-1/2 h-px origin-left bg-accent/50 transition-transform duration-700 ease-out-expo"
                    style={{ transform: `scaleX(${onRow ? 1 : 0})` }}
                  />
                  {cols.map((p, x) => {
                    const on = p.tech.has(t);
                    const hot = on && (onRow || (!isTool && x === sel.i));
                    const path = !on && !isTool && x === sel.i;
                    return (
                      <span key={p.slug} className={`stack-cell relative grid h-[26px] place-items-center md:h-[30px] ${seen || reduce ? 'is-in' : ''}`} style={{ '--d': `${x * 22 + y * 45}ms` }}>
                        <span
                          className={`block transition-all duration-500 ease-out-expo ${
                            hot ? 'h-[86%] w-[86%] rounded-md bg-accent shadow-[0_0_16px_-2px_var(--accent)]'
                            : on ? 'h-[62%] w-[62%] rounded bg-accent/45'
                            : path ? 'h-1.5 w-1.5 rounded-full bg-accent/50' : 'h-1 w-1 rounded-full bg-line'
                          }`}
                          style={{ transitionDelay: hot ? `${(isTool ? x : y) * 22}ms` : '0ms' }}
                        />
                      </span>
                    );
                  })}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative min-h-[29rem] border-t border-line bg-raised p-5 md:p-7 lg:col-span-4 lg:min-h-0 lg:border-l lg:border-t-0" aria-live={touring ? 'off' : 'polite'}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={key}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: EASE }}
            >
              {isTool ? (
                <>
                  <div className="flex items-center gap-5">
                    <svg viewBox="0 0 64 64" className="h-[4.6rem] w-[4.6rem] shrink-0" aria-hidden>
                      <circle cx="32" cy="32" r="27" fill="none" strokeWidth="5" className="stroke-line" />
                      <motion.circle
                        cx="32" cy="32" r="27" fill="none" strokeWidth="5" strokeLinecap="round" className="stroke-accent" transform="rotate(-90 32 32)"
                        initial={reduce ? false : { pathLength: 0 }}
                        animate={{ pathLength: share }}
                        transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
                      />
                      <text x="32" y="39" textAnchor="middle" className="fill-fg font-mono text-[19px] font-medium">{used.length}</text>
                    </svg>
                    <div className="min-w-0">
                      <p className="display truncate text-[1.75rem] leading-tight">{tool}</p>
                      <p className="mt-0.5 text-sm text-muted">{used.length} of {cols.length} projects</p>
                    </div>
                  </div>
                  <ul className="mt-6 space-y-0.5">
                    {used.slice(0, 7).map((p, i) => (
                      <motion.li key={p.slug} initial={reduce ? false : { opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease: EASE, delay: 0.08 + i * 0.05 }}>
                        <Link href={`/work/${p.slug}`} className="group -mx-2 flex items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-bg">
                          <span className="relative grid h-9 w-14 shrink-0 place-items-center overflow-hidden rounded-md border border-line bg-bg font-mono text-[13px] text-accent">
                            {p.cover ? <Image src={p.cover} alt="" fill sizes="56px" className="object-cover object-left-top" /> : '{ }'}
                          </span>
                          <span className="min-w-0 flex-1 truncate text-sm text-soft group-hover:text-fg">{p.title}</span>
                          <span aria-hidden className="text-accent opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100">→</span>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                  {used.length > 7 && <p className="mt-3 text-sm text-muted">and {used.length - 7} more</p>}
                </>
              ) : (
                <>
                  <span className="relative grid aspect-[16/9] place-items-center overflow-hidden rounded-xl border border-line bg-bg font-mono text-4xl text-accent">
                    {project.cover ? <Image src={project.cover} alt="" fill sizes="400px" className="object-cover object-left-top" /> : '{ }'}
                  </span>
                  <p className="display mt-5 text-[1.75rem] leading-tight">{project.title}</p>
                  <p className="mt-1 text-sm text-muted">{[project.category, project.year].filter(Boolean).join(', ')}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {[...project.tech].map((t, i) => (
                      <motion.li key={t} className="rounded-md border border-line bg-bg px-2.5 py-1 font-mono text-[13px] text-soft" initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE, delay: 0.08 + i * 0.04 }}>{t}</motion.li>
                    ))}
                  </ul>
                  <Link href={`/work/${project.slug}`} className="link-u mt-6 inline-block text-sm font-medium text-accent">Read the case study →</Link>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
