import { FadeUp, RiseText, SectionHead } from './motion';
import { splitEmphasis } from '@/lib/markdown';

export default function About({ about, skills }) {
  const paragraphs = about.body.split(/\n\s*\n/).filter(Boolean);

  return (
    <section id="about" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
      <SectionHead index="02" label="About" />

      <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 className="serif text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.02] tracking-[-0.02em] md:sticky md:top-28">
            <RiseText parts={splitEmphasis(about.heading)} />
          </h2>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <div className="space-y-5 text-lg leading-relaxed text-soft">
            {paragraphs.map((p, i) => (
              <FadeUp key={i} delay={i * 0.06}>
                <p>{p}</p>
              </FadeUp>
            ))}
          </div>

          <dl className="mt-12 border-t border-line">
            {about.facts.map((f, i) => (
              <FadeUp key={f.label} delay={i * 0.05} y={10} className="grid grid-cols-3 gap-4 border-b border-line py-4 text-sm">
                <dt className="label pt-0.5">{f.label}</dt>
                <dd className="col-span-2 text-fg">{f.value}</dd>
              </FadeUp>
            ))}
          </dl>

          <div className="mt-16">
            <p className="label">Tools I reach for</p>
            <div className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {skills.map((g, i) => (
                <FadeUp key={g.group} delay={i * 0.05}>
                  <p className="text-sm font-medium text-fg">{g.group}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{g.items.join(', ')}</p>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
