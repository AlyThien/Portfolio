'use client';

import { FileText, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import GlassSurface from '@/components/reactbits/GlassSurface';
import { navigation, site } from '@/data/site';
import { ThemeToggle } from './ThemeToggle';
import { useActiveSection } from './useActiveSection';

const sectionIds = navigation.map((item) => item.id);
const resumeHref = site.resumeFile ?? '/resume';
const glass = { frost: 5, dispersion: 0.4, depth: 18, tintOpacity: 0.62, elasticity: 0.35, intro: false } as const;

export function SiteNav() {
  const pathname = usePathname();
  const active = useActiveSection(sectionIds, pathname);
  const [isOpen, setIsOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const isHome = pathname === '/';

  useEffect(() => {
    if (!isOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [isOpen]);

  // On the home page a plain anchor lets the smooth scroller handle it. Elsewhere it is a page change.
  const sectionLink = (id: string, label: React.ReactNode, className: string, ariaLabel?: string) => {
    const props = {
      className,
      'aria-label': ariaLabel,
      'aria-current': active === id ? ('true' as const) : undefined,
      onClick: () => setIsOpen(false),
    };
    return isHome ? <a href={`#${id}`} {...props}>{label}</a> : <Link href={`/#${id}`} {...props}>{label}</Link>;
  };

  return (
    <header className="no-print pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center gap-2 px-4">
      <GlassSurface {...glass} width="fit-content" height={56} borderRadius={20} className="pointer-events-auto max-w-full max-lg:!w-full">
        <nav aria-label="Main" className="flex w-full items-center gap-1 px-1.5 text-[0.95rem] font-semibold">
          {sectionLink(
            'home',
            <><span className="font-kanji text-[1.7rem] leading-none" lang="ja" aria-hidden="true">藍</span><span className="lg:sr-only">{site.handle}</span></>,
            'flex min-h-11 items-center gap-2 rounded-xl px-2.5',
            `${site.handle}, back to the start`,
          )}
          <ul className="hidden items-center lg:flex">
            {navigation.map(({ id, label }) => (
              <li key={id} className="relative">
                {active === id && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    className="absolute inset-0 rounded-xl bg-current/15"
                  />
                )}
                {sectionLink(id, label, 'relative flex min-h-11 items-center rounded-xl px-3 transition-colors hover:bg-current/10')}
              </li>
            ))}
          </ul>
          <span className="flex-1" />
          <ThemeToggle />
          <Link href={resumeHref} className="hidden min-h-11 items-center gap-2 rounded-xl bg-[#e2b868] px-4 text-[#14203f] transition-colors hover:bg-[#efcb84] sm:flex">
            <FileText size={17} aria-hidden="true" />
            Résumé
          </Link>
          <button
            ref={toggle}
            type="button"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsOpen(!isOpen)}
            className="grid size-11 shrink-0 place-items-center rounded-xl lg:hidden"
          >
            {isOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </nav>
      </GlassSurface>

      {isOpen && (
        <GlassSurface {...glass} frost={16} intro width="100%" height="auto" borderRadius={24} className="pointer-events-auto lg:!hidden">
          <ul id="mobile-menu" className="w-full p-3">
            {navigation.map(({ id, label }) => (
              <li key={id}>
                {sectionLink(id, label, 'display flex min-h-13 items-center rounded-xl px-3 text-2xl aria-[current]:bg-current/10')}
              </li>
            ))}
            <li className="p-2 pt-3">
              <Link href={resumeHref} onClick={() => setIsOpen(false)} className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#e2b868] font-semibold text-[#14203f]">
                <FileText size={18} aria-hidden="true" />
                Résumé
              </Link>
            </li>
          </ul>
        </GlassSurface>
      )}
    </header>
  );
}
