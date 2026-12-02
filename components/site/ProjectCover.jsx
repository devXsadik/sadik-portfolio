import Image from 'next/image';

// Shows the project's cover image, or a typographic poster when there isn't
// one yet. Posters are generated from the project itself, so each is unique
// and stable across builds.
function hash(str = '') {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const THEMES = [
  { bg: '#141311', fg: '#ece8df', accent: '#ff6a3d', line: 'rgba(236,232,223,0.14)' },
  { bg: '#d6461f', fg: '#fff8f2', accent: '#141311', line: 'rgba(255,248,242,0.22)' },
  { bg: '#e4dfd3', fg: '#141311', accent: '#d6461f', line: 'rgba(20,19,17,0.12)' },
  { bg: '#1f2a24', fg: '#e9efe7', accent: '#9fd3a8', line: 'rgba(233,239,231,0.12)' },
];

function Pattern({ seed, color }) {
  const kind = seed % 3;
  if (kind === 0) {
    // concentric arcs
    return (
      <svg viewBox="0 0 400 225" className="absolute inset-0 h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={330} cy={260} r={40 + i * 34} fill="none" stroke={color} strokeWidth="1" />
        ))}
      </svg>
    );
  }
  if (kind === 1) {
    // grid
    return (
      <svg viewBox="0 0 400 225" className="absolute inset-0 h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 11 }, (_, i) => (
          <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="225" stroke={color} strokeWidth="1" />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 45} x2="400" y2={i * 45} stroke={color} strokeWidth="1" />
        ))}
      </svg>
    );
  }
  // diagonal hatching
  return (
    <svg viewBox="0 0 400 225" className="absolute inset-0 h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
      {Array.from({ length: 24 }, (_, i) => (
        <line key={i} x1={i * 26 - 120} y1="225" x2={i * 26 + 105} y2="0" stroke={color} strokeWidth="1" />
      ))}
    </svg>
  );
}

export default function ProjectCover({ project, sizes = '100vw', priority = false, className = '', compact = false }) {
  if (project.cover) {
    return (
      <span className={`relative block overflow-hidden bg-raised ring-1 ring-inset ring-black/5 dark:ring-white/10 ${className}`}>
        <Image src={project.cover} alt={`${project.title} screenshot`} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </span>
    );
  }
  const seed = hash(project.slug || project.title);
  const t = THEMES[seed % THEMES.length];
  return (
    <span
      className={`relative block overflow-hidden ring-1 ring-inset ring-black/5 dark:ring-white/10 ${className}`}
      style={{ background: t.bg, color: t.fg }}
      role="img"
      aria-label={`${project.title} cover`}
    >
      <Pattern seed={seed >> 3} color={t.line} />
      <span className={`absolute left-[6%] top-[8%] font-mono uppercase tracking-[0.12em] opacity-70 ${compact ? 'text-[9px]' : 'text-[11px]'}`}>
        {project.category}
        {project.year ? ` · ${project.year}` : ''}
      </span>
      <span
        className={`serif absolute bottom-[8%] left-[6%] right-[6%] leading-[0.92] tracking-[-0.02em] ${compact ? 'text-[34px]' : 'text-[clamp(2.4rem,7vw,6rem)]'}`}
      >
        {project.title}
        <span style={{ color: t.accent }}>.</span>
      </span>
    </span>
  );
}
