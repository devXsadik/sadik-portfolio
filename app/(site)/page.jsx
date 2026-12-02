import Link from 'next/link';
import Hero from '@/components/site/Hero';
import WorkList from '@/components/site/WorkList';
import Marquee from '@/components/site/Marquee';
import About from '@/components/site/About';
import Experience from '@/components/site/Experience';
import PostList from '@/components/site/PostList';
import Contact from '@/components/site/Contact';
import { SectionHead } from '@/components/site/motion';
import { getPosts, getProjects, getSite } from '@/lib/content';

export default async function Home() {
  const [site, projects, posts] = await Promise.all([getSite(), getProjects(), getPosts()]);
  const featured = projects.filter((p) => p.featured);
  const shown = featured.length ? featured : projects.slice(0, 4);
  const marqueeWords = site.skills.flatMap((g) => g.items).filter((v, i, a) => a.indexOf(v) === i).slice(0, 12);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.profile.name,
    jobTitle: site.profile.role,
    url: site.seo.url,
    email: `mailto:${site.profile.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Dhaka', addressCountry: 'BD' },
    sameAs: site.socials.filter((s) => s.url.startsWith('http')).map((s) => s.url),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero hero={site.hero} profile={site.profile} />

      <section id="work" className="mx-auto max-w-[1400px] px-5 pb-24 pt-20 md:px-10 md:pb-32 md:pt-32">
        <SectionHead index="01" label="Selected work" />
        <div className="mt-2">
          <WorkList projects={shown} />
        </div>
        {projects.length > shown.length && (
          <div className="mt-10 flex justify-end">
            <Link href="/work" className="link-u text-sm font-medium">
              All {projects.length} projects →
            </Link>
          </div>
        )}
      </section>

      <Marquee items={marqueeWords} />

      <About about={site.about} skills={site.skills} />
      <Experience items={site.experience} principles={site.principles} />

      <section id="writing" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead index="04" label="Writing" />
        <div className="mt-2">
          <PostList posts={posts.slice(0, 3)} />
        </div>
        <div className="mt-10 flex justify-end">
          <Link href="/blog" className="link-u text-sm font-medium">
            All writing →
          </Link>
        </div>
      </section>

      <Contact contact={site.contact} profile={site.profile} />
    </>
  );
}
