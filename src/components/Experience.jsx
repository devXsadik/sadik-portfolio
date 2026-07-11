import React from 'react';
import {
  GraduationCap, Rocket, Code2, Radio,
  TrendingUp, Layers, Sparkles, ArrowUpRight,
} from 'lucide-react';
import Reveal from './Reveal';

const timeline = [
  {
    icon: Radio,
    period: '2026',
    title: 'Real-Time & AI-Integrated Apps',
    org: 'Personal & Freelance Projects',
    type: 'AI & Real-Time',
    description: 'Built CricketHub-BD with real-time chat & match analytics over Socket.io, and integrated AI-powered features into MessPRO using Google GenAI.',
    tags: ['Socket.io', 'Google GenAI', 'MongoDB'],
    gradient: 'from-emerald-500/15 via-teal-500/5 to-transparent',
    strip: 'from-emerald-500/40 via-teal-500/20 to-transparent',
    accent: 'text-emerald-400',
    dot: 'bg-emerald-400',
    border: 'group-hover:border-emerald-500/35',
    highlights: ['Live Socket.io chat at scale', 'AI meal suggestions in MessPRO'],
  },
  {
    icon: Rocket,
    period: '2025 — 2026',
    title: 'Full-Stack Product Builder',
    org: 'Personal & Freelance Projects',
    type: 'Product Engineering',
    description: 'Designed and deployed MessPRO (meal management with AI suggestions) and Boi Poka (book community platform) — end-to-end with Firebase, auth, and live deployments.',
    tags: ['React', 'Firebase', 'Tailwind CSS'],
    gradient: 'from-sky-500/15 via-blue-500/5 to-transparent',
    strip: 'from-sky-500/40 via-blue-500/20 to-transparent',
    accent: 'text-sky-400',
    dot: 'bg-sky-400',
    border: 'group-hover:border-sky-500/35',
    highlights: ['End-to-end auth & deployment', 'Production apps on Vercel & Firebase'],
  },
  {
    icon: Code2,
    period: '2024',
    title: 'Started Web Development',
    org: 'Self-taught + University',
    type: 'Foundation',
    description: 'Dove into the MERN stack and modern tooling — building REST APIs, responsive UIs, and shipping real projects to Vercel and Firebase Hosting.',
    tags: ['Node.js', 'Express', 'MongoDB'],
    gradient: 'from-amber-500/15 via-orange-500/5 to-transparent',
    strip: 'from-amber-500/40 via-orange-500/20 to-transparent',
    accent: 'text-amber-400',
    dot: 'bg-amber-400',
    border: 'group-hover:border-amber-500/35',
    highlights: ['MERN stack fundamentals', 'First live deployments shipped'],
  },
  {
    icon: GraduationCap,
    period: 'Ongoing',
    title: 'B.Sc. in Computer Science & Engineering',
    org: 'Daffodil International University',
    type: 'Education',
    description: 'Studying core CS — data structures, algorithms, databases, and software engineering — while applying it to real-world applications.',
    tags: ['DSA', 'DBMS', 'Software Engineering'],
    gradient: 'from-violet-500/15 via-purple-500/5 to-transparent',
    strip: 'from-violet-500/40 via-purple-500/20 to-transparent',
    accent: 'text-violet-400',
    dot: 'bg-violet-400',
    border: 'group-hover:border-violet-500/35',
    highlights: ['Core CS theory + practice', 'Applied learning through projects'],
  },
];

const journeyStats = [
  { value: '4+', label: 'Years Learning', icon: TrendingUp },
  { value: '4', label: 'Key Milestones', icon: Layers },
  { value: '6+', label: 'Shipped Projects', icon: Rocket },
  { value: '12+', label: 'Technologies', icon: Sparkles },
];

const phases = [
  { label: 'Education', active: true },
  { label: 'Foundation', active: true },
  { label: 'Products', active: true },
  { label: 'AI & Real-Time', active: true },
];

