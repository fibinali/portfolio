import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/resume';

const SKILL_DESCRIPTIONS: Record<string, string> = {
  Dart: 'Primary language for Flutter mobile apps with sound null safety and async streams.',
  Python: 'Scripting, automation, and security testing utilities.',
  Go: 'Backend REST API language integrated in production learning platforms.',
  C: 'Foundational systems programming and algorithmic problem solving.',
  JavaScript: 'Web scripting and interactive frontend development.',
  HTML: 'Semantic web markup and accessible document structure.',
  CSS: 'Responsive layouts, custom properties, and modern styling.',
  Flutter: 'Cross-platform UI toolkit for building natively compiled mobile apps.',
  'Android Studio': 'Primary IDE for Android & Flutter debugging, emulators, and profiling.',
  'Google Play Console': 'Release builds, internal/closed testing tracks, and store deployment.',
  'Clean Architecture': 'Layered separation of domain, data, and presentation for testable apps.',
  'Feature-based Structure': 'Modular codebase organization grouped by product features.',
  BLoC: 'Predictable state management separating business logic from UI.',
  GetX: 'Lightweight state management and routing where required.',
  Provider: 'Dependency injection and reactive state management for Flutter.',
  'REST API': 'HTTP/JSON service integration with Dio, error handling, and offline fallbacks.',
  GraphQL: 'Typed queries and mutations for real-time incident management workflows.',
  Stripe: 'Payment-sheet checkout and digital invoice workflows.',
  'Firebase Cloud Messaging': 'Push notifications and deep-link routing.',
  'Deep Linking': 'Direct in-app navigation from external URLs and notifications.',
  WebRTC: 'Real-time peer-to-peer audio connections for live AI voice sessions.',
  WebSockets: 'Bi-directional signaling and streaming transcriptions.',
  Firebase: 'Authentication, push notifications, and real-time cloud services.',
  'Cloud Firestore': 'Real-time NoSQL cloud database with user-level security rules.',
  SQLite: 'Lightweight local relational storage for offline-first mobile data.',
  PostgreSQL: 'Relational database modeling and SQL querying.',
  Git: 'Distributed version control, branching, and collaborative workflows.',
  GitHub: 'Code hosting, pull requests, and portfolio/project repositories.',
  Docker: 'Containerized development and reproducible service environments.',
  'Burp Suite': 'Web & API request/response interception and vulnerability testing.',
  Nmap: 'Network discovery, port scanning, and service enumeration.',
  'Kali Linux': 'Security testing environment for web, API, and network assessments.',
  Metasploit: 'Penetration testing framework for security verification.',
  'OWASP Top 10': 'Testing for IDOR, SQLi, XSS, and authentication/authorization flaws.',
  'PortSwigger Web Security Academy': 'Hands-on web security labs and exploit analysis.',
  TryHackMe: 'Practical cybersecurity and penetration testing challenges.',
  'Hack The Box': 'Offensive security labs and real-world vulnerability practice.',
  'HTTP/HTTPS': 'Protocol-level analysis of headers, cookies, sessions, and status codes.',
  'TCP/IP': 'Core networking fundamentals for client-server communication.',
  DNS: 'Domain resolution and network service diagnostics.',
  'AI/LLM Fundamentals': 'Understanding LLM behavior, voice AI, and prompt injection concepts.',
};

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>(SKILL_CATEGORIES[0].id);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const current = SKILL_CATEGORIES.find((c) => c.id === activeCategory) ?? SKILL_CATEGORIES[0];

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            03 / Technical Skills
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Tools, Frameworks &amp; Capabilities
          </h2>
        </motion.div>

        {/* Category Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {SKILL_CATEGORIES.map((cat) => {
            const isActive = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative z-0 overflow-hidden rounded-xl border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? 'border-[var(--accent-primary)] text-[var(--accent-foreground)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-tab-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 z-0 rounded-xl bg-[var(--accent-primary)]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Skills Grid */}
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 shadow-[var(--card-shadow)] sm:p-8"
        >
          <div className="mb-6 flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
            <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
              {current.label}
            </h3>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              Hover a skill for details • {current.items.length} skills
            </span>
          </div>

          <div className="flex flex-wrap gap-3">
            {current.items.map((skill, idx) => {
              const desc =
                SKILL_DESCRIPTIONS[skill] ??
                `Applied in production and personal engineering workflows.`;
              const isHovered = hoveredSkill === skill;

              return (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2, delay: idx * 0.03 }}
                  whileHover={{ y: -3, scale: 1.03 }}
                  onMouseEnter={() => setHoveredSkill(skill)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  onFocus={() => setHoveredSkill(skill)}
                  onBlur={() => setHoveredSkill(null)}
                  tabIndex={0}
                  className="relative flex cursor-default items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                  <span>{skill}</span>

                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                        role="tooltip"
                        className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2.5 w-60 -translate-x-1/2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] p-3 text-xs leading-relaxed text-[var(--text-secondary)] shadow-[var(--card-shadow)]"
                      >
                        <p className="font-semibold text-[var(--text-primary)]">{skill}</p>
                        <p className="mt-1">{desc}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
