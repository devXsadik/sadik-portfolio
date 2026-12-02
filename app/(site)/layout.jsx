import Header from '@/components/site/Header';
import Footer from '@/components/site/Footer';
import SmoothScroll from '@/components/site/SmoothScroll';
import { getPosts, getProjects, getSite } from '@/lib/content';
import { liveLinks, safeUrl } from '@/lib/site-defaults';

// A footer column is a list of links, optionally filled from the content.
function footerColumns(site, projects, posts) {
  const auto = {
    projects: projects.filter((p) => p.featured).slice(0, 5).map((p) => ({ label: p.title, href: `/work/${p.slug}` })),
    posts: posts.slice(0, 3).map((p) => ({ label: p.title, href: `/blog/${p.slug}` })),
    socials: site.socials.filter((s) => s.label && s.url).map((s) => ({ label: s.label, href: safeUrl(s.url), note: s.handle })),
  };
  return (site.footer.columns || [])
    .map((c) => ({ title: c.title, links: [...(auto[c.source] || []), ...liveLinks(c.links, site.layout)] }))
    .filter((c) => c.links.length);
}

export default async function SiteLayout({ children }) {
  const [site, projects, posts] = await Promise.all([getSite(), getProjects(), getPosts()]);
  const { profile } = site;
  return (
    <div className="site">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded focus:bg-fg focus:px-4 focus:py-2 focus:text-bg">
        Skip to content
      </a>
      <SmoothScroll />
      <Header links={liveLinks(site.nav, site.layout)} name={profile.name} shortName={profile.shortName} timezone={profile.timezone} available={profile.available} />
      <main id="main">{children}</main>
      <Footer profile={profile} footer={site.footer} columns={footerColumns(site, projects, posts)} />
    </div>
  );
}
