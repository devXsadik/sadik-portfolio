import React from 'react';
import {
  Zap, Shield, Palette, Clock, MessageSquare, Rocket,
  CheckCircle2, Star, Handshake, ArrowRight, Sparkles,
} from 'lucide-react';
import Reveal from './Reveal';

const values = [
  {
    icon: Zap,
    title: 'Fast & Performant',
    description: 'Optimized bundles, lazy loading, and efficient rendering for snappy experiences.',
    metric: '< 2s load',
    accent: 'text-emerald-400',
    dot: 'bg-emerald-400',
    iconBg: 'bg-emerald-500/10 border-emerald-500/15',
    strip: 'from-emerald-500/40 via-teal-500/20 to-transparent',
    border: 'group-hover:border-emerald-500/35',
    tag: 'Performance',
  },
  {
    icon: Shield,
    title: 'Clean & Secure Code',
    description: 'Maintainable code with proper auth, validation, and security best practices.',
    metric: 'JWT + bcrypt',
    accent: 'text-sky-400',
    dot: 'bg-sky-400',
    iconBg: 'bg-sky-500/10 border-sky-500/15',
    strip: 'from-sky-500/40 via-blue-500/20 to-transparent',
    border: 'group-hover:border-sky-500/35',
    tag: 'Security',
  },
  {
    icon: Palette,
    title: 'Pixel-Perfect Design',
    description: 'Responsive, accessible interfaces that look great on every device and screen size.',
    metric: '100% responsive',
    accent: 'text-violet-400',
    dot: 'bg-violet-400',
    iconBg: 'bg-violet-500/10 border-violet-500/15',
    strip: 'from-violet-500/40 via-purple-500/20 to-transparent',
    border: 'group-hover:border-violet-500/35',
    tag: 'Design',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: 'Realistic timelines, progress updates, and reliable delivery on every milestone.',
    metric: 'Weekly updates',
    accent: 'text-amber-400',
    dot: 'bg-amber-400',
    iconBg: 'bg-amber-500/10 border-amber-500/15',
    strip: 'from-amber-500/40 via-orange-500/20 to-transparent',
    border: 'group-hover:border-amber-500/35',
    tag: 'Reliability',
  },
  {
    icon: MessageSquare,
    title: 'Clear Communication',
    description: 'Transparent, proactive updates so you stay in the loop at every stage.',
    metric: '24h response',
    accent: 'text-pink-400',
    dot: 'bg-pink-400',
    iconBg: 'bg-pink-500/10 border-pink-500/15',
    strip: 'from-pink-500/40 via-rose-500/20 to-transparent',
    border: 'group-hover:border-pink-500/35',
    tag: 'Communication',
  },
  {
    icon: Rocket,
    title: 'End-to-End Solutions',
    description: 'Database to deployment — full-stack delivery so you can focus on your vision.',
    metric: 'Full-stack',
    accent: 'text-cyan-400',
    dot: 'bg-cyan-400',
    iconBg: 'bg-cyan-500/10 border-cyan-500/15',
    strip: 'from-cyan-500/40 via-teal-500/20 to-transparent',
    border: 'group-hover:border-cyan-500/35',
    tag: 'Delivery',
  },
];

const trustStats = [
  { value: '6+', label: 'Projects Delivered', icon: Rocket },
  { value: '3', label: 'Live Production Apps', icon: Star },
  { value: '100%', label: 'Client Satisfaction', icon: Handshake },
  { value: '24h', label: 'Avg. Response Time', icon: MessageSquare },
];

const process = [
  { step: '01', label: 'Discovery', desc: 'Understand goals & scope' },
  { step: '02', label: 'Plan', desc: 'Architecture & timeline' },
  { step: '03', label: 'Build', desc: 'Iterative development' },
  { step: '04', label: 'Ship', desc: 'Deploy & handoff' },
];

const commitments = [
  'Clean, documented, maintainable code',
  'Regular progress updates & demos',
  'Post-launch support & bug fixes',
  'Transparent pricing — no hidden costs',
  'Ownership mindset — your goals become my priority',
  'Scalable architecture built for long-term growth',
  'Honest feedback on scope, timeline, and trade-offs',
];

const workNotes = [
  {
    title: 'How I approach every project',
    text: 'I start by listening — understanding your users, business goals, and constraints before writing a single line of code.',
  },
  {
    title: 'What you can expect',
    text: 'Clear milestones, proactive communication, and a developer who treats deadlines and quality with equal seriousness.',
  },
  {
    title: 'After delivery',
    text: 'I stay available for refinements, bug fixes, and guidance so your product keeps performing after launch.',
  },
];

