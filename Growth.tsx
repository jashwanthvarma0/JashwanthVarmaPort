import { growth } from '@/data/profile';
import Reveal from './ui/Reveal';

export default function Growth() {
  return (
    <section
      id="growth"
      className="relative mx-auto max-w-6xl px-6 py-28 sm:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <Reveal className="mx-auto mb-16 max-w-2xl text-center">
        <p className="mb-3 text-xs font-medium tracking-[0.3em] text-accent">GROWTH LAB</p>
        <h2 className="text-balance font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          {growth.heading}
        </h2>
        <p className="mt-5 text-base leading-relaxed text-muted">{growth.description}</p>
      </Reveal>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {growth.cards.map((card, i) => (
          <Reveal key={card.title} delay={i * 0.08}>
            <div
              data-cursor-hover
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-gradient-to-b from-crimsonDeep/10 to-transparent p-6 transition-all hover:border-accent/40"
            >
              <p className="font-display text-lg font-semibold text-ink">{card.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{card.description}</p>
              <div className="pointer-events-none absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-accent/0 blur-2xl transition-colors group-hover:bg-accent/15" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
