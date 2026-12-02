'use client';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.35, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

// Words come up to full strength as the paragraph is scrolled past.
export default function LitText({ text, className = '' }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 92%', 'end 55%'] });
  const words = text.split(/\s+/);
  return (
    <p ref={ref} className={className}>
      {reduce ? text : words.map((w, i) => (
        <span key={i}><Word progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 3) / words.length)]}>{w}</Word>{' '}</span>
      ))}
    </p>
  );
}
