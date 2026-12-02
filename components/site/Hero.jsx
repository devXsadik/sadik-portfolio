'use client';
import { motion, useReducedMotion } from 'motion/react';
import CodeWall from './CodeWall';
import Magnetic from './Magnetic';
import { RiseText, EASE } from './motion';
import { splitEmphasis } from '@/lib/markdown';
import { liveLinks } from '@/lib/site-defaults';

export default function Hero({ hero, profile, github, layout }) {
  const reduce = useReducedMotion();
  const [primary] = liveLinks([{ label: hero.primaryLabel, href: hero.primaryUrl }], layout);
  const [secondary] = liveLinks([{ label: hero.secondaryLabel, href: hero.secondaryUrl }], layout);
  const rise = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay },
  });

  return (
    <section id="top" className="flex min-h-[100svh] flex-col">
      <div className="relative h-[46svh] min-h-[320px] w-full md:h-[56svh]">
        <CodeWall words={hero.words?.length ? hero.words : [profile.shortName.toUpperCase()]} />
      </div>
      <div className="mx-auto grid w-full max-w-[1400px] flex-1 content-center gap-x-10 gap-y-6 px-5 pb-10 pt-6 md:px-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <motion.p className="text-sm font-medium text-soft md:text-base" {...rise(0)}>
            {profile.name}, <span className="text-muted">{profile.role.toLowerCase()}</span>
          </motion.p>
          <h1 className="display mt-3 text-balance text-[clamp(2rem,3.7vw,3.6rem)] leading-[1.06]">
            <RiseText parts={splitEmphasis(hero.headline)} immediate delay={0.1} stagger={0.03} />
          </h1>
        </div>
        <div className="lg:col-span-5">
          <motion.p className="max-w-xl leading-relaxed text-soft" {...rise(0.45)}>{hero.intro}</motion.p>
          <motion.div className="mt-5 flex flex-wrap items-center gap-3" {...rise(0.6)}>
            {primary && <Magnetic strength={0.2}>
              <a href={primary.href} className="inline-flex h-12 items-center rounded-lg bg-accent px-6 font-medium text-accent-ink transition-opacity hover:opacity-85">{primary.label}</a>
            </Magnetic>}
            {secondary && <a href={secondary.href} className="inline-flex h-12 items-center rounded-lg border border-line px-6 font-medium transition-colors hover:border-fg">{secondary.label}</a>}
            {github && <a href={github} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center px-2 font-medium text-soft hover:text-fg">GitHub ↗</a>}
          </motion.div>
          {profile.available && (
            <motion.p className="mt-4 flex items-center gap-2.5 text-sm text-muted" {...rise(0.7)}>
              <span aria-hidden className="h-2 w-2 rounded-full bg-accent" />
              {profile.availability}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
