import { freelance } from '@/data/profile';
import Reveal from './ui/Reveal';

export default function Freelance() {
  return (
    <section id="freelance" className="mx-auto max-w-6xl px-6 py-28 sm:px-10 lg:px-16">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-hairline bg-gradient-to-br from-crimsonDeep/20 via-surface to-surface p-10 sm:p-16">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-[100px]" />

        <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-balance font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              {freelance.heading}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              {freelance.description}
            </p>
            <a
              href={freelance.cta.href}
              data-cursor-hover
              className="mt-8 inline-block rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-ink shadow-glow transition-transform hover:scale-105"
            >
              {freelance.cta.label}
            </a>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {freelance.services.map((service) => (
                <div
                  key={service}
                  className="rounded-xl border border-hairline bg-surface/60 px-4 py-3 text-sm text-ink/90"
                >
                  {service}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
