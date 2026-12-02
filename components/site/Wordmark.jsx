'use client';
import { useEffect, useRef } from 'react';

// Letters of a variable face gain weight as the cursor comes near.
export default function Wordmark({ text, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;
    const letters = [...el.children];
    let raf = 0;
    const paint = (x) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        // read every position first, then write
        const mids = letters.map((l) => { const r = l.getBoundingClientRect(); return r.left + r.width / 2; });
        letters.forEach((l, i) => {
          const near = x === null ? 0.5 : Math.max(0, 1 - Math.abs(x - mids[i]) / (innerWidth * 0.3));
          l.style.fontWeight = x === null ? '' : Math.round(200 + near * 700);
          l.style.color = near > 0.6 && x !== null ? 'var(--accent)' : '';
        });
      });
    };
    const move = (e) => paint(e.clientX);
    const leave = () => paint(null);
    el.addEventListener('pointermove', move, { passive: true });
    el.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, []);
  return (
    <p ref={ref} aria-hidden className={`wordmark ${className}`}>
      {[...text].map((c, i) => <span key={i}>{c}</span>)}
    </p>
  );
}
