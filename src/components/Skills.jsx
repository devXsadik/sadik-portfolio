import React from 'react';
import { Layout, Server, Database, Wrench, Code, Boxes } from 'lucide-react';
import Reveal from './Reveal';

const skills = [
  { category: 'Frontend', icon: Layout, items: ['React 18/19', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'DaisyUI', 'Vite', 'Redux'] },
  { category: 'Backend', icon: Server, items: ['Node.js', 'Express', 'REST API', 'Socket.io', 'JWT', 'Nodemailer'] },
  { category: 'Database & Cloud', icon: Database, items: ['MongoDB', 'Firestore', 'Firebase Auth', 'MySQL', 'Redis'] },
  { category: 'DevOps & Tools', icon: Wrench, items: ['Git', 'GitHub Actions', 'Docker', 'Vercel', 'Firebase Hosting', 'Linux'] },
  { category: 'Languages', icon: Code, items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C', 'C++'] },
  { category: 'AI & Integrations', icon: Boxes, items: ['Google GenAI', 'EmailJS', 'WebSockets', 'REST APIs', 'Realtime Sync'] },
];

const marquee = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Firebase', 'Socket.io', 'Tailwind CSS', 'JWT', 'Google GenAI', 'Vite'];

const Skills = () => {
  return (
    <section id="skills" className="section-padding relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(34,197,94,0.03)_0%,_transparent_60%)]" />
      <div className="section-container relative z-10">
        <Reveal>
          <p className="section-label">
            <span className="h-px w-6 bg-emerald-400" /> Skills & Expertise
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-zinc-100 mb-4 leading-tight">
            Tech Stack <span className="text-gradient">Ecosystem</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-zinc-400 text-lg mb-14 max-w-2xl">
            A versatile toolkit honed across real projects — from pixel-perfect frontends to resilient backend systems.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, i) => (
            <Reveal key={group.category} delay={(i % 3) * 0.08}>
              <div className="glow-card group h-full rounded-2xl bg-zinc-900/50 border border-zinc-800 p-7">
                <div className="flex items-center gap-3 mb-5">
                  <span className="grid place-items-center w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/15 group-hover:scale-105 transition-transform duration-300">
                    <group.icon className="text-emerald-400" size={19} />
                  </span>
                  <h3 className="font-display text-sm font-semibold tracking-[0.12em] uppercase text-zinc-200">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span key={skill} className="chip">{skill}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="relative mt-16 overflow-hidden border-y border-zinc-800/60 py-5 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <div className="marquee-track flex w-max items-center gap-10">
          {[...marquee, ...marquee].map((tech, i) => (
            <span key={i} className="font-display text-xl font-semibold text-zinc-600 whitespace-nowrap">
              {tech}
              <span className="text-emerald-500/40 ml-10">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
