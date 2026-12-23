'use client';

import { Moon, Sun } from 'lucide-react';
import type { MouseEvent } from 'react';

export function ThemeToggle() {
  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    const apply = () => {
      root.dataset.theme = next;
      try {
        localStorage.setItem('theme', next);
      } catch {
        // Storage can be blocked. The theme still changes for this visit.
      }
    };

    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply();
      return;
    }
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    root.style.setProperty('--x', `${left + width / 2}px`);
    root.style.setProperty('--y', `${top + height / 2}px`);
    root.dataset.switching = '';
    document.startViewTransition(apply).finished.finally(() => delete root.dataset.switching);
  };

  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark theme" className="grid size-11 shrink-0 place-items-center rounded-xl">
      <Moon size={19} aria-hidden="true" className="in-data-[theme=dark]:hidden" />
      <Sun size={19} aria-hidden="true" className="hidden in-data-[theme=dark]:block" />
    </button>
  );
}
