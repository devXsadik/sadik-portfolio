import Link from 'next/link';
import Hero from '@/components/site/Hero';
import DotGrid from '@/components/site/DotGrid';
import Metrics from '@/components/site/Metrics';
import Pipeline from '@/components/site/Pipeline';
import WorkStack from '@/components/site/WorkStack';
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
      <Hero hero={site.hero} profile={site.profile} github={site.socials.find((s) => s.label === 'GitHub')?.url} />

      <section className="relative overflow-hidden border-y border-line">
        <DotGrid className="absolute inset-0 h-full w-full" />
        <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="display text-balance text-[clamp(2rem,4vw,3.6rem)] leading-[1.05]">See how my systems run</h2>
              <p className="mt-5 max-w-md leading-relaxed text-soft md:text-lg">Pick a project and follow one input through every stage, from raw data to the final result.</p>
            </div>
            <div className="min-w-0 lg:col-span-7"><Pipeline /></div>
          </div>
          <div className="mt-12"><Metrics /></div>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-[1400px] px-5 pb-24 pt-20 md:px-10 md:pb-32 md:pt-28">
        <h2 className="display mb-10 text-[clamp(2.2rem,5.4vw,5rem)] leading-none md:-mb-2">Selected work</h2>
        <div>
          <WorkStack projects={shown.map(({ body, ...p }) => p)} />
        </div>
        {projects.length > shown.length && (
          <div className="mt-10 flex justify-end">
            <Link href="/work" className="link-u text-sm font-medium">
              All {projects.length} projects →
            </Link>
          </div>
        )}
      </section>

      <About about={site.about} skills={site.skills} profile={site.profile} projects={projects} />
      <Experience items={site.experience} principles={site.principles} />

      <section id="writing" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead label="Writing" />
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
