import React from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/resume';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            01 / About Me
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Engineering mobile experiences with precision &amp; security.
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-5 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8 lg:col-span-7"
          >
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx} className="text-base leading-relaxed text-[var(--text-secondary)]">
                {paragraph}
              </p>
            ))}
          </motion.div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {PROFILE.metrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.1 + idx * 0.06 }}
                className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 transition-colors hover:border-[var(--border-strong)]"
              >
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  {metric.label}
                </span>
                <div className="mt-4">
                  <div className="font-display text-3xl font-bold text-[var(--accent-primary)] sm:text-4xl">
                    {metric.value}
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">{metric.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
