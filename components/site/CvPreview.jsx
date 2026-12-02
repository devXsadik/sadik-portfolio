import Link from 'next/link';
import { FadeUp, Rule, RiseText } from './motion';
import { splitEmphasis } from '@/lib/markdown';
import { isExternal, safeUrl } from '@/lib/site-defaults';

function Block({ title, children }) {
  return (
    <div>
      <Rule />
      <FadeUp y={12} className="grid gap-x-8 gap-y-4 py-7 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
        <h3 className="font-semibold">{title}</h3>
        {children}
      </FadeUp>
    </div>
  );
}

// Title and place on the left, dates lined up on the right.
function Entries({ items }) {
  return (
    <ul className="space-y-5">
      {items.map((x, i) => (
        <li key={i} className="flex flex-wrap items-baseline justify-between gap-x-6">
          <span className="min-w-0">
            <span className="block font-medium">{x.title}</span>
            <span className="block text-muted">{x.org}</span>
          </span>
          <span className="shrink-0 text-sm tabular-nums text-muted">{x.period}</span>
        </li>
      ))}
    </ul>
  );
}

// The CV at a glance, as real text. The full document is the PDF.
export default function CvPreview({ section, profile, experience = [], education = [], skills = [], credentials = [], languages = [], projects = [], fileInfo }) {
  if (!profile.resumeUrl) return null;
  const url = safeUrl(profile.resumeUrl);
  const jobs = experience.filter((x) => x.job);
  const schools = education.filter((x) => x.title);
  const training = credentials.filter((x) => x.title);
  const groups = skills.filter((g) => g.group && g.items?.length);

  return (
    <section id="cv" className="border-y border-line bg-raised">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className="display text-balance text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08]">
              <RiseText parts={splitEmphasis(section.heading).map((p) => ({ text: p.text }))} />
            </h2>
            {section.text && <p className="mt-5 max-w-sm leading-relaxed text-soft md:text-lg">{section.text}</p>}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={url} {...(isExternal(url) ? { target: '_blank', rel: 'noopener noreferrer' } : { download: true })} className="inline-flex h-12 items-center rounded-md bg-accent px-6 font-medium text-accent-ink transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.98]">
                Download CV
              </a>
              <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-medium underline decoration-muted/50 decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent">
                Open in browser
              </a>
            </div>
            {fileInfo && <p className="mt-3 text-sm text-muted">{fileInfo}</p>}
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          {jobs.length > 0 && <Block title="Experience"><Entries items={jobs} /></Block>}
          {schools.length > 0 && <Block title="Education"><Entries items={schools} /></Block>}
          {projects.length > 0 && (
            <Block title="Projects">
              <ul className="space-y-5">
                {projects.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/work/${p.slug}`} className="group block">
                      <span className="font-medium underline decoration-muted/50 decoration-1 underline-offset-4 transition-colors group-hover:text-accent group-hover:decoration-accent">{p.title}</span>
                      <span className="mt-1 block text-muted">{(p.tech || []).slice(0, 5).join(', ')}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Block>
          )}
          {groups.length > 0 && (
            <Block title="Skills">
              <dl className="space-y-3">
                {groups.map((g, i) => (
                  <div key={i} className="grid gap-x-4 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
                    <dt className="text-muted">{g.group}</dt>
                    <dd>{g.items.slice(0, 6).join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </Block>
          )}
          {training.length > 0 && <Block title="Training and leadership"><Entries items={training} /></Block>}
          {languages.length > 0 && <Block title="Languages"><p>{languages.join(', ')}</p></Block>}
        </div>
      </div>
    </section>
  );
}
