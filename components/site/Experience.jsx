'use client';
import { useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { FadeUp, SectionHead } from './motion';

export default function Experience({ items, principles }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
      <SectionHead index="03" label="Path so far" />

      <div className="mt-12 grid gap-16 md:mt-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="serif text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02] tracking-[-0.02em] md:sticky md:top-24">
            Short so far, <span className="serif-em text-accent">built</span> to last.
          </h2>
        </div>

        <ol ref={ref} className="relative md:col-span-7 md:col-start-6">
          <span className="absolute bottom-2 left-[5px] top-2 w-px bg-line" aria-hidden />
          <motion.span
            style={{ scaleY: reduce ? 1 : line }}
            className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-accent"
            aria-hidden
          />
          {items.map((item, i) => (
            <FadeUp as="li" key={`${item.period}-${item.title}`} delay={i * 0.05} className="relative pb-14 pl-10 last:pb-0">
              <span className="absolute left-0 top-2 h-[11px] w-[11px] rounded-full border border-accent bg-bg" aria-hidden />
              <p className="font-mono text-xs text-accent">{item.period}</p>
              <h3 className="mt-2 text-2xl font-medium tracking-tight">{item.title}</h3>
              <p className="mt-1 text-sm text-muted">{item.org}</p>
              <p className="mt-4 max-w-xl leading-relaxed text-soft">{item.description}</p>
              {item.tags?.length > 0 && (
                <p className="mt-4 font-mono text-xs text-muted">{item.tags.join('  ·  ')}</p>
              )}
            </FadeUp>
          ))}
        </ol>
      </div>

      {principles?.length > 0 && (
        <div className="mt-28 grid gap-px overflow-hidden rounded-[3px] border border-line bg-line md:grid-cols-3">
          {principles.map((p, i) => (
            <FadeUp key={p.title} delay={i * 0.08} className="group bg-bg p-8 transition-colors duration-500 hover:bg-raised md:p-10">
              <p className="font-mono text-xs text-muted">How I work · {String(i + 1).padStart(2, '0')}</p>
              <h3 className="serif mt-10 text-3xl transition-colors duration-300 group-hover:text-accent">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-soft">{p.text}</p>
            </FadeUp>
          ))}
        </div>
      )}
    </section>
  );
}
