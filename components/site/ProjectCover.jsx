import Image from 'next/image';

// The project's screenshot, or its stack drawn as a small editor window.
export default function ProjectCover({ project, sizes = '100vw', priority = false, className = '', compact = false }) {
  if (project.cover) {
    return (
      <span className={`relative block overflow-hidden bg-raised ${className}`}>
        <Image src={project.cover} alt={`${project.title} screenshot`} fill sizes={sizes} priority={priority} unoptimized={/^https?:/.test(project.cover)} className="object-cover object-left-top" />
      </span>
    );
  }
  const tech = (project.tech || []).slice(0, compact ? 3 : 6);
  return (
    <span className={`relative block overflow-hidden bg-accent ${className}`} role="img" aria-label={`${project.title}, built with ${tech.join(', ')}`}>
      <span className="dots absolute inset-0 text-accent-ink opacity-20" />
      <span className={`absolute flex flex-col overflow-hidden rounded-xl bg-bg font-mono text-fg shadow-2xl shadow-black/30 ${compact ? 'inset-x-6 -bottom-4 top-6 text-[11px]' : 'inset-x-[9%] -bottom-4 top-[14%] text-[clamp(11px,1.15vw,15px)]'}`}>
        <span className="flex items-center gap-2 border-b border-line bg-raised px-4 py-2.5 text-muted">
          <span className="h-2 w-2 rounded-full bg-accent" />
          {project.slug}/stack.json
        </span>
        <span className="block p-4 leading-[1.75] md:p-5">
          <span className="block">{'{'}</span>
          <span className="block pl-[2ch]"><span className="text-accent">&quot;name&quot;</span>: &quot;{project.title}&quot;,</span>
          <span className="block pl-[2ch]"><span className="text-accent">&quot;built_with&quot;</span>: [</span>
          {tech.map((t, i) => <span key={t} className="block pl-[4ch]">&quot;{t}&quot;{i < tech.length - 1 ? ',' : ''}</span>)}
          <span className="block pl-[2ch]">]</span>
          <span className="block">{'}'}</span>
        </span>
      </span>
    </span>
  );
}
