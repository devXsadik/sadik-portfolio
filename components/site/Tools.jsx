import { FadeUp, RiseText } from './motion';
import SkillCards from './SkillCards';
import StackMatrix from './StackMatrix';
import { splitEmphasis } from '@/lib/markdown';

export default function Tools({ section, skills = [], projects }) {
  return (
    <section id="tools" className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-24">
      <h2 className="display text-balance text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1]">
        <RiseText parts={splitEmphasis(section.heading)} />
      </h2>
      {section.text && <FadeUp className="mt-5 max-w-xl leading-relaxed text-soft md:text-lg">{section.text}</FadeUp>}
      <div className="mt-10">
        {projects.length > 0 && <StackMatrix projects={projects.map(({ slug, title, tech, cover, category, year }) => ({ slug, title, tech, cover, category, year }))} />}
        <SkillCards skills={skills} />
      </div>
    </section>
  );
}
