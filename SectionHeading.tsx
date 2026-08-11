import { cn } from '@/lib/utils';
import Reveal from './Reveal';

export default function SectionHeading({
  eyebrow,
  heading,
  className,
}: {
  eyebrow?: string;
  heading: string;
  className?: string;
}) {
  return (
    <Reveal className={cn('mb-14', className)}>
      {eyebrow && (
        <p className="mb-3 text-xs font-medium tracking-[0.3em] text-accent">{eyebrow}</p>
      )}
      <h2 className="text-balance font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        {heading}
      </h2>
    </Reveal>
  );
}
