import WorkList from '@/components/site/WorkList';
import Archive from '@/components/site/Archive';
import { RiseText, SectionHead } from '@/components/site/motion';
import { getProjects } from '@/lib/content';

export const metadata = {
  title: 'Work',
  description: 'Case studies and an archive of everything I have built: AI systems, full-stack apps, open source and early experiments.',
  alternates: { canonical: '/work' },
};

export default async function WorkPage() {
  const projects = await getProjects();
  const featured = projects.filter((p) => p.featured);
  const archive = projects.map(({ body, ...p }) => ({ ...p, hasBody: Boolean(body?.trim()) }));

  return (
    <>
      <section className="mx-auto max-w-[1400px] px-5 pb-16 pt-36 md:px-10 md:pt-48">
        <p className="label">Index · {projects.length} projects</p>
        <h1 className="serif mt-4 text-[clamp(3rem,9vw,9rem)] leading-[0.92] tracking-[-0.03em]">
          <RiseText immediate parts={[{ text: 'Things I have ' }, { em: true, text: 'built.' }]} />
        </h1>
        <p className="mt-8 max-w-xl text-lg text-soft">
          A few case studies first, then everything else: hackathon builds, open source, client-style apps and the course projects I learned on.
        </p>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 pb-24 md:px-10">
        <SectionHead index="01" label="Case studies" />
        <WorkList projects={featured} />
      </section>

      <section className="mx-auto max-w-[1400px] px-5 pb-24 md:px-10 md:pb-32">
        <SectionHead index="02" label="Archive" className="mb-8" />
        <Archive projects={archive} />
      </section>
    </>
  );
}
