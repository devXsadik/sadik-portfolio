'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import Spotlight from './Spotlight';
import { EASE, RiseText } from './motion';
import { splitEmphasis } from '@/lib/markdown';

// One commit: a branch leaves the main line and lands on its card.
function Entry({ item, index, active, passed, onActive, reduce }) {
  const ref = useRef(null);
  const atCentre = useInView(ref, { margin: '-48% 0px -48% 0px' });
  const seen = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  useEffect(() => { if (atCentre) onActive(index); }, [atCentre, index, onActive]);
  const draw = reduce || passed;

  return (
    <li ref={ref} id={`path-${index}`} aria-current={active ? 'step' : undefined} className="relative scroll-mt-28 pb-8 pl-14 md:pl-20">
      <svg aria-hidden className="absolute left-0 top-0 h-16 w-14 md:w-20" viewBox="0 0 80 64" preserveAspectRatio="none" fill="none">
        <path d="M11 4 C11 30 34 40 80 40" className="stroke-line" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <motion.path
          d="M11 4 C11 30 34 40 80 40"
          className="stroke-accent"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          initial={false}
          animate={{ pathLength: draw ? 1 : 0, opacity: draw ? 1 : 0 }}
          transition={{ duration: reduce ? 0 : 0.7, ease: EASE }}
        />
      </svg>
      <span aria-hidden className={`absolute left-[5px] top-0 z-10 h-[13px] w-[13px] rounded-full border-2 transition-all duration-500 ${passed ? 'border-accent bg-accent' : 'border-line bg-bg'} ${active ? 'ring-4 ring-accent/25' : ''}`} />

      <motion.div
        initial={reduce ? false : { opacity: 0, x: 40 }}
        animate={seen || reduce ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <Spotlight className={`rounded-2xl border p-6 transition-[border-color,background-color,box-shadow] duration-500 md:p-8 ${active ? 'border-accent bg-raised shadow-[0_24px_60px_-40px_var(--accent)]' : 'border-line bg-bg'}`}>
          <p className="font-mono text-[13px] text-accent">{item.period}</p>
          <h3 className="display mt-3 text-[clamp(1.35rem,2.2vw,1.9rem)] leading-tight">{item.title}</h3>
          <p className="mt-1.5 text-sm text-muted">{item.org}</p>
          <p className="mt-4 max-w-2xl leading-relaxed text-soft">{item.description}</p>
          {item.tags?.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {item.tags.map((t, i) => (
                <motion.li
                  key={t}
                  className="rounded-md border border-line bg-bg px-2.5 py-1 font-mono text-[13px] text-soft"
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={seen || reduce ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.3 + i * 0.08 }}
                >
                  {t}
                </motion.li>
              ))}
            </ul>
          )}
        </Spotlight>
      </motion.div>
    </li>
  );
}

// Line drawings for the principles: look closely, step up, keep looping.
const ICONS = [
  ['M22 8a14 14 0 1 1 0 28a14 14 0 0 1 0-28', 'M32 32 L44 44', 'M18 18 L14 22 L18 26', 'M26 18 L30 22 L26 26'],
  ['M4 44 H16 V32 H28 V20 H40 V8 H46', 'M10 24 L22 12', 'M14 12 H22 V20'],
  ['M42 18 A18 18 0 0 0 9 17', 'M9 8 V17 H18', 'M8 32 A18 18 0 0 0 41 33', 'M41 42 V33 H32'],
];

function Principle({ p, index, reduce }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const show = inView || reduce;
  return (
    <motion.li
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 36 }}
      animate={show ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.8, ease: EASE, delay: index * 0.12 }}
    >
      <Spotlight className="group h-full rounded-2xl border border-line bg-bg p-7 transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-accent md:p-9">
        <svg aria-hidden viewBox="0 0 50 50" className="h-12 w-12 stroke-accent" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {ICONS[index % ICONS.length].map((d, i) => (
            <motion.path
              key={d}
              d={d}
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={show ? { pathLength: 1, opacity: 1 } : undefined}
              transition={{ pathLength: { duration: 1, ease: EASE, delay: 0.25 + index * 0.12 + i * 0.18 }, opacity: { duration: 0.01, delay: 0.25 + index * 0.12 + i * 0.18 } }}
            />
          ))}
        </svg>
        <h3 className="display mt-8 text-2xl">{p.title}</h3>
        <p className="mt-3 leading-relaxed text-soft">{p.text}</p>
      </Spotlight>
    </motion.li>
  );
}

export default function Experience({ heading, items = [] }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 50%', 'end 50%'] });
  const line = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const head = useTransform(line, (v) => `${v * 100}%`);
  // Centre the entry, since the centre of the screen decides what is active.
  const jump = (i) => document.getElementById(`path-${i}`)?.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
  const now = items[active] ?? items[0];

  return (
    <section id="experience" className="overflow-x-clip mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2 className="display text-[clamp(2.4rem,5vw,4.6rem)] leading-[1]">
              <RiseText parts={splitEmphasis(heading)} />
            </h2>

            <div className="mt-12 hidden max-w-md lg:block">
              <div className="relative h-[4.4rem] overflow-hidden" aria-hidden>
                <AnimatePresence initial={false}>
                  <motion.p
                    key={now?.period}
                    className="absolute inset-x-0 top-0 whitespace-nowrap font-mono text-[clamp(1.3rem,2vw,1.75rem)] font-medium leading-[4.4rem] tracking-tight text-accent"
                    initial={reduce ? { opacity: 0 } : { y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={reduce ? { opacity: 0 } : { y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.55, ease: EASE }}
                  >
                    {now?.period}
                  </motion.p>
                </AnimatePresence>
              </div>
              <ol className="mt-4 border-l border-line">
                {items.map((it, i) => (
                  <li key={`${it.period}-${it.title}`} className="relative">
                    {i === active && (
                      <motion.span layoutId="path-marker" aria-hidden className="absolute -left-px inset-y-0 w-0.5 bg-accent" transition={reduce ? { duration: 0 } : { duration: 0.5, ease: EASE }} />
                    )}
                    <button type="button" onClick={() => jump(i)} className={`block w-full py-2 text-left pl-5 text-sm transition-colors duration-300 ${i === active ? 'font-medium text-fg' : 'text-muted hover:text-fg'}`}>
                      {it.title}
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <ol ref={ref} className="relative lg:col-span-7">
          <span aria-hidden className="absolute bottom-0 left-[11px] top-1 w-0.5 bg-line" />
          <motion.span aria-hidden style={{ scaleY: reduce ? 1 : line }} className="absolute bottom-0 left-[11px] top-1 w-0.5 origin-top bg-accent" />
          {!reduce && (
            <motion.span aria-hidden style={{ top: head }} className="absolute left-[12px] z-20 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_18px_4px_var(--accent)]" />
          )}
          {items.map((item, i) => (
            <Entry key={`${item.period}-${item.title}`} item={item} index={i} active={i === active} passed={i <= active} onActive={setActive} reduce={reduce} />
          ))}
        </ol>
      </div>

    </section>
  );
}

export function Principles({ section, items }) {
  const reduce = useReducedMotion();
  if (!items?.length) return null;
  return (
    <section id="principles" className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-24">
      <h2 className="display text-[clamp(1.8rem,3.4vw,3rem)] leading-none"><RiseText parts={splitEmphasis(section.heading)} /></h2>
      {section.text && <p className="mt-5 max-w-xl leading-relaxed text-soft md:text-lg">{section.text}</p>}
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {items.map((p, i) => <Principle key={i} p={p} index={i} reduce={reduce} />)}
      </ul>
    </section>
  );
}
