import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/resume';

export const Education: React.FC = () => {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            05 / Education
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Academic Background
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 shadow-[var(--card-shadow)] transition-colors hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--accent-primary)]">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {edu.period}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-[var(--text-primary)]">
                  {edu.degree}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                  {edu.institution}
                </p>
              </div>

              {edu.score && (
                <div className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                  <Award className="h-3.5 w-3.5" />
                  {edu.score}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