const Experience = () => {
  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(34,197,94,0.05)_0%,_transparent_55%)]" />
      <div className="absolute inset-0 grid-bg opacity-60" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <Reveal>
            <p className="section-label">
              <span className="h-px w-6 bg-emerald-400" /> Journey
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-zinc-100 mb-4 leading-tight">
              Experience & <span className="text-gradient">Growth</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-zinc-400 text-lg leading-relaxed">
              From academic foundations to shipping production apps — a deliberate path through
              full-stack engineering, product building, and AI integration.
            </p>
          </Reveal>
        </div>

        {/* Stats + Phase Progress */}
        <Reveal delay={0.12}>
          <div className="mb-14 rounded-3xl border border-zinc-800/80 bg-zinc-900/40 backdrop-blur-sm p-6 sm:p-8 shadow-xl">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
              {journeyStats.map((stat) => (
                <div
                  key={stat.label}
                  className="group rounded-2xl border border-zinc-800/70 bg-zinc-950/50 p-4 sm:p-5 transition-colors hover:border-emerald-500/25 hover:bg-emerald-500/[0.03]"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="grid place-items-center w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/15">
                      <stat.icon className="text-emerald-400" size={15} />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      {stat.label}
                    </span>
                  </div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-emerald-400 leading-none">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-zinc-800/70">
              <div className="flex items-center justify-between gap-4 mb-3">
                <p className="font-mono text-xs text-zinc-500 uppercase tracking-wider">
                  Career trajectory
                </p>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Currently building
                </span>
              </div>
              <div className="relative h-2 rounded-full bg-zinc-800/80 overflow-hidden mb-4">
                <div className="absolute inset-y-0 left-0 w-full rounded-full bg-gradient-to-r from-violet-500/60 via-amber-500/60 via-sky-500/60 to-emerald-500/80" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {phases.map((phase, i) => (
                  <div
                    key={phase.label}
                    className="flex items-center gap-2 rounded-xl border border-zinc-800/60 bg-zinc-950/40 px-3 py-2"
                  >
                    <span className="font-mono text-[10px] text-emerald-500/70">0{i + 1}</span>
                    <span className="text-xs text-zinc-300 truncate">{phase.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Timeline */}
        <div className="grid lg:grid-cols-[280px_1fr] xl:grid-cols-[320px_1fr] gap-10 lg:gap-14 items-start">
          {/* Sticky sidebar */}
          <Reveal delay={0.15} direction="left">
            <div className="lg:sticky lg:top-28 space-y-5">
              <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-6 glow-card">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400 mb-3">
                  Focus now
                </p>
                <h3 className="font-display text-xl font-bold text-zinc-100 mb-2 leading-snug">
                  AI-integrated, real-time products
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-5">
                  Combining Socket.io live systems with Google GenAI to build smarter, faster user experiences.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Socket.io', 'GenAI', 'MongoDB', 'React'].map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
              </div>

              <div className="hidden lg:block rounded-2xl border border-dashed border-zinc-800/80 bg-zinc-950/30 p-5">
                <p className="text-xs text-zinc-500 leading-relaxed">
                  Scroll through milestones — each phase reflects skills gained, projects shipped,
                  and problems solved along the way.
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs text-emerald-400 font-mono">
                  <ArrowUpRight size={14} />
                  <span>4 milestones · newest first</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Timeline cards */}
          <div className="relative">
            <span className="absolute left-[19px] top-3 bottom-3 w-px bg-gradient-to-b from-emerald-500/50 via-zinc-700/80 to-transparent hidden sm:block" />

            <div className="space-y-8">
              {timeline.map((entry, i) => (
                <Reveal key={entry.title} delay={i * 0.08} direction="right">
                  <article className={`group relative pl-0 sm:pl-14`}>
                    {/* Timeline node */}
                    <span className="absolute left-0 top-7 hidden sm:grid place-items-center w-10 h-10 rounded-2xl bg-zinc-950 border-2 border-emerald-500/40 shadow-[0_0_20px_rgba(34,197,94,0.15)] z-10 transition-transform group-hover:scale-110">
                      <entry.icon className={entry.accent} size={18} />
                    </span>

                    <div className={`glow-card gradient-border rounded-2xl border border-zinc-800/80 bg-zinc-900/50 overflow-hidden transition-colors ${entry.border}`}>
                      {/* Accent gradient strip */}
                      <div className={`h-1 w-full bg-gradient-to-r ${entry.strip}`} />

                      <div className="p-6 sm:p-7">
                        <div className="flex flex-wrap items-start gap-3 mb-4">
                          <div className="flex items-center gap-3 flex-1 min-w-[200px]">
                            <span className="sm:hidden grid place-items-center w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-800 shrink-0">
                              <entry.icon className={entry.accent} size={18} />
                            </span>
                            <div>
                              <div className="flex flex-wrap items-center gap-2 mb-1">
                                <span className="font-mono text-[10px] text-zinc-500">0{timeline.length - i}</span>
                                <span className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border border-zinc-700/60 bg-zinc-950/60 ${entry.accent}`}>
                                  {entry.type}
                                </span>
                              </div>
                              <h3 className="font-display text-lg sm:text-xl font-semibold text-zinc-100 group-hover:text-emerald-300 transition-colors">
                                {entry.title}
                              </h3>
                            </div>
                          </div>
                          <span className={`font-mono text-xs ${entry.accent} bg-zinc-950/80 border border-zinc-800 rounded-full px-3 py-1.5 shrink-0`}>
                            {entry.period}
                          </span>
                        </div>

                        <p className="text-sm font-medium text-zinc-300 mb-3 flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-emerald-400" />
                          {entry.org}
                        </p>

                        <p className="text-zinc-400 text-sm leading-relaxed mb-5">
                          {entry.description}
                        </p>

                        {/* Highlights */}
                        <ul className="grid sm:grid-cols-2 gap-2 mb-5">
                          {entry.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-start gap-2 text-xs text-zinc-400 bg-zinc-950/40 border border-zinc-800/60 rounded-lg px-3 py-2"
                            >
                              <span className={`mt-1 w-1.5 h-1.5 rounded-full shrink-0 ${entry.dot}`} />
                              {h}
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-800/60">
                          {entry.tags.map((t) => (
                            <span key={t} className="chip">{t}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
