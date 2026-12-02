'use client';
import Image from 'next/image';
import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { EASE } from './motion';

export default function Portrait({ src, name }) {
  // Watch an unclipped wrapper: a fully clipped element never intersects.
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const reduce = useReducedMotion();
  return (
    <div ref={ref}>
    <motion.div
      className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-raised"
      initial={reduce ? false : { clipPath: 'inset(100% 0 0 0 round 16px)' }}
      animate={inView || reduce ? { clipPath: 'inset(0% 0 0 0 round 16px)' } : undefined}
      transition={{ duration: 1.1, ease: EASE }}
    >
      <span aria-hidden className="dots absolute inset-0 text-accent opacity-40" />
      <Image src={src} alt={name} fill sizes="(min-width: 768px) 36vw, 100vw" className="object-cover object-top" />
    </motion.div>
    </div>
  );
}
