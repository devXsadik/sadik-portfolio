'use client';
import Link from 'next/link';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import ProjectCover from './ProjectCover';

// Each card pins, and the next one slides over it
// while it shrinks back a little. Plain list on phones and reduced motion.
function Card({ project: p, index, total, progress, reduce }) {
  const settle = 1 - (total - 1 - index) * 0.018;
  const scale = useTransform(progress, [index / total, 1], [1, reduce ? 1 : settle]);
  return (
    <li className="md:sticky md:top-0 md:flex md:h-[100svh] md:items-center" style={{ '--i': index }}>
      <motion.div style={{ scale }} className="w-full origin-top md:mt-[calc(var(--i)*12px)]">
        <Link href={`/work/${p.slug}`} className="group grid overflow-hidden rounded-2xl border border-line bg-raised md:h-[74svh] md:max-h-[680px] md:min-h-[420px] md:grid-cols-12">
          <div className="order-2 flex flex-col justify-between gap-8 p-6 md:order-1 md:col-span-5 md:p-9">
            <p className="text-sm text-muted">{[p.context || p.category, p.year].filter(Boolean).join(', ')}</p>
            <div>
              <h3 className="display kinetic text-[clamp(1.9rem,3.6vw,3.5rem)] leading-none">{p.title}</h3>
              <p className="mt-4 max-w-md leading-relaxed text-soft">{p.summary}</p>
              <p className="mt-4 text-sm text-muted">{(p.tech || []).slice(0, 5).join(', ')}</p>
            </div>
            <span className="font-medium text-accent">
              Read the case study{' '}
              <span aria-hidden className="inline-block transition-transform duration-500 ease-out-expo group-hover:translate-x-2">→</span>
            </span>
          </div>
          <div className="relative order-1 aspect-[16/10] overflow-hidden md:order-2 md:col-span-7 md:aspect-auto">
            <ProjectCover project={p} sizes="(min-width: 768px) 60vw, 100vw" className="!absolute inset-0 transition-transform duration-1000 ease-out-expo group-hover:scale-[1.04]" />
          </div>
        </Link>
      </motion.div>
    </li>
  );
}

export default function WorkStack({ projects }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <ul ref={ref} className="space-y-6 md:space-y-0">
      {projects.map((p, i) => (
        <Card key={p.slug} project={p} index={i} total={projects.length} progress={scrollYProgress} reduce={reduce} />
      ))}
    </ul>
  );
}
