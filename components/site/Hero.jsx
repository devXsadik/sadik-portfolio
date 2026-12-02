'use client';
import Image from 'next/image';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { RiseText, EASE } from './motion';
import { splitEmphasis } from '@/lib/markdown';

export default function Hero({ hero, profile }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -120]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['0%', '18%']);

  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] flex-col justify-end px-5 pb-10 pt-28 md:px-10 md:pb-14">
      <motion.div style={{ y, opacity: fade }} className="mx-auto w-full max-w-[1400px]">
        <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-3 md:mb-12">
          <motion.span
            className="relative block h-12 w-12 overflow-hidden rounded-full bg-raised ring-1 ring-line md:hidden"
            initial={reduce ? false : { scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          >
            <Image src={profile.photo} alt={profile.name} fill sizes="48px" className="object-cover object-top" />
          </motion.span>
          <motion.p
            className="label"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            {hero.eyebrow}
          </motion.p>
          {profile.available && (
            <motion.p
              className="flex items-center gap-2 font-mono text-xs text-soft"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {profile.availability}
            </motion.p>
          )}
        </div>

        <div className="grid items-end gap-10 md:grid-cols-12">
          <h1 className="serif text-[clamp(2.9rem,8.4vw,8.6rem)] leading-[0.95] tracking-[-0.025em] md:col-span-9">
            <RiseText parts={splitEmphasis(hero.headline)} immediate delay={0.25} stagger={0.06} />
          </h1>

          <motion.div
            className="relative hidden aspect-[4/5] w-full overflow-hidden rounded-[3px] bg-raised md:col-span-3 md:block"
            initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.7 }}
          >
            <motion.div style={{ y: imgY }} className="absolute inset-[-10%_0]">
              <Image src={profile.photo} alt={profile.name} fill priority sizes="25vw" className="object-cover object-top mix-blend-multiply dark:mix-blend-normal" />
            </motion.div>
          </motion.div>
        </div>

        <div className="mt-10 grid gap-8 border-t border-line pt-6 md:mt-14 md:grid-cols-12">
          <motion.p
            className="max-w-xl text-lg leading-relaxed text-soft md:col-span-6 md:text-xl"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.9 }}
          >
            {hero.intro}
          </motion.p>
          <motion.div
            className="flex items-end justify-between gap-6 md:col-span-5 md:col-start-8"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
          >
            <a href="#work" className="group inline-flex items-center gap-3 text-sm font-medium">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-fg transition-colors duration-300 group-hover:bg-fg group-hover:text-bg">
                <motion.span animate={reduce ? undefined : { y: [0, 3, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
                  ↓
                </motion.span>
              </span>
              See selected work
            </a>
            <p className="hidden text-right font-mono text-xs text-muted sm:block">
              {profile.location}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
