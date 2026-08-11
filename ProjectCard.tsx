'use client';

import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import type { Project } from '@/data/profile';

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      data-cursor-hover
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-hairline bg-gradient-to-b from-graphite/80 to-surface/40 p-7 backdrop-blur-sm hover:border-accent/40 hover:shadow-glow"
    >
      {project.isPlaceholder && (
        <span className="absolute right-5 top-5 rounded-full border border-hairline px-3 py-1 text-[10px] tracking-widest text-muted">
          PLACEHOLDER
        </span>
      )}

      <span className="mb-4 inline-block w-fit rounded-full bg-accent/10 px-3 py-1 text-[10px] tracking-widest text-accent">
        {project.category}
      </span>

      <h3 className="font-display text-xl font-semibold text-ink">{project.name}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-hairline px-2.5 py-1 text-[11px] text-muted"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-3">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-hairline px-4 py-2 text-xs text-ink transition-colors hover:border-accent/50 hover:text-accent"
          >
            <Github size={13} /> GitHub
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-xs text-accent transition-colors hover:bg-accent/20"
          >
            <ExternalLink size={13} /> Live Demo
          </a>
        )}
      </div>

      <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-accent/0 blur-3xl transition-colors duration-300 group-hover:bg-accent/15" />
    </motion.div>
  );
}
