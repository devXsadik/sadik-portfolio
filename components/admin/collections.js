// What the admin shows for each kind of entry.
export const CONFIG = {
  projects: {
    title: 'Projects',
    singular: 'project',
    desc: 'Case studies shown on the homepage and on /work.',
    publicPath: '/work',
    blank: () => ({
      title: '', summary: '', year: String(new Date().getFullYear()), role: '', context: '', category: '',
      tech: [], cover: '', github: '', live: '', featured: false, order: 10, status: 'draft',
    }),
    template: '## The problem\n\nWhat was broken, slow or missing?\n\n## What I built\n\n- \n\n## What I learned\n\n',
  },
  posts: {
    title: 'Blog posts',
    singular: 'post',
    desc: 'Articles shown on /blog and in the RSS feed.',
    publicPath: '/blog',
    blank: () => ({ title: '', excerpt: '', date: new Date().toISOString().slice(0, 10), tags: [], cover: '', featured: false, status: 'draft' }),
    template: '',
  },
};