const WhyWorkWithMe = () => {
  return (
    <section id="why-me" className="px-6 pt-12 pb-20 md:pt-14 md:pb-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(34,197,94,0.05)_0%,_transparent_55%)]" />
      <div className="absolute inset-0 grid-bg opacity-50" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-end mb-12">
          <div className="max-w-2xl">
            <Reveal>
              <p className="section-label">
                <span className="h-px w-6 bg-emerald-400" /> Why Work With Me
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-zinc-100 mb-4 leading-tight">
                What I <span className="text-gradient">Bring</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-zinc-400 text-lg leading-relaxed mb-3">
                More than just code — a reliable partner who ships quality products,
                communicates clearly, and treats your project like their own.
              </p>
              <p className="text-zinc-500 text-sm leading-relaxed max-w-2xl">
                Whether you need a full product built from scratch, help scaling an existing app,
                or a developer who understands both frontend polish and backend reliability —
                I bring the technical depth and professionalism your project deserves.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.12} direction="right">
            <div className="hidden lg:flex items-center gap-2 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.06] px-5 py-3">
              <Sparkles className="text-emerald-400" size={18} />
              <span className="text-sm font-medium text-emerald-300">
                Open to freelance & full-time roles
              </span>
            </div>
          </Reveal>
        </div>

        {/* Trust stats */}
        <Reveal delay={0.14}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
            {trustStats.map((stat) => (
              <div
                key={stat.label}
                className="group rounded-2xl border border-zinc-800/70 bg-zinc-900/40 p-5 transition-all hover:border-emerald-500/25 hover:bg-emerald-500/[0.03]"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="grid place-items-center w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/15">
                    <stat.icon className="text-emerald-400" size={15} />
                  </span>
                </div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-emerald-400 leading-none mb-1.5">
                  {stat.value}
                </p>
                <p className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Bento grid */}
        <div className="grid lg:grid-cols-12 gap-5 lg:gap-6 mb-14 items-stretch">
          {/* Featured commitment panel */}
          <Reveal delay={0.16} direction="left" className="lg:col-span-5 min-w-0 h-full">
            <div className="glow-card gradient-border rounded-3xl border border-zinc-800/80 bg-zinc-900/50 overflow-hidden h-full">
              <div className="h-1 w-full bg-gradient-to-r from-emerald-500/50 via-teal-500/30 to-transparent" />
              <div className="p-6 sm:p-7 flex flex-col h-full">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400 mb-3">
                  My commitment
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-100 mb-3 leading-snug">
                  Your vision, built with{' '}
                  <span className="text-gradient">precision &amp; care</span>
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                  I partner with you to understand the problem, architect the right solution,
                  and deliver something you are proud to ship. Every engagement is treated
                  as a collaboration — not a transaction.
                </p>
                <p className="text-xs text-zinc-500 leading-relaxed mb-5 border-l-2 border-emerald-500/30 pl-3">
                  From MVPs and freelance builds to long-term product partnerships, I focus on
                  writing code that is easy to maintain, fast to iterate on, and ready for real users.
                </p>

                <ul className="space-y-2.5 mb-5 flex-1">
                  {commitments.map((c) => (
                    <li key={c} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={15} />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-3 mb-6 pt-4 border-t border-zinc-800/60">
                  {workNotes.map((note) => (
                    <div key={note.title} className="rounded-xl border border-zinc-800/60 bg-zinc-950/40 px-3.5 py-3">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-emerald-400/80 mb-1">
                        {note.title}
                      </p>
                      <p className="text-xs text-zinc-500 leading-relaxed">{note.text}</p>
                    </div>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors group/link mt-auto"
                >
                  Let&apos;s work together
                  <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Value cards */}
          <div className="lg:col-span-7 min-w-0 grid sm:grid-cols-2 gap-4 lg:gap-5">
            {values.map((item, i) => (
              <Reveal key={item.title} delay={0.18 + (i % 2) * 0.05} direction="right" className="h-full min-w-0">
                <article className={`group glow-card gradient-border h-full flex flex-col rounded-2xl border border-zinc-800/80 bg-zinc-900/50 overflow-hidden transition-colors ${item.border}`}>
                  <div className={`h-0.5 w-full bg-gradient-to-r ${item.strip}`} />
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className={`grid place-items-center w-10 h-10 rounded-xl border shrink-0 ${item.iconBg} group-hover:scale-105 transition-transform duration-300`}>
                        <item.icon className={item.accent} size={18} />
                      </span>
                      <span className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-zinc-800 bg-zinc-950/60 whitespace-nowrap ${item.accent}`}>
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="font-display text-[15px] font-semibold text-zinc-100 mb-1.5 group-hover:text-emerald-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-zinc-400 text-[13px] leading-relaxed mb-4 flex-1">
                      {item.description}
                    </p>

                    <div className="flex items-center gap-2 pt-3 border-t border-zinc-800/60 mt-auto">
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${item.dot}`} />
                      <span className="font-mono text-[11px] text-zinc-500">{item.metric}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Process strip */}
        <Reveal delay={0.3}>
          <div className="rounded-3xl border border-zinc-800/80 bg-zinc-900/40 backdrop-blur-sm p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400 mb-2">
                  How I work
                </p>
                <h3 className="font-display text-xl font-bold text-zinc-100">
                  A clear, repeatable process
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-500 bg-zinc-950/60 px-3 py-1.5 rounded-full border border-zinc-800">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Transparent at every step
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {process.map((p, i) => (
                <div
                  key={p.step}
                  className="relative group rounded-2xl border border-zinc-800/70 bg-zinc-950/40 p-5 transition-colors hover:border-emerald-500/25"
                >
                  {i < process.length - 1 && (
                    <span className="hidden lg:block absolute top-1/2 -right-2 w-4 h-px bg-zinc-700/80 z-10" />
                  )}
                  <span className="font-mono text-xs text-emerald-500/70 mb-2 block">{p.step}</span>
                  <h4 className="font-display font-semibold text-zinc-100 mb-1 group-hover:text-emerald-400 transition-colors">
                    {p.label}
                  </h4>
                  <p className="text-xs text-zinc-500">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default WhyWorkWithMe;
