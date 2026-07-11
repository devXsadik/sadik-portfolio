import React from 'react';
import {
  Layout, Server, Database, Wrench, Code, Boxes,
  Atom, Globe, FileCode, Code2, Palette, Sparkles, Zap, Cpu,
  Network, Radio, Key, Mail, Flame, ShieldCheck, Table,
  GitBranch, GitPullRequest, Box, Triangle, CloudUpload, Terminal,
  Coffee, Hash, PlusSquare, Bot, RefreshCw, HardDrive,
  Layers, Sparkles as SparklesIcon, Workflow,
} from 'lucide-react';
import Reveal from './Reveal';

const skills = [
  {
    category: 'Frontend',
    icon: Layout,
    accent: 'text-cyan-400',
    iconBg: 'bg-cyan-500/10 border-cyan-500/15',
    strip: 'from-cyan-500/40 via-sky-500/20 to-transparent',
    border: 'hover:border-cyan-500/30',
    items: [
      { name: 'React 18/19', icon: Atom, color: 'text-cyan-400', hover: 'hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-cyan-300' },
      { name: 'Next.js', icon: Globe, color: 'text-zinc-200', hover: 'hover:border-zinc-500/40 hover:bg-zinc-800/80 hover:text-white' },
      { name: 'JavaScript', icon: Code2, color: 'text-yellow-400', hover: 'hover:border-yellow-500/40 hover:bg-yellow-500/10 hover:text-yellow-300' },
      { name: 'TypeScript', icon: FileCode, color: 'text-blue-400', hover: 'hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-300' },
      { name: 'Tailwind CSS', icon: Palette, color: 'text-teal-400', hover: 'hover:border-teal-500/40 hover:bg-teal-500/10 hover:text-teal-300' },
      { name: 'DaisyUI', icon: Sparkles, color: 'text-emerald-400', hover: 'hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-300' },
      { name: 'Vite', icon: Zap, color: 'text-purple-400', hover: 'hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-purple-300' },
      { name: 'Redux', icon: Cpu, color: 'text-violet-400', hover: 'hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-violet-300' },
    ],
  },
  {
    category: 'Backend',
    icon: Server,
    accent: 'text-green-400',
    iconBg: 'bg-green-500/10 border-green-500/15',
    strip: 'from-green-500/40 via-emerald-500/20 to-transparent',
    border: 'hover:border-green-500/30',
    items: [
      { name: 'Node.js', icon: Server, color: 'text-green-400', hover: 'hover:border-green-500/40 hover:bg-green-500/10 hover:text-green-300' },
      { name: 'Express', icon: Cpu, color: 'text-zinc-300', hover: 'hover:border-zinc-500/40 hover:bg-zinc-800/80 hover:text-white' },
      { name: 'REST API', icon: Network, color: 'text-blue-400', hover: 'hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-300' },
      { name: 'Socket.io', icon: Radio, color: 'text-amber-400', hover: 'hover:border-amber-500/40 hover:bg-amber-500/10 hover:text-amber-300' },
      { name: 'JWT', icon: Key, color: 'text-pink-400', hover: 'hover:border-pink-500/40 hover:bg-pink-500/10 hover:text-pink-300' },
      { name: 'Nodemailer', icon: Mail, color: 'text-red-400', hover: 'hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300' },
    ],
  },
  {
    category: 'Database & Cloud',
    icon: Database,
    accent: 'text-emerald-400',
    iconBg: 'bg-emerald-500/10 border-emerald-500/15',
    strip: 'from-emerald-500/40 via-teal-500/20 to-transparent',
    border: 'hover:border-emerald-500/30',
    items: [
      { name: 'MongoDB', icon: Database, color: 'text-emerald-400', hover: 'hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-300' },
      { name: 'Firestore', icon: Flame, color: 'text-orange-400', hover: 'hover:border-orange-500/40 hover:bg-orange-500/10 hover:text-orange-300' },
      { name: 'Firebase Auth', icon: ShieldCheck, color: 'text-amber-400', hover: 'hover:border-amber-500/40 hover:bg-amber-500/10 hover:text-amber-300' },
      { name: 'MySQL', icon: Table, color: 'text-sky-400', hover: 'hover:border-sky-500/40 hover:bg-sky-500/10 hover:text-sky-300' },
      { name: 'Redis', icon: HardDrive, color: 'text-red-500', hover: 'hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300' },
    ],
  },
  {
    category: 'DevOps & Tools',
    icon: Wrench,
    accent: 'text-indigo-400',
    iconBg: 'bg-indigo-500/10 border-indigo-500/15',
    strip: 'from-indigo-500/40 via-violet-500/20 to-transparent',
    border: 'hover:border-indigo-500/30',
    items: [
      { name: 'Git', icon: GitBranch, color: 'text-orange-500', hover: 'hover:border-orange-500/40 hover:bg-orange-500/10 hover:text-orange-300' },
      { name: 'GitHub Actions', icon: GitPullRequest, color: 'text-indigo-400', hover: 'hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-300' },
      { name: 'Docker', icon: Box, color: 'text-sky-400', hover: 'hover:border-sky-500/40 hover:bg-sky-500/10 hover:text-sky-300' },
      { name: 'Vercel', icon: Triangle, color: 'text-zinc-200', hover: 'hover:border-zinc-500/40 hover:bg-zinc-800/80 hover:text-white' },
      { name: 'Firebase Hosting', icon: CloudUpload, color: 'text-amber-400', hover: 'hover:border-amber-500/40 hover:bg-amber-500/10 hover:text-amber-300' },
      { name: 'Linux', icon: Terminal, color: 'text-yellow-400', hover: 'hover:border-yellow-500/40 hover:bg-yellow-500/10 hover:text-yellow-300' },
    ],
  },
  {
    category: 'Languages',
    icon: Code,
    accent: 'text-amber-400',
    iconBg: 'bg-amber-500/10 border-amber-500/15',
    strip: 'from-amber-500/40 via-orange-500/20 to-transparent',
    border: 'hover:border-amber-500/30',
    items: [
      { name: 'JavaScript', icon: Code2, color: 'text-yellow-400', hover: 'hover:border-yellow-500/40 hover:bg-yellow-500/10 hover:text-yellow-300' },
      { name: 'TypeScript', icon: FileCode, color: 'text-blue-400', hover: 'hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-300' },
      { name: 'Python', icon: Terminal, color: 'text-sky-400', hover: 'hover:border-sky-500/40 hover:bg-sky-500/10 hover:text-sky-300' },
      { name: 'Java', icon: Coffee, color: 'text-orange-400', hover: 'hover:border-orange-500/40 hover:bg-orange-500/10 hover:text-orange-300' },
      { name: 'C', icon: Hash, color: 'text-indigo-400', hover: 'hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-300' },
      { name: 'C++', icon: PlusSquare, color: 'text-pink-400', hover: 'hover:border-pink-500/40 hover:bg-pink-500/10 hover:text-pink-300' },
    ],
  },
  {
    category: 'AI & Integrations',
    icon: Boxes,
    accent: 'text-violet-400',
    iconBg: 'bg-violet-500/10 border-violet-500/15',
    strip: 'from-violet-500/40 via-purple-500/20 to-transparent',
    border: 'hover:border-violet-500/30',
    items: [
      { name: 'Google GenAI', icon: Bot, color: 'text-purple-400', hover: 'hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-purple-300' },
      { name: 'EmailJS', icon: Mail, color: 'text-teal-400', hover: 'hover:border-teal-500/40 hover:bg-teal-500/10 hover:text-teal-300' },
      { name: 'WebSockets', icon: Radio, color: 'text-emerald-400', hover: 'hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-300' },
      { name: 'REST APIs', icon: Network, color: 'text-blue-400', hover: 'hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-300' },
      { name: 'Realtime Sync', icon: RefreshCw, color: 'text-sky-400', hover: 'hover:border-sky-500/40 hover:bg-sky-500/10 hover:text-sky-300' },
    ],
  },
];

