'use client';
// Small set of motion primitives used across the site. One motion language:
// text rises out of a mask, blocks fade up a short distance, all on the same
// expo-out curve. Everything respects prefers-reduced-motion.
import { motion, useReducedMotion, useInView } from 'motion/react';
import { useRef } from 'react';

export const EASE = [0.16, 1, 0.3, 1];

// Splits a string into words that slide up from behind a mask.
// `text` may contain *italic* segments that render in the serif accent.
export function RiseText({ parts, as: Tag = 'span', className = '', delay = 0, stagger = 0.045, once = true, immediate = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const show = immediate || inView;
  let i = 0;
  return (
    <Tag ref={ref} className={className}>
      {parts.map((part, pi) =>
        part.text.split(/(\s+)/).map((word, wi) => {
          if (/^\s+$/.test(word)) return ' ';
          if (!word) return null;
          const idx = i++;
          return (
            <span key={`${pi}-${wi}`} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
              <motion.span
                className={`inline-block will-change-transform ${part.em ? 'serif-em text-accent' : ''}`}
                initial={reduce ? false : { y: '110%' }}
                animate={show ? { y: '0%' } : undefined}
                transition={{ duration: 1, ease: EASE, delay: delay + idx * stagger }}
              >
                {word}
              </motion.span>
            </span>
          );
        })
      )}
    </Tag>
  );
}

export function FadeUp({ children, delay = 0, y = 24, className = '', as = 'div', ...rest }) {
  const reduce = useReducedMotion();
  const Comp = motion[as] ?? motion.div;
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

// A thin rule that draws itself from left to right when it scrolls into view.
export function Rule({ className = '', delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      className={`h-px origin-left bg-line ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: EASE, delay }}
    />
  );
}

export function SectionHead({ index, label, children, className = '' }) {
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-4">
        <p className="label">
          <span className="text-accent">{index}</span>
          <span className="mx-2">/</span>
          {label}
        </p>
      </div>
      <Rule className="mt-4" />
      {children}
    </div>
  );
}
