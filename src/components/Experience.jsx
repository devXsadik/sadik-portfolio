import React from 'react';
import { GraduationCap, Rocket, Code2, Radio } from 'lucide-react';
import Reveal from './Reveal';

const timeline = [
  {
    icon: Radio,
    period: '2026',
    title: 'Real-Time & AI-Integrated Apps',
    org: 'Personal & Freelance Projects',
    description: 'Built CricketHub-BD with real-time chat & match analytics over Socket.io, and integrated AI-powered features into MessPRO using Google GenAI.',
    tags: ['Socket.io', 'Google GenAI', 'MongoDB'],
  },
  {
    icon: Rocket,
    period: '2025 — 2026',
    title: 'Full-Stack Product Builder',
    org: 'Personal & Freelance Projects',
    description: 'Designed and deployed MessPRO (meal management with AI suggestions) and Boi Poka (book community platform) — end-to-end with Firebase, auth, and live deployments.',
    tags: ['React', 'Firebase', 'Tailwind CSS'],
  },
  {
    icon: Code2,
    period: '2024',
    title: 'Started Web Development',
    org: 'Self-taught + University',
    description: 'Dove into the MERN stack and modern tooling — building REST APIs, responsive UIs, and shipping real projects to Vercel and Firebase Hosting.',
    tags: ['Node.js', 'Express', 'MongoDB'],
  },
  {
    icon: GraduationCap,
    period: 'Ongoing',
    title: 'B.Sc. in Computer Science & Engineering',
    org: 'Daffodil International University',
    description: 'Studying core CS — data structures, algorithms, databases, and software engineering — while applying it to real-world applications.',
    tags: ['DSA', 'DBMS', 'Software Engineering'],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section-padding relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(34,197,94,0.03)_0%,_transparent_60%)]" />
      <div className="section-container relative z-10">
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
          <p className="text-zinc-400 text-lg mb-14 max-w-2xl">
            My path from curious beginner to building production-grade applications across multiple domains.
          </p>
        </Reveal>

        <div className="relative pl-8 sm:pl-10">
          <span className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-emerald-500/60 via-zinc-800 to-transparent" />
          <div className="space-y-10">
            {timeline.map((entry, i) => (
              <Reveal key={entry.title} delay={i * 0.08} direction="left">
                <div className="relative">
                  <span className="absolute -left-8 sm:-left-10 top-1 grid place-items-center w-6 h-6 rounded-full bg-zinc-950 border-2 border-emerald-500/60">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  </span>
                  <div className="glow-card rounded-2xl bg-zinc-900/50 border border-zinc-800 p-6">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
                      <span className="grid place-items-center w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/15 shrink-0">
                        <entry.icon className="text-emerald-400" size={17} />
                      </span>
                      <h3 className="font-display text-lg font-semibold text-zinc-100">{entry.title}</h3>
                      <span className="ml-auto font-mono text-xs text-emerald-400 bg-emerald-500/5 border border-emerald-500/15 rounded-full px-2.5 py-1">
                        {entry.period}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-zinc-300 mb-2">{entry.org}</p>
                    <p className="text-zinc-400 text-sm leading-relaxed mb-4">{entry.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {entry.tags.map((t) => (
                        <span key={t} className="chip">{t}</span>
                      ))}
                    </div>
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

export default Experience;
