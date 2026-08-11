'use client';

import { motion } from 'framer-motion';
import { skillCategories } from '@/data/profile';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-28 sm:px-10 lg:px-16">
      <SectionHeading eyebrow="SKILLS" heading="Tools I Build With." />

      <div className="space-y-16">
        {skillCategories.map((category, ci) => (
          <div key={category.title}>
            <Reveal delay={ci * 0.05}>
              <h3 className="mb-6 font-display text-sm tracking-[0.2em] text-muted">
                {category.title.toUpperCase()}
              </h3>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {category.skills.map((skill, i) => (
                <Reveal key={skill.name} delay={i * 0.06}>
                  <motion.div
                    data-cursor-hover
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="group relative overflow-hidden rounded-2xl border border-hairline bg-surface/50 p-5 transition-colors hover:border-accent/50"
                  >
                    <p className="font-display text-base font-semibold text-ink">{skill.name}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{skill.description}</p>
                    <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 shadow-glow-sm transition-opacity duration-300 group-hover:opacity-100" />
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
