import { getSite } from '@/lib/content';

export default async function robots() {
  const { seo } = await getSite();
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] }],
    sitemap: `${seo.url.replace(/\/$/, '')}/sitemap.xml`,
  };
}
