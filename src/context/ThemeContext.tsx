import React, { createContext, useContext, useEffect, useState } from 'react';

export type ThemeId = 'dark-modern' | 'light-minimal' | 'cyberpunk' | 'creative-gradient';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  swatch: string;
}

export const THEMES: ThemeOption[] = [
  { id: 'dark-modern', name: 'Dark Modern', swatch: '#6366f1' },
  { id: 'light-minimal', name: 'Light Minimal', swatch: '#2563eb' },
  { id: 'cyberpunk', name: 'Cyberpunk', swatch: '#00f0ff' },
  { id: 'creative-gradient', name: 'Creative Gradient', swatch: '#10b981' },
];

interface ThemeContextValue {
  theme: ThemeId;
  setTheme: (theme: ThemeId, origin?: { x: number; y: number }) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const STORAGE_KEY = 'fibin-portfolio-theme';

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeId>(() => {
    if (typeof window === 'undefined') return 'dark-modern';
    const saved = window.localStorage.getItem(STORAGE_KEY) as ThemeId | null;
    if (saved && THEMES.some((t) => t.id === saved)) {
      return saved;
    }
    return 'dark-modern';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const setTheme = (next: ThemeId, origin?: { x: number; y: number }) => {
    if (next === theme) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!doc.startViewTransition || prefersReduced) {
      setThemeState(next);
      return;
    }

    const x = origin?.x ?? window.innerWidth * 0.92;
    const y = origin?.y ?? 28;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(() => {
      document.documentElement.setAttribute('data-theme', next);
      window.localStorage.setItem(STORAGE_KEY, next);
      setThemeState(next);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 620,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
};
