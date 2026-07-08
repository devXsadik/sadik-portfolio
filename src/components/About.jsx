import React from 'react';
import { Code2, Cloud, Cpu, GraduationCap, MapPin, Briefcase } from 'lucide-react';
import Reveal from './Reveal';
import { PERSONAL } from '../data/constants';

const highlights = [
  {
    icon: Code2,
    title: 'Full-Stack Development',
    description: 'Building end-to-end web applications with React, Node.js, and MongoDB — from responsive UIs to robust APIs.',
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    description: 'Deploying and scaling applications on Vercel, Netlify, and cloud platforms with CI/CD via GitHub Actions.',
  },
  {
    icon: Cpu,
    title: 'System Architecture',
    description: 'Designing scalable architectures with clean separation of concerns, microservices patterns, and optimal data flow.',
  },
];

const facts = [
  { icon: GraduationCap, label: `CSE @ ${PERSONAL.university}` },
  { icon: MapPin, label: `Based in ${PERSONAL.location}` },
  { icon: Briefcase, label: 'Open to freelance & full-time roles' },
];

const stats = [
  { value: '6+', label: 'Projects Built' },
  { value: '3', label: 'Live Apps' },
  { value: '12+', label: 'Technologies' },
];

const About = () => {
  return (
    <section id="about" className="section-padding relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(34,197,94,0.03)_0%,_transparent_60%)]" />
      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <Reveal>
              <p className="section-label">
                <span className="h-px w-6 bg-emerald-400" /> About Me
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-zinc-100 mb-6 leading-tight">
                Crafting Code, <span className="text-gradient">Building Solutions</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-zinc-400 text-lg leading-relaxed mb-6">
                I'm a Computer Science undergraduate at Daffodil International University with a deep passion
                for web development. I've shipped production apps across e-commerce, sports analytics, and
                community platforms — from real-time systems with Socket.io to AI-powered features with Google GenAI.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                My toolkit spans the MERN stack, Next.js, Firebase, and Tailwind CSS. I believe in writing clean,
                maintainable code and creating experiences that users love — where thoughtful design meets
                solid engineering.
              </p>
            </Reveal>

            <div className="space-y-3 mb-8">
              {facts.map((f, i) => (
                <Reveal key={f.label} delay={0.2 + i * 0.06} direction="left">
                  <div className="flex items-center gap-3 text-zinc-300">
                    <span className="grid place-items-center w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/15 shrink-0">
                      <f.icon className="text-emerald-400" size={17} />
                    </span>
                    <span className="text-sm">{f.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Stats moved from Hero */}
            <Reveal delay={0.3}>
              <div className="flex items-center gap-6 sm:gap-8 pt-6 border-t border-zinc-800/60">
                {stats.map((s) => (
                  <div key={s.label} className="text-center">
                    <p className="font-display text-2xl font-bold text-emerald-400 leading-none">{s.value}</p>
                    <p className="mt-1.5 text-[11px] text-zinc-500 whitespace-nowrap">{s.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="space-y-5">
            {highlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1} direction="right">
                <div className="glow-card group rounded-2xl bg-zinc-900/50 border border-zinc-800 p-6 flex gap-5">
                  <div className="shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/15 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                      <item.icon className="text-emerald-400" size={22} />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-mono text-xs text-emerald-500/70">0{i + 1}</span>
                      <h3 className="font-display text-lg font-semibold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