const marquee = [
  { name: 'React', icon: Atom, color: 'text-cyan-400' },
  { name: 'Next.js', icon: Globe, color: 'text-zinc-200' },
  { name: 'TypeScript', icon: FileCode, color: 'text-blue-400' },
  { name: 'Node.js', icon: Server, color: 'text-green-400' },
  { name: 'MongoDB', icon: Database, color: 'text-emerald-400' },
  { name: 'Firebase', icon: Flame, color: 'text-orange-400' },
  { name: 'Socket.io', icon: Radio, color: 'text-amber-400' },
  { name: 'Tailwind CSS', icon: Palette, color: 'text-teal-400' },
  { name: 'Google GenAI', icon: Bot, color: 'text-purple-400' },
  { name: 'Docker', icon: Box, color: 'text-sky-400' },
  { name: 'Vite', icon: Zap, color: 'text-yellow-400' },
  { name: 'Redis', icon: HardDrive, color: 'text-red-400' },
];

const totalSkills = skills.reduce((sum, g) => sum + g.items.length, 0);

const stackStats = [
  { value: `${totalSkills}+`, label: 'Technologies', icon: Layers },
  { value: String(skills.length), label: 'Categories', icon: Workflow },
  { value: 'Full-Stack', label: 'Coverage', icon: Server },
  { value: 'Production', label: 'Proven in Apps', icon: SparklesIcon },
];

