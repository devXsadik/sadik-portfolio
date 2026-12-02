import { Fragment } from 'react';
import Link from 'next/link';
import Hero from '@/components/site/Hero';
import Credentials from '@/components/site/Credentials';
import CvPreview from '@/components/site/CvPreview';
import CustomSection from '@/components/site/CustomSection';
import DotGrid from '@/components/site/DotGrid';
import Metrics from '@/components/site/Metrics';
import Pipeline from '@/components/site/Pipeline';
import WorkStack from '@/components/site/WorkStack';
import About from '@/components/site/About';
import Tools from '@/components/site/Tools';
import Experience, { Principles } from '@/components/site/Experience';
import BlogSection from '@/components/site/BlogSection';
import Contact from '@/components/site/Contact';
import { getPosts, getProjects, getSite, withMinutes } from '@/lib/content';
import { splitEmphasis } from '@/lib/markdown';
import { isExternal } from '@/lib/site-defaults';

// Which sections appear, and in what order, is set in the admin (Page layout).
const RENDER = {
  hero: ({ site }) => <Hero hero={site.hero} profile={site.profile} github={site.socials.find((s) => s.label === 'GitHub')?.url} layout={site.layout} />,

  systems: ({ site, section }) => {
    const pipelines = (site.showcase.pipelines || []).filter((p) => p.file && p.stages?.length);
    const metrics = (site.showcase.metrics || []).filter((m) => m.label);
    if (!pipelines.length && !metrics.length) return null;
    return (
      <section id="systems" className="relative overflow-hidden border-y border-line">
        <DotGrid className="absolute inset-0 h-full w-full" />
        <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="display text-balance text-[clamp(2rem,4vw,3.6rem)] leading-[1.05]"><Emphasis text={section.heading} /></h2>
              {section.text && <p className="mt-5 max-w-md leading-relaxed text-soft md:text-lg">{section.text}</p>}
            </div>
            {pipelines.length > 0 && <div className="min-w-0 lg:col-span-7"><Pipeline pipelines={pipelines} /></div>}
          </div>
          {metrics.length > 0 && <div className="mt-12"><Metrics metrics={metrics} /></div>}
        </div>
      </section>
    );
  },

  work: ({ section, projects }) => {
    const featured = projects.filter((p) => p.featured);
    const shown = featured.length ? featured : projects.slice(0, 4);
    if (!shown.length) return null;
    return (
      <section id="work" className="mx-auto max-w-[1400px] px-5 pb-24 pt-20 md:px-10 md:pb-32 md:pt-28">
        <h2 className="display text-[clamp(2.2rem,5.4vw,5rem)] leading-none"><Emphasis text={section.heading} /></h2>
        {section.text && <p className="mt-5 max-w-xl leading-relaxed text-soft md:text-lg">{section.text}</p>}
        <div className="mt-10 md:-mt-2">
          <WorkStack projects={shown.map(({ body, ...p }) => p)} />
        </div>
        {projects.length > shown.length && (
          <div className="mt-10 flex justify-end">
            <Link href="/work" className="link-u text-sm font-medium">All {projects.length} projects →</Link>
          </div>
        )}
      </section>
    );
  },

  about: ({ site }) => <About about={site.about} profile={site.profile} />,
  tools: ({ site, section, projects }) => <Tools section={section} skills={site.skills} projects={projects} />,
  experience: ({ site, section }) => <Experience heading={section.heading} items={site.experience} />,
  principles: ({ site, section }) => <Principles section={section} items={site.principles} />,
  credentials: ({ site, section }) => <Credentials heading={section.heading} credentials={site.credentials} languages={site.languages} />,
  cv: ({ site, section, projects }) => (
    <CvPreview
      section={section}
      profile={site.profile}
      experience={site.experience}
      skills={site.skills}
      credentials={site.credentials || []}
      projects={projects.filter((p) => (site.cv.projects || []).includes(p.slug)).map(({ title, tech }) => ({ title, tech }))}
    />
  ),
  writing: ({ site, section, posts }) => <BlogSection section={section} blog={site.blog} posts={posts.map(withMinutes)} />,
  contact: ({ site }) => <Contact contact={site.contact} profile={site.profile} socials={site.socials} />,
  custom: ({ section }) => <CustomSection section={section} />,
};

function Emphasis({ text }) {
  return splitEmphasis(text).map((p, i) => (p.em ? <span key={i} className="display-em">{p.text}</span> : <Fragment key={i}>{p.text}</Fragment>));
}

export default async function Home() {
  const [site, projects, posts] = await Promise.all([getSite(), getProjects(), getPosts()]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.profile.name,
    jobTitle: site.profile.role,
    url: site.seo.url,
    email: `mailto:${site.profile.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Dhaka', addressCountry: 'BD' },
    sameAs: site.socials.map((s) => s.url).filter(isExternal),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      {site.layout
        .filter((s) => s.visible !== false && Object.hasOwn(RENDER, s.type))
        .map((section) => <Fragment key={section.id}>{RENDER[section.type]({ site, section, projects, posts })}</Fragment>)}
    </>
  );
}
