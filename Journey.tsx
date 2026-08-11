import { journey } from '@/data/profile';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

export default function Journey() {
  return (
    <section id="journey" className="mx-auto max-w-4xl px-6 py-28 sm:px-10 lg:px-16">
      <SectionHeading eyebrow="TIMELINE" heading="My Journey" />

      <div className="relative border-l border-hairline pl-8">
        {journey.map((milestone, i) => (
          <Reveal key={milestone.title} delay={i * 0.08} className="relative mb-12 last:mb-0">
            <span className="absolute -left-[38px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-base shadow-glow-sm" />
            <p className="text-xs tracking-widest text-accent">{milestone.subtitle}</p>
            <h3 className="mt-1 font-display text-xl font-semibold text-ink">{milestone.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{milestone.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
