// Everything the admin can change that isn't in content/site.json yet. The
// first save from the admin writes the chosen values there.
import { METRICS, SHOWCASE } from './showcase.js';

// Built-in homepage sections. `fields` are the texts edited next to the
// section in the admin; `editHref` is where the rest of its content lives.
export const SECTION_TYPES = {
  hero: { name: 'Intro', editHref: '/admin/site#hero', fields: [] },
  systems: { name: 'How my systems run', editHref: '/admin/site#showcase', fields: ['heading', 'text'] },
  work: { name: 'Selected work', editHref: '/admin/projects', fields: ['heading', 'text'] },
  about: { name: 'About', editHref: '/admin/site#about', fields: [] },
  tools: { name: 'Tools and skills', editHref: '/admin/site#skills', fields: ['heading', 'text'] },
  experience: { name: 'Experience', editHref: '/admin/site#experience', fields: ['heading'] },
  principles: { name: 'How I work', editHref: '/admin/site#principles', fields: ['heading', 'text'] },
  credentials: { name: 'Training and leadership', editHref: '/admin/site#credentials', fields: ['heading'] },
  cv: { name: 'CV', editHref: '/admin/site#cv', fields: ['heading', 'text'] },
  writing: { name: 'Blog', editHref: '/admin/site#blog', fields: ['heading', 'text'] },
  contact: { name: 'Contact', editHref: '/admin/site#contact', fields: [] },
};

const SECTIONS = [
  { id: 'hero' },
  { id: 'systems', heading: 'See how my systems run', text: 'Pick a project and follow one input through every stage, from raw data to the final result.' },
  { id: 'work', heading: 'Selected work', text: '' },
  { id: 'about' },
  { id: 'tools', heading: 'Tools I use, *project by project*', text: 'Pick a tool to see where I used it, or a project to see what it runs on.' },
  { id: 'experience', heading: 'Short so far, *built* to last.' },
  { id: 'principles', heading: 'How I work', text: '' },
  { id: 'credentials', heading: 'Leading people, *still learning*' },
  { id: 'cv', heading: 'My CV, *two pages*', text: 'The short version is here. The PDF has the full detail.' },
  { id: 'writing', heading: 'What I learn *while building*', text: 'Notes on full-stack work, applied AI and the reasons behind the decisions in my projects.' },
  { id: 'contact' },
].map((s) => ({ type: s.id, visible: true, ...s }));

export const CUSTOM_BLANK = {
  type: 'custom', visible: true, name: 'New section', heading: '', text: '', image: '', buttonLabel: '', buttonUrl: '', items: [],
};

