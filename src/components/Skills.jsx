import React from 'react';
import {
  Layout, Server, Database, Wrench, Code, Boxes,
  Atom, Globe, FileCode, Code2, Palette, Sparkles, Zap, Cpu,
  Network, Radio, Key, Mail, Flame, ShieldCheck, Table,
  GitBranch, GitPullRequest, Box, Triangle, CloudUpload, Terminal,
  Coffee, Hash, PlusSquare, Bot, RefreshCw, HardDrive,
} from 'lucide-react';
import Reveal from './Reveal';

const skills = [
  {
    category: 'Frontend',
    icon: Layout,
    items: [
      { name: 'React 18/19', icon: Atom, color: 'text-cyan-400', hover: 'hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-300' },
      { name: 'Next.js', icon: Globe, color: 'text-white', hover: 'hover:border-zinc-400 hover:bg-zinc-800 hover:text-white' },
      { name: 'JavaScript', icon: Code2, color: 'text-yellow-400', hover: 'hover:border-yellow-500/50 hover:bg-yellow-500/10 hover:text-yellow-300' },
      { name: 'TypeScript', icon: FileCode, color: 'text-blue-400', hover: 'hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-300' },
      { name: 'Tailwind CSS', icon: Palette, color: 'text-teal-400', hover: 'hover:border-teal-500/50 hover:bg-teal-500/10 hover:text-teal-300' },
      { name: 'DaisyUI', icon: Sparkles, color: 'text-emerald-400', hover: 'hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-300' },
      { name: 'Vite', icon: Zap, color: 'text-purple-400', hover: 'hover:border-purple-500/50 hover:bg-purple-500/10 hover:text-purple-300' },
      { name: 'Redux', icon: Cpu, color: 'text-violet-400', hover: 'hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-violet-300' },
    ],
  },
  {
    category: 'Backend',
    icon: Server,
    items: [
      { name: 'Node.js', icon: Server, color: 'text-green-400', hover: 'hover:border-green-500/50 hover:bg-green-500/10 hover:text-green-300' },
      { name: 'Express', icon: Cpu, color: 'text-zinc-300', hover: 'hover:border-zinc-400 hover:bg-zinc-800 hover:text-white' },
      { name: 'REST API', icon: Network, color: 'text-blue-400', hover: 'hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-300' },
      { name: 'Socket.io', icon: Radio, color: 'text-amber-400', hover: 'hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-300' },
      { name: 'JWT', icon: Key, color: 'text-pink-400', hover: 'hover:border-pink-500/50 hover:bg-pink-500/10 hover:text-pink-300' },
      { name: 'Nodemailer', icon: Mail, color: 'text-red-400', hover: 'hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-300' },
    ],
  },
  {
    category: 'Database & Cloud',
    icon: Database,
    items: [
      { name: 'MongoDB', icon: Database, color: 'text-emerald-400', hover: 'hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-300' },
      { name: 'Firestore', icon: Flame, color: 'text-orange-400', hover: 'hover:border-orange-500/50 hover:bg-orange-500/10 hover:text-orange-300' },
      { name: 'Firebase Auth', icon: ShieldCheck, color: 'text-amber-400', hover: 'hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-300' },
      { name: 'MySQL', icon: Table, color: 'text-sky-400', hover: 'hover:border-sky-500/50 hover:bg-sky-500/10 hover:text-sky-300' },
      { name: 'Redis', icon: HardDrive, color: 'text-red-500', hover: 'hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-300' },
    ],
  },
  {
    category: 'DevOps & Tools',
    icon: Wrench,
    items: [
      { name: 'Git', icon: GitBranch, color: 'text-orange-500', hover: 'hover:border-orange-500/50 hover:bg-orange-500/10 hover:text-orange-300' },
      { name: 'GitHub Actions', icon: GitPullRequest, color: 'text-indigo-400', hover: 'hover:border-indigo-500/50 hover:bg-indigo-500/10 hover:text-indigo-300' },
      { name: 'Docker', icon: Box, color: 'text-sky-400', hover: 'hover:border-sky-500/50 hover:bg-sky-500/10 hover:text-sky-300' },
      { name: 'Vercel', icon: Triangle, color: 'text-white', hover: 'hover:border-zinc-400 hover:bg-zinc-800 hover:text-white' },
      { name: 'Firebase Hosting', icon: CloudUpload, color: 'text-amber-400', hover: 'hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-300' },
      { name: 'Linux', icon: Terminal, color: 'text-yellow-400', hover: 'hover:border-yellow-500/50 hover:bg-yellow-500/10 hover:text-yellow-300' },
    ],
  },
  {
    category: 'Languages',
    icon: Code,
    items: [
      { name: 'JavaScript', icon: Code2, color: 'text-yellow-400', hover: 'hover:border-yellow-500/50 hover:bg-yellow-500/10 hover:text-yellow-300' },
      { name: 'TypeScript', icon: FileCode, color: 'text-blue-400', hover: 'hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-300' },
      { name: 'Python', icon: Terminal, color: 'text-sky-400', hover: 'hover:border-sky-500/50 hover:bg-sky-500/10 hover:text-sky-300' },
      { name: 'Java', icon: Coffee, color: 'text-orange-400', hover: 'hover:border-orange-500/50 hover:bg-orange-500/10 hover:text-orange-300' },
      { name: 'C', icon: Hash, color: 'text-indigo-400', hover: 'hover:border-indigo-500/50 hover:bg-indigo-500/10 hover:text-indigo-300' },
      { name: 'C++', icon: PlusSquare, color: 'text-pink-400', hover: 'hover:border-pink-500/50 hover:bg-pink-500/10 hover:text-pink-300' },
    ],
  },
  {
    category: 'AI & Integrations',
    icon: Boxes,
    items: [
      { name: 'Google GenAI', icon: Bot, color: 'text-purple-400', hover: 'hover:border-purple-500/50 hover:bg-purple-500/10 hover:text-purple-300' },
      { name: 'EmailJS', icon: Mail, color: 'text-teal-400', hover: 'hover:border-teal-500/50 hover:bg-teal-500/10 hover:text-teal-300' },
      { name: 'WebSockets', icon: Radio, color: 'text-emerald-400', hover: 'hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-300' },
      { name: 'REST APIs', icon: Network, color: 'text-blue-400', hover: 'hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-300' },
      { name: 'Realtime Sync', icon: RefreshCw, color: 'text-sky-400', hover: 'hover:border-sky-500/50 hover:bg-sky-500/10 hover:text-sky-300' },
    ],
  },
];

