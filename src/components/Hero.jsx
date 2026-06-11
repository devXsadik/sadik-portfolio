import React from 'react';
import { ArrowDown, Github, Linkedin, Mail, Sparkles, Zap, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import hanjalaPhoto from '../assets/hanjala.png';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const stats = [
  { value: '6+', label: 'Projects Built' },
  { value: '3', label: 'Live Apps' },
  { value: '12+', label: 'Technologies' },
];

const floatingBadges = [
  { label: 'React', className: 'top-4 -left-3 sm:top-6 sm:-left-10', delay: 0 },
  { label: 'Node.js', className: 'top-1/3 -right-3 sm:-right-12', delay: 0.6 },
  { label: 'MongoDB', className: 'bottom-20 -left-3 sm:bottom-24 sm:-left-14', delay: 1.2 },
  { label: 'Next.js', className: 'bottom-8 -right-2 sm:bottom-10 sm:-right-10', delay: 0.9 },
];

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-x-hidden pt-20 pb-16 sm:pt-24">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-emerald-500/[0.07] blur-[140px]" />

      <div className="section-container px-6 w-full relative z-10">
        {/* Framed hero with corner brackets */}
        <div className="relative rounded-[2rem] border border-zinc-800/60 bg-zinc-950/30 backdrop-blur-sm px-4 sm:px-10 lg:px-14 py-10 sm:py-12 lg:py-16">
          <span className="pointer-events-none absolute -top-px -left-px w-10 h-10 border-t-2 border-l-2 border-emerald-500/50 rounded-tl-[2rem]" />
          <span className="pointer-events-none absolute -top-px -right-px w-10 h-10 border-t-2 border-r-2 border-emerald-500/50 rounded-tr-[2rem]" />
          <span className="pointer-events-none absolute -bottom-px -left-px w-10 h-10 border-b-2 border-l-2 border-emerald-500/50 rounded-bl-[2rem]" />
          <span className="pointer-events-none absolute -bottom-px -right-px w-10 h-10 border-b-2 border-r-2 border-emerald-500/50 rounded-br-[2rem]" />

          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-8 sm:gap-12 lg:gap-10 items-center">
            <motion.div variants={container} initial="hidden" animate="show" className="order-2 lg:order-1">
              <motion.div variants={item} className="flex items-center gap-3 mb-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Available for work
                </span>
                <span className="text-xs font-mono text-zinc-500">Dhaka, BD · UTC+6</span>
              </motion.div>

              <motion.p variants={item} className="font-mono text-sm text-emerald-400 mb-3">
                <span className="text-zinc-500">{'>'}</span> full-stack web developer
              </motion.p>

              <motion.h1
                variants={item}
                className="font-display text-5xl md:text-7xl lg:text-[5rem] font-bold leading-[1.03] tracking-tight"
              >
                <span className="text-zinc-100">Hanjala</span>
                <br />
                <span className="text-gradient neon-glow">Habib Sadik</span>
              </motion.h1>

              <motion.p variants={item} className="mt-6 text-lg text-zinc-400 leading-relaxed max-w-xl">
                I design and engineer scalable web applications with the MERN stack,
                Next.js, and Tailwind CSS — turning complex problems into elegant,
                production-ready products.
              </motion.p>

              <motion.div variants={item} className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
                <a href="#projects" className="btn-primary">
                  View My Work
                  <ArrowDown size={18} />
                </a>
                <a href="/resume.html" target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  <FileText size={17} />
                  Resume
                </a>
              </motion.div>

              <motion.div variants={item} className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4 sm:gap-5">
                {[
                  { Icon: Github, href: 'https://github.com/sadikworkbd5622', label: 'GitHub' },
                  { Icon: Linkedin, href: 'https://www.linkedin.com/in/hanjala-habib-sadik-644680346/', label: 'LinkedIn' },
                  { Icon: Mail, href: 'mailto:Sadik.work.bd@gmail.com', label: 'Email' },
                ].map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid place-items-center w-10 h-10 rounded-lg border border-zinc-800 text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 hover:bg-emerald-500/5 transition-all duration-200 cursor-pointer"
                  >
                    <Icon size={19} />
                  </a>
                ))}
                <div className="h-8 w-px bg-zinc-800" />
                <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                  {stats.map((s) => (
                    <div key={s.label}>
                      <p className="font-display text-xl font-bold text-emerald-400 leading-none">{s.value}</p>
                      <p className="mt-1 text-[10px] text-zinc-500 whitespace-nowrap">{s.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Photo: code-window frame with floating badges */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="order-1 lg:order-2 flex justify-center lg:justify-end"
            >
              {/* Extra padding on mobile so floating badges don't overflow the section */}
              <div className="relative w-[16rem] xs:w-[18rem] sm:w-[22rem] mx-8 sm:mx-10">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,_rgba(34,197,94,0.25)_0%,_transparent_62%)] blur-2xl scale-125" />

                <div className="relative rounded-2xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-sm overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
                  {/* window top bar */}
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-zinc-800 bg-zinc-900/80">
                    <span className="w-3 h-3 rounded-full bg-red-400/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                    <span className="ml-2 font-mono text-xs text-zinc-500">hanjala.jsx</span>
                  </div>

                  <div className="relative bg-gradient-to-b from-emerald-500/[0.06] to-transparent">
                    <img
                      src={hanjalaPhoto}
                      alt="Hanjala Habib Sadik"
                      className="relative w-full h-auto object-contain select-none"
                      draggable="false"
                    />
                  </div>
                </div>

                {/* floating tech badges */}
                {floatingBadges.map((b) => (
                  <motion.span
                    key={b.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
                    transition={{
                      opacity: { delay: 0.6 + b.delay * 0.2, duration: 0.4 },
                      scale: { delay: 0.6 + b.delay * 0.2, duration: 0.4 },
                      y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: b.delay },
                    }}
                    className={`absolute ${b.className} z-20 rounded-xl border border-zinc-700/70 bg-zinc-900/90 backdrop-blur px-3 py-2 font-mono text-xs text-zinc-200 shadow-lg`}
                  >
                    <span className="text-emerald-400 mr-1">#</span>{b.label}
                  </motion.span>
                ))}

                {/* experience credential card */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="absolute -bottom-4 sm:-bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 rounded-xl border border-emerald-500/25 bg-zinc-900/95 backdrop-blur px-3 sm:px-4 py-2 sm:py-2.5 shadow-xl whitespace-nowrap"
                >
                  <span className="grid place-items-center w-9 h-9 rounded-lg bg-emerald-500/15">
                    <Zap className="text-emerald-400" size={17} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-zinc-100 leading-none">CSE @ DIU</p>
                    <p className="mt-1 text-[11px] text-zinc-500">MERN · Next.js · TS</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-zinc-500 hover:text-emerald-400 transition-colors cursor-pointer"
      >
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase">Scroll</span>
        <span className="grid place-items-center w-6 h-10 rounded-full border border-zinc-700">
          <motion.span
            animate={{ y: [2, 10, 2] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="block w-1 h-1.5 rounded-full bg-emerald-400"
          />
        </span>
      </motion.a>
    </section>
  );
};

export default Hero;
