import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Layers, Maximize2, ShieldAlert, Smartphone, X } from 'lucide-react';
import { PROJECTS, SECURITY_PROJECTS, type Project } from '../data/resume';

const ProjectMockup: React.FC<{ project: Project }> = ({ project }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const shots = project.screenshots;

  useEffect(() => {
    if (!shots || shots.length <= 1 || paused || lightboxOpen) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % shots.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [shots, paused, lightboxOpen]);

  if (shots && shots.length > 0) {
    const prev = () => setIndex((i) => (i - 1 + shots.length) % shots.length);
    const next = () => setIndex((i) => (i + 1) % shots.length);

    return (
      <>
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative flex h-[380px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 sm:h-[420px]"
          style={{
            backgroundImage: `radial-gradient(circle at 80% 20%, ${project.accentColor}28, transparent 55%)`,
          }}
        >
          <button
            type="button"
            onClick={prev}
            aria-label={`Previous ${project.name} screenshot`}
            className="absolute left-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)]/90 text-[var(--text-primary)] backdrop-blur-sm transition-transform hover:scale-105"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {/* 3-Screen Fanned / Overlapping Stack */}
          <div className="relative flex h-[340px] w-full items-center justify-center sm:h-[360px]">
            {shots.length > 1 && (
              <img
                src={shots[(index + 1) % shots.length]}
                alt={`${project.name} preview left`}
                loading="lazy"
                onClick={prev}
                className="h-56 w-28 shrink-0 -translate-x-10 -rotate-6 cursor-pointer rounded-[20px] border-2 border-[var(--border-strong)] object-cover object-top opacity-75 shadow-xl transition-all duration-300 hover:opacity-95 sm:h-72 sm:w-36 sm:-translate-x-16 sm:rounded-[22px]"
              />
            )}

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Expand ${project.name} screenshot`}
              className="group/phone relative z-10 h-[320px] w-44 shrink-0 overflow-hidden rounded-[24px] border-[3px] border-[var(--accent-primary)] bg-[var(--bg-primary)] shadow-2xl transition-transform duration-300 hover:scale-[1.03] sm:h-[350px] sm:w-48 sm:rounded-[26px]"
            >
              <img
                src={shots[index]}
                alt={`${project.name} screen ${index + 1}`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-opacity duration-300"
              />
              <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover/phone:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </button>

            {shots.length > 2 && (
              <img
                src={shots[(index + 2) % shots.length]}
                alt={`${project.name} preview right`}
                loading="lazy"
                onClick={next}
                className="h-56 w-28 shrink-0 translate-x-10 rotate-6 cursor-pointer rounded-[20px] border-2 border-[var(--border-strong)] object-cover object-top opacity-75 shadow-xl transition-all duration-300 hover:opacity-95 sm:h-72 sm:w-36 sm:translate-x-16 sm:rounded-[22px]"
              />
            )}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label={`Next ${project.name} screenshot`}
            className="absolute right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)]/90 text-[var(--text-primary)] backdrop-blur-sm transition-transform hover:scale-105"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* Slide Counter */}
          <div className="absolute bottom-3 right-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)]/90 px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)] backdrop-blur-sm">
            {index + 1} / {shots.length}
          </div>
        </div>

        {/* Fullscreen Lightbox */}
        {lightboxOpen && (
          <div
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close preview"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={shots[index]}
              alt={`${project.name} screen ${index + 1}`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-auto rounded-2xl border border-white/20 shadow-2xl"
            />
          </div>
        )}
      </>
    );
  }

  return (
    <div
      className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4"
      style={{
        backgroundImage: `radial-gradient(circle at 80% 20%, ${project.accentColor}28, transparent 55%)`,
      }}
    >
      {/* Stylized Mobile Frame */}
      <div className="relative flex h-36 w-52 flex-col justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-3 shadow-lg">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            {project.mockupType}
          </span>
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: project.accentColor }}
          />
        </div>

        <div className="space-y-1.5">
          <div className="h-2 w-3/4 rounded-full bg-[var(--border-strong)]" />
          <div className="h-2 w-1/2 rounded-full bg-[var(--border-subtle)]" />
        </div>

        <div className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5">
          <span className="flex items-center gap-1.5 text-[10px] font-medium text-[var(--text-primary)]">
            <Smartphone className="h-3 w-3" style={{ color: project.accentColor }} />
            Flutter UI
          </span>
          <span className="font-mono text-[10px] text-[var(--text-muted)]">BLoC</span>
        </div>
      </div>
    </div>
  );
};

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              04 / Featured Projects
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Selected Mobile Applications
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-secondary)]">
            Production and personal Flutter applications built with Clean Architecture, BLoC, and modern API integrations.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => {
            const isFeatured = idx === 0 || idx === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (idx % 2) * 0.08 }}
                className={`group flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 shadow-[var(--card-shadow)] transition-all duration-300 hover:border-[var(--border-strong)] ${
                  isFeatured ? 'md:p-7' : ''
                }`}
              >
                <div>
                  <ProjectMockup project={project} />

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]">
                      <Layers className="h-3 w-3 text-[var(--accent-primary)]" />
                      {project.category} • {project.affiliation}
                    </span>

                    {project.caseStudyUrl && (
                      <a
                        href={project.caseStudyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] transition-transform group-hover:translate-x-0.5"
                      >
                        Case Study
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-[var(--text-primary)]">
                    {project.name}
                  </h3>
                  <p className="text-sm font-medium text-[var(--accent-secondary)]">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>

                  <div className="mt-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      My Contribution
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)]">
                      {project.contribution}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Cybersecurity & Security Testing Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-20 mb-8"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-secondary)]">
            Security Assessments
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Cybersecurity &amp; Security Testing
          </h3>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {SECURITY_PROJECTS.map((sec, idx) => (
            <motion.article
              key={sec.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 shadow-[var(--card-shadow)] transition-colors hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--accent-secondary)]">
                    <ShieldAlert className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {sec.affiliation}
                  </span>
                </div>

                <h4 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">
                  {sec.name}
                </h4>
                <p className="text-xs font-medium text-[var(--accent-secondary)]">
                  {sec.subtitle}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {sec.highlights.map((item, i) => (
                    <li
                      key={i}
                      className="text-xs leading-relaxed text-[var(--text-secondary)]"
                    >
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                {sec.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
