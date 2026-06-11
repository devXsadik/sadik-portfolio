import React from 'react';
import {
  ExternalLink, Github, ArrowUpRight, Star,
  UtensilsCrossed, Trophy, BookOpen, ShoppingCart,
} from 'lucide-react';
import Reveal from './Reveal';

const projects = [
  {
    title: 'MessPRO — Meal Management',
    featured: true,
    description: 'Full-stack meal tracking & mess management platform with real-time sync, email notifications, and AI-powered meal suggestions.',
    tech: ['React 19', 'Firebase', 'Tailwind CSS', 'EmailJS', 'Google GenAI'],
    github: 'https://github.com/sadikworkbd5622/meal-management-system',
    live: 'https://meal-management-3a66d.web.app/',
    icon: UtensilsCrossed,
  },
  {
    title: 'CricketHub-BD',
    featured: true,
    description: 'Cricket information & community platform with real-time chat, match analytics, an admin dashboard, and JWT-secured APIs.',
    tech: ['React 19', 'Express', 'MongoDB', 'Socket.io', 'JWT'],
    github: 'https://github.com/sadikworkbd5622/crickethub-bd',
    live: 'https://crickethub-bd.vercel.app',
    icon: Trophy,
  },
  {
    title: 'Boi Poka — Book Vibe',
    featured: false,
    description: 'Online book discovery & community platform with advanced search, favourites, reviews, and a modern responsive UI.',
    tech: ['React 18', 'Firebase', 'Tailwind', 'DaisyUI'],
    github: 'https://github.com/sadikworkbd5622/boipokabd2026',
    live: 'https://boipokabd2026.vercel.app',
    icon: BookOpen,
  },
  {
    title: 'E-commerce',
    featured: false,
    description: 'React-based e-commerce frontend featuring product listings, shopping cart, authentication, and order management flows.',
    tech: ['React 18', 'Vite', 'Tailwind CSS'],
    github: 'https://github.com/cpcdiu/ecommerce-client',
    live: null,
    icon: ShoppingCart,
  },
];

const ProjectCard = ({ project }) => {
  const Icon = project.icon;
  return (
    <div className="glow-card group relative h-full overflow-hidden rounded-2xl bg-zinc-900/50 border border-zinc-800 p-7 flex flex-col">
      <div className="pointer-events-none absolute -right-16 -top-16 w-40 h-40 rounded-full bg-emerald-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="flex items-start justify-between mb-5">
        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/15 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
          <Icon className="text-emerald-400" size={22} />
        </div>
        {project.featured && (
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
            <Star size={11} className="fill-emerald-400 text-emerald-400" /> Featured
          </span>
        )}
      </div>

      <h3 className="font-display text-xl font-semibold text-zinc-100 mb-3 group-hover:text-emerald-400 transition-colors flex items-center gap-1.5">
        {project.title}
        <ArrowUpRight size={18} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-emerald-400 shrink-0" />
      </h3>
      <p className="text-zinc-400 text-sm leading-relaxed mb-6 flex-1">{project.description}</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((t) => (
          <span key={t} className="chip">{t}</span>
        ))}
      </div>

      <div className="flex items-center gap-4 pt-4 border-t border-zinc-800/80">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-emerald-400 transition-colors cursor-pointer"
        >
          <Github size={16} /> Code
        </a>
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-emerald-400 transition-colors cursor-pointer"
          >
            <ExternalLink size={16} /> Live Demo
          </a>
        )}
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="section-padding relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(34,197,94,0.04)_0%,_transparent_60%)]" />
      <div className="section-container relative z-10">
        <Reveal>
          <p className="section-label">
            <span className="h-px w-6 bg-emerald-400" /> Projects
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-zinc-100 mb-4 leading-tight">
            Featured <span className="text-gradient">Work</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-zinc-400 text-lg mb-14 max-w-2xl">
            Real-world full-stack applications I've built from the ground up — deployed, and actively maintained.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 0.1}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 text-center">
            <a
              href="https://github.com/sadikworkbd5622?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Github size={18} />
              View All Repositories
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Projects;
