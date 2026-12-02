import { getPosts, getSite } from '@/lib/content';

export const dynamic = 'force-static';

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function GET() {
  const [site, posts] = await Promise.all([getSite(), getPosts()]);
  const base = site.seo.url.replace(/\/$/, '');
  const items = posts
    .map(
      (p) => `<item><title>${esc(p.title)}</title><link>${base}/blog/${p.slug}</link><guid>${base}/blog/${p.slug}</guid><pubDate>${new Date(`${p.date}T00:00:00Z`).toUTCString()}</pubDate><description>${esc(p.excerpt)}</description></item>`
    )
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(site.profile.name)}: Writing</title><link>${base}/blog</link><description>${esc(site.seo.description)}</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'content-type': 'application/rss+xml; charset=utf-8' } });
}