const marquee = [
  { name: 'React', icon: Atom, color: 'text-cyan-400' },
  { name: 'Next.js', icon: Globe, color: 'text-white' },
  { name: 'TypeScript', icon: FileCode, color: 'text-blue-400' },
  { name: 'Node.js', icon: Server, color: 'text-green-400' },
  { name: 'Express', icon: Cpu, color: 'text-zinc-300' },
  { name: 'MongoDB', icon: Database, color: 'text-emerald-400' },
  { name: 'Firebase', icon: Flame, color: 'text-orange-400' },
  { name: 'Socket.io', icon: Radio, color: 'text-amber-400' },
  { name: 'Tailwind CSS', icon: Palette, color: 'text-teal-400' },
  { name: 'JWT', icon: Key, color: 'text-pink-400' },
  { name: 'Google GenAI', icon: Bot, color: 'text-purple-400' },
  { name: 'Vite', icon: Zap, color: 'text-yellow-400' },
];

const Skills = () => {
  return (
    <section id="skills" className="py-28 relative overflow-hidden bg-zinc-950">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(34,197,94,0.04)_0%,_transparent_60%)]" />
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <Reveal>
          <p className="text-emerald-400 font-mono text-sm tracking-wider uppercase block mb-3">
            // Skills &amp; Expertise
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-100 mb-4 leading-tight">
            Tech Stack <span className="text-gradient">Ecosystem</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-zinc-400 text-base sm:text-lg mb-14 max-w-2xl leading-relaxed">
            A versatile, production-proven toolkit honed across full-stack applications, intelligent AI pipelines, and resilient cloud architectures.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, i) => (
            <Reveal key={group.category} delay={(i % 3) * 0.08}>
              <div className="glow-card group h-full rounded-2xl bg-zinc-900/60 border border-zinc-800/90 hover:border-emerald-500/40 p-7 flex flex-col transition-all duration-300">
                <div className="flex items-center gap-3.5 mb-6">
                  <span className="grid place-items-center w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 group-hover:scale-105 group-hover:bg-emerald-500/20 transition-all duration-300 shadow-sm">
                    <group.icon className="text-emerald-400" size={20} />
                  </span>
                  <h3 className="font-display text-sm font-bold tracking-[0.12em] uppercase text-zinc-100 group-hover:text-emerald-300 transition-colors">
                    {group.category}
                  </h3>
                </div>
                
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => {
                    const SkillIcon = skill.icon;
                    return (
                      <span
                        key={skill.name}
                        className={`group/chip inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-800/80 border border-zinc-700/80 text-xs font-semibold text-zinc-300 transition-all duration-200 cursor-default shadow-sm ${skill.hover}`}
                      >
                        <SkillIcon size={15} className={`${skill.color} group-hover/chip:scale-110 transition-transform shrink-0`} />
                        <span>{skill.name}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Infinite Marquee with Icons */}
      <div className="relative mt-20 overflow-hidden border-y border-zinc-800/80 py-6 bg-zinc-900/30 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <div className="marquee-track flex w-max items-center gap-10">
          {[...marquee, ...marquee].map((tech, i) => {
            const MarqueeIcon = tech.icon;
            return (
              <span key={i} className="flex items-center gap-2.5 font-display text-lg sm:text-xl font-bold text-zinc-400 whitespace-nowrap hover:text-white transition-colors">
                <MarqueeIcon size={20} className={tech.color} />
                <span>{tech.name}</span>
                <span className="text-emerald-500/30 ml-8 font-light">/</span>
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
