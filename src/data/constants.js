import { Github, Linkedin, Mail } from 'lucide-react';

// ─── Personal Info ──────────────────────────────────────
export const PERSONAL = {
  name: 'Hanjala Habib Sadik',
  shortName: 'Sadik',
  role: 'Full-Stack Web Developer',
  email: 'Sadik.work.bd@gmail.com',
  location: 'Dhaka, Bangladesh',
  timezone: 'UTC+6',
  university: 'Daffodil International University',
  degree: 'B.Sc. in Computer Science & Engineering',
};

// ─── Social Links ───────────────────────────────────────
export const SOCIALS = [
  { Icon: Github, href: 'https://github.com/sadikworkbd5622', label: 'GitHub', handle: '@sadikworkbd5622' },
  { Icon: Linkedin, href: 'https://www.linkedin.com/in/hanjala-habib-sadik-644680346/', label: 'LinkedIn', handle: '/in/hanjala-habib-sadik' },
  { Icon: Mail, href: `mailto:Sadik.work.bd@gmail.com`, label: 'Email', handle: 'Sadik.work.bd@gmail.com' },
];

// ─── Navigation ─────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'Home', href: '#hero', id: 'hero' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Journey', href: '#experience', id: 'experience' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];
