import React from 'react';
import { PROFILE } from '../data/resume';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-[var(--text-muted)] sm:flex-row sm:px-6">
        <p>
          © {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript, Tailwind CSS &amp; Framer Motion.
        </p>
        <p className="font-mono">{PROFILE.location}</p>
      </div>
    </footer>
  );
};
