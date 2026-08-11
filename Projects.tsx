'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { projects, projectFilters } from '@/data/profile';
import SectionHeading from './ui/SectionHeading';
import ProjectCard from './ui/ProjectCard';
import Reveal from './ui/Reveal';
import { cn } from '@/lib/utils';

export default function Projects() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>('ALL');

  const visible = filter === 'ALL' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28 sm:px-10 lg:px-16">
      <SectionHeading eyebrow="PROJECTS" heading="Things I've Built." />

      <Reveal className="mb-10 flex flex-wrap gap-2">
        {projectFilters.map((f) => (
          <button
            key={f}
            data-cursor-hover
            onClick={() => setFilter(f)}
            className={cn(
              'rounded-full border px-4 py-2 text-xs tracking-wide transition-colors',
              filter === f
                ? 'border-accent/60 bg-accent/10 text-accent'
                : 'border-hairline text-muted hover:text-ink'
            )}
          >
            {f}
          </button>
        ))}
      </Reveal>

      <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.06}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </motion.div>
    </section>
  );
}
