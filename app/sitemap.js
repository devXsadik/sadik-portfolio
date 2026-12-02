import { getPosts, getProjects, getSite } from '@/lib/content';

export default async function sitemap() {
  const [site, projects, posts] = await Promise.all([getSite(), getProjects(), getPosts()]);
  const base = site.seo.url.replace(/\/$/, '');
  return [
    { url: `${base}/`, priority: 1 },
    { url: `${base}/work`, priority: 0.8 },
    { url: `${base}/blog`, priority: 0.8 },
    ...projects.map((p) => ({ url: `${base}/work/${p.slug}`, priority: 0.7 })),
    ...posts.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.date, priority: 0.6 })),
  ];
}
