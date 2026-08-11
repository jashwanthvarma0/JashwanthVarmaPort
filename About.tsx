import { about } from '@/data/profile';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28 sm:px-10 lg:px-16">
      <SectionHeading eyebrow="ABOUT" heading={about.heading} />

      <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
        <Reveal>
          <div className="space-y-5">
            {about.paragraphs.map((p) => (
              <p key={p} className="text-base leading-relaxed text-muted sm:text-lg">
                {p}
              </p>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-4">
          {about.identityCards.map((card, i) => (
            <Reveal key={card.label} delay={i * 0.08}>
              <div
                data-cursor-hover
                className="group relative overflow-hidden rounded-2xl border border-hairline bg-surface/60 p-6 transition-all hover:border-accent/40 hover:shadow-glow-sm"
              >
                <span className="font-display text-sm text-accent">{card.index}</span>
                <p className="mt-3 font-display text-xl font-semibold text-ink">{card.label}</p>
                <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent/0 blur-2xl transition-colors group-hover:bg-accent/20" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
