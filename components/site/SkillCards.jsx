'use client';
import { motion, useReducedMotion } from 'motion/react';
import Spotlight from './Spotlight';
import { EASE } from './motion';

const card = { hidden: { opacity: 0, y: 28 }, show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE, delay: i * 0.07, delayChildren: 0.2 + i * 0.07, staggerChildren: 0.04 } }) };
const chip = { hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: EASE } } };

export default function SkillCards({ skills }) {
  const reduce = useReducedMotion();
  return (
    <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {skills.map((g, i) => (
        <motion.li key={g.group} custom={i} variants={card} initial={reduce ? false : 'hidden'} whileInView="show" viewport={{ once: true, margin: '0px 0px -8% 0px' }}>
          <Spotlight className="h-full rounded-2xl border border-line bg-bg p-6 transition-[border-color] duration-500 hover:border-accent">
            <p className="flex items-baseline justify-between gap-4">
              <span className="display text-lg">{g.group}</span>
              <span className="font-mono text-[13px] text-muted">{g.items.length}</span>
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((t) => (
                <motion.li key={t} variants={chip} className="rounded-md border border-line bg-raised px-2.5 py-1 font-mono text-[13px] text-soft transition-colors duration-200 hover:border-accent hover:text-accent">{t}</motion.li>
              ))}
            </ul>
          </Spotlight>
        </motion.li>
      ))}
    </ul>
  );
}
