'use client';
import { useRef } from 'react';
import {
  motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity, useReducedMotion,
} from 'motion/react';

const wrap = (min, max, v) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

// An endless strip of words that drifts on its own and speeds up (or reverses)
// with your scroll velocity.
export default function Marquee({ items, baseVelocity = -2.2 }) {
  const reduce = useReducedMotion();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 4], { clamp: false });
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = dir.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * f;
    base.set(base.get() + move);
  });

  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className={`px-6 text-[clamp(2.4rem,6vw,5.5rem)] leading-none ${i % 2 ? 'serif-em text-muted' : 'serif'}`}>{t}</span>
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
        </span>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden border-y border-line py-6 md:py-8" aria-label={items.join(', ')}>
      <motion.div className="flex w-max" style={{ x }} aria-hidden>
        {row}
        {row}
      </motion.div>
    </div>
  );
}
