import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../data/resume';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            02 / Experience
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Professional Journey
          </h2>
        </motion.div>

        <div className="relative border-l border-[var(--border-strong)] pl-6 sm:pl-10">
          {EXPERIENCE.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 shadow-[var(--card-shadow)] sm:p-8"
            >
              {/* Timeline dot */}
              <span className="absolute -left-[31px] top-8 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[var(--accent-primary)] ring-4 ring-[var(--bg-primary)] sm:-left-[47px]" />

              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--accent-primary)]">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>{exp.company}</span>
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
                    {exp.role}
                  </h3>
                </div>

                <div className="flex flex-col items-start gap-1 text-xs text-[var(--text-secondary)] sm:items-end">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1 font-mono font-medium text-[var(--text-primary)]">
                    <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                    <MapPin className="h-3 w-3" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <ul className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {exp.highlights.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-4 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
