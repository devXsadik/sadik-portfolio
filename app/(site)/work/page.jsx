import WorkList from '@/components/site/WorkList';
import Archive from '@/components/site/Archive';
import { RiseText, SectionHead } from '@/components/site/motion';
import { getProjects, getSite } from '@/lib/content';
import { splitEmphasis } from '@/lib/markdown';

export const metadata = {
  title: 'Work',
  description: 'Case studies and an archive of everything I have built: AI systems, full-stack apps, open source and early experiments.',
  alternates: { canonical: '/work' },
};

export default async function WorkPage() {
  const [projects, { work }] = await Promise.all([getProjects(), getSite()]);
  const featured = projects.filter((p) => p.featured);
  const archive = projects.map(({ body, ...p }) => ({ ...p, hasBody: Boolean(body?.trim()) }));

  return (
    <>
      <section className="mx-auto max-w-[1400px] px-5 pb-16 pt-36 md:px-10 md:pt-48">
        <p className="label">Index · {projects.length} projects</p>
        <h1 className="display mt-4 text-[clamp(2.6rem,6.5vw,6rem)] leading-[1]">
          <RiseText immediate parts={splitEmphasis(work.heading)} />
        </h1>
        <p className="mt-8 max-w-xl text-lg text-soft">
          {work.text}
        </p>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 pb-24 md:px-10">
        <SectionHead label="Case studies" />
        <WorkList projects={featured} />
      </section>

      <section className="mx-auto max-w-[1400px] px-5 pb-24 md:px-10 md:pb-32">
        <SectionHead label="Archive" className="mb-8" />
        <Archive projects={archive} />
      </section>
    </>
  );
}