export const DEFAULTS = {
  layout: SECTIONS,
  nav: [
    { label: 'Work', href: '/#work' },
    { label: 'About', href: '/#about' },
    { label: 'Experience', href: '/#experience' },
    { label: 'CV', href: '/#cv' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/#contact' },
  ],
  hero: {
    words: ['SADIK', '</>', 'DEV'],
    primaryLabel: 'View my work',
    primaryUrl: '#work',
    secondaryLabel: 'View CV',
    secondaryUrl: '#cv',
  },
  showcase: {
    pipelines: SHOWCASE.map((s) => ({ ...s, stages: s.stages.map(([title, text]) => ({ title, text })) })),
    metrics: METRICS,
  },
  cv: {
    projects: ['sobuj-bd', 'damcompare', 'crickethub-bd'],
    education: [{ title: 'B.Sc. in Computer Science & Engineering', org: 'Daffodil International University', period: '2023 – 2026' }],
  },
  blog: {
    heading: 'Notes from the *workbench.*',
    text: 'What I learn while building: full-stack work, applied AI, and the reasons behind the decisions.',
    topics: ['Full-stack', 'Applied AI', 'Open source', 'Hackathons', 'Career'],
    upcomingTitle: 'On my list to write',
    upcoming: [
      { title: 'Keeping AI decisions in rules you can test', topic: 'From TicketAnalyzer' },
      { title: 'Training on 796,582 real GPU jobs', topic: 'From ComputePulse' },
      { title: 'Publishing my first package to npm', topic: 'From bd-map-explorer' },
    ],
  },
  work: {
    heading: 'Things I have *built.*',
    text: 'A few case studies first, then everything else: hackathon builds, open source, client-style apps and the course projects I learned on.',
  },
  contact: {
    heading: "Have something in mind? *Let's talk.*",
    text: '',
    buttonLabel: 'Send message',
    topicLabel: "I'm writing about",
    topics: [
      { label: 'A project', placeholder: 'What are you building, and where are you stuck?' },
      { label: 'A job or internship', placeholder: 'Tell me about the role and the team.' },
      { label: 'Just saying hi', placeholder: 'Say anything you like.' },
    ],
    stepsTitle: 'What happens next',
    steps: [
      { title: 'I read it myself', text: 'Your message comes straight to me.' },
      { title: 'You get a reply', text: 'Usually within a day, with questions if I have any.' },
      { title: 'We pick a next step', text: 'A short call, a plan, or an honest no.' },
    ],
    successTitle: 'Thank you.',
    successText: "Your message is on its way. I'll get back to you soon.",
  },
  footer: {
    tagline: '',
    note: '',
    showWordmark: false,
    showTime: false,
    columns: [
      {
        title: 'Site',
        source: 'links',
        links: [
          { label: 'Work', href: '/work' },
          { label: 'Blog', href: '/blog' },
          { label: 'About', href: '/#about' },
          { label: 'Contact', href: '/#contact' },
        ],
      },
      { title: 'Projects', source: 'projects', links: [] },
      { title: 'Elsewhere', source: 'socials', links: [{ label: 'CV', href: '/hanjala-habib-sadik-cv.pdf' }, { label: 'RSS', href: '/rss.xml' }] },
    ],
  },
};

const isObj = (v) => Boolean(v) && typeof v === 'object' && !Array.isArray(v);

// Saved values win. Objects merge one level deep; lists are replaced whole.
export function withDefaults(site = {}) {
  const out = { ...site };
  for (const [k, def] of Object.entries(DEFAULTS)) {
    out[k] = isObj(def) ? { ...def, ...(site[k] || {}) } : site[k] ?? def;
  }
  // A built-in section added to the code later still shows up in the admin.
  const have = new Set(out.layout.map((s) => s.id));
  out.layout = [...out.layout, ...SECTIONS.filter((s) => !have.has(s.id))];
  return out;
}

// Links come from the admin; never let one run script.
export const safeUrl = (u) => {
  const s = String(u ?? '').trim();
  return /^(https?:\/\/|mailto:|tel:|\/|#)/i.test(s) ? s : '#';
};
export const isExternal = (u) => /^https?:\/\//i.test(u || '');

// Drops links that jump to a homepage section that is switched off.
export function liveLinks(links = [], layout = []) {
  const off = new Set(layout.filter((s) => s.visible === false).map((s) => s.id));
  return links
    .filter((l) => l?.label && l?.href)
    .filter((l) => {
      const m = l.href.match(/^\/?#([\w-]+)$/);
      return !m || !off.has(m[1]);
    })
    .map((l) => ({ ...l, href: safeUrl(l.href) }));
}

// Returns a message for anything that would break the public build, else null.
export function siteProblem(site) {
  if (!isObj(site.profile) || !site.profile.name?.trim()) return 'Profile: your full name is required.';
  if (!site.profile.shortName?.trim()) return 'Profile: the short name is required.';
  try {
    new Intl.DateTimeFormat('en', { timeZone: site.profile.timezone || 'bad' });
  } catch {
    return `Profile: "${site.profile.timezone}" is not a time zone. Try Asia/Dhaka.`;
  }
  let protocol = '';
  try {
    protocol = new URL(site.seo?.url).protocol;
  } catch {}
  if (!/^https?:$/.test(protocol)) return 'SEO: the site URL must be a full address, e.g. https://example.com.';
  for (const k of ['layout', 'nav', 'socials', 'experience', 'skills', 'principles', 'credentials', 'languages']) {
    if (site[k] !== undefined && !Array.isArray(site[k])) return `"${k}" must be a list.`;
  }
  const ids = (site.layout || []).map((s) => s?.id);
  if (ids.some((id) => !/^[a-z][a-z0-9-]*$/.test(id || '')) || new Set(ids).size !== ids.length) {
    return 'Layout: every section needs its own id.';
  }
  return null;
}
