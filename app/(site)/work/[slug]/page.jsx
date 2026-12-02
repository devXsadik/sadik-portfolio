import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FadeUp, RiseText } from '@/components/site/motion';
import ProjectCover from '@/components/site/ProjectCover';
import { getProject, getProjects } from '@/lib/content';
import { renderMarkdown } from '@/lib/markdown';

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { title: p.title, description: p.summary, images: p.cover && !p.cover.endsWith('.svg') ? [p.cover] : undefined },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const all = await getProjects();
  const p = all.find((x) => x.slug === slug);
  if (!p) notFound();
  // "Next project" cycles through the ones that have a written case study.
  const stories = all.filter((x) => x.body?.trim());
  const at = stories.findIndex((x) => x.slug === slug);
  const next = stories[(at + 1) % stories.length];

  const meta = [
    ['Year', p.year],
    ['Role', p.role],
    ['Context', p.context],
    ['Type', p.category],
    ['Stack', (p.tech || []).join(', ')],
  ].filter(([, v]) => v);

  return (
    <article className="pb-24 pt-32 md:pt-44">
      <header className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Link href="/work" className="link-u font-mono text-xs text-muted hover:text-fg">← All work</Link>
        <h1 className="serif mt-8 text-[clamp(3rem,9vw,9rem)] leading-[0.92] tracking-[-0.03em]">
          <RiseText immediate parts={[{ text: p.title }]} />
        </h1>
        <FadeUp delay={0.3} className="mt-10 grid gap-10 border-t border-line pt-6 md:grid-cols-12">
          <p className="text-xl leading-relaxed text-soft md:col-span-6">{p.summary}</p>
          <dl className="grid grid-cols-2 gap-6 text-sm md:col-span-5 md:col-start-8">
            {meta.map(([k, v]) => (
              <div key={k}>
                <dt className="label">{k}</dt>
                <dd className="mt-1 text-fg">{v}</dd>
              </div>
            ))}
            <div className="col-span-2 flex flex-wrap gap-3 pt-2">
              {p.live && (
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center rounded-full bg-fg px-5 text-sm font-medium text-bg transition-colors hover:bg-accent hover:text-accent-ink">
                  Visit live ↗
                </a>
              )}
              {p.github && (
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center rounded-full border border-line px-5 text-sm font-medium transition-colors hover:border-fg">
                  Source ↗
                </a>
              )}
            </div>
          </dl>
        </FadeUp>
      </header>

      <FadeUp delay={0.4} className="mx-auto mt-16 max-w-[1400px] px-5 md:px-10">
        <ProjectCover project={p} priority sizes="(min-width: 1400px) 1320px, 100vw" className="aspect-[16/9] rounded-[4px]" />
      </FadeUp>

      {p.body?.trim() && (
        <div className="mx-auto mt-16 max-w-[1400px] px-5 md:px-10">
          <div className="prose-site mx-auto max-w-2xl" dangerouslySetInnerHTML={{ __html: renderMarkdown(p.body) }} />
        </div>
      )}

      {next && next.slug !== p.slug && (
        <Link href={`/work/${next.slug}`} className="group mx-auto mt-32 block max-w-[1400px] border-t border-line px-5 pt-10 md:px-10">
          <p className="label">Next project</p>
          <p className="serif mt-4 text-[clamp(2.5rem,7vw,7rem)] leading-none transition-transform duration-700 ease-out-expo group-hover:translate-x-4">
            {next.title} <span className="serif-em text-accent">→</span>
          </p>
        </Link>
      )}
    </article>
  );
}
