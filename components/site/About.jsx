import { FadeUp, RiseText } from './motion';
import Portrait from './Portrait';
import LitText from './LitText';
import { splitEmphasis } from '@/lib/markdown';

export default function About({ about, profile }) {
  const paragraphs = (about.body || "").split(/\n\s*\n/).filter(Boolean);
  return (
    <section id="about" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
      <h2 className="display max-w-5xl text-[clamp(2.2rem,5.4vw,5rem)] leading-[1]">
        <RiseText parts={splitEmphasis(about.heading)} />
      </h2>

      <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-24"><Portrait src={profile.photo} name={profile.name} /></div>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <div className="space-y-6 text-lg leading-relaxed md:text-xl">
            {paragraphs.map((p, i) => <LitText key={i} text={p} />)}
          </div>
          <dl className="mt-12 border-t border-line">
            {(about.facts || []).map((f, i) => (
              <FadeUp key={f.label} delay={i * 0.05} y={10} className="grid grid-cols-3 gap-4 border-b border-line py-4">
                <dt className="text-muted">{f.label}</dt>
                <dd className="col-span-2 text-fg">{f.value}</dd>
              </FadeUp>
            ))}
          </dl>
        </div>
      </div>

    </section>
  );
}