const Skills = () => {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(34,197,94,0.05)_0%,_transparent_55%)]" />
      <div className="absolute inset-0 grid-bg opacity-40" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="mb-12">
          <Reveal>
            <p className="section-label">
              <span className="h-px w-6 bg-emerald-400" /> Skills &amp; Expertise
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-zinc-100 mb-4 leading-tight">
              Tech Stack <span className="text-gradient">Ecosystem</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-zinc-400 text-lg leading-relaxed max-w-4xl lg:whitespace-nowrap">
              A production-proven toolkit across frontend, backend, cloud, DevOps, and AI, built through real projects and shipped to live environments.
            </p>
          </Reveal>
        </div>

        {/* Stats */}
        <Reveal delay={0.14}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {stackStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-zinc-800/70 bg-zinc-900/40 p-5 transition-colors hover:border-emerald-500/25 hover:bg-emerald-500/[0.03]"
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

        {/* Category cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((group, i) => (
            <Reveal key={group.category} delay={(i % 3) * 0.06} className="h-full min-w-0">
              <article className={`group glow-card gradient-border h-full flex flex-col rounded-2xl border border-zinc-800/80 bg-zinc-900/50 overflow-hidden transition-colors ${group.border}`}>
                <div className={`h-0.5 w-full bg-gradient-to-r ${group.strip}`} />

                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className={`grid place-items-center w-10 h-10 rounded-xl border shrink-0 ${group.iconBg} group-hover:scale-105 transition-transform duration-300`}>
                        <group.icon className={group.accent} size={18} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-sm font-semibold text-zinc-100 group-hover:text-emerald-300 transition-colors truncate">
                          {group.category}
                        </h3>
                        <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
                          {group.items.length} tools
                        </p>
                      </div>
                    </div>
                    <span className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-zinc-800 bg-zinc-950/60 shrink-0 ${group.accent}`}>
                      0{i + 1}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {group.items.map((skill) => {
                      const SkillIcon = skill.icon;
                      return (
                        <span
                          key={skill.name}
                          className={`group/chip inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-950/50 border border-zinc-800/70 text-[11px] font-medium text-zinc-400 transition-all duration-200 cursor-default ${skill.hover}`}
                        >
                          <SkillIcon size={13} className={`${skill.color} shrink-0`} />
                          <span>{skill.name}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Marquee */}
      <div className="relative mt-16 overflow-hidden border-y border-zinc-800/60 py-5 bg-zinc-900/30 [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
        <div className="marquee-track flex w-max items-center gap-8">
          {[...marquee, ...marquee].map((tech, i) => {
            const MarqueeIcon = tech.icon;
            return (
              <span
                key={`${tech.name}-${i}`}
                className="flex items-center gap-2 font-mono text-sm text-zinc-500 whitespace-nowrap"
              >
                <MarqueeIcon size={16} className={tech.color} />
                <span className="text-zinc-400">{tech.name}</span>
                <span className="text-emerald-500/25 ml-4">·</span>
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
