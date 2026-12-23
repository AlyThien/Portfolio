'use client';

import { ArrowUp } from 'lucide-react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useState } from 'react';
import GlassSurface from '@/components/reactbits/GlassSurface';

const SHOW_AFTER = 700;

/** Doubles as the scroll progress indicator: the ring fills as the page is read. */
export function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const [isShown, setIsShown] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setIsShown(y > SHOW_AFTER));

  if (!isShown) return null;

  return (
    <div className="no-print fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <GlassSurface width={56} height={56} borderRadius={28} frost={5} tintOpacity={0.4} dispersion={0.35}>
        <a href="#top" aria-label="Back to top" className="grid size-14 place-items-center rounded-full">
          <svg viewBox="0 0 56 56" className="absolute inset-0 -rotate-90" aria-hidden="true">
            <circle cx="28" cy="28" r="24" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2.5" />
            <motion.circle cx="28" cy="28" r="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ pathLength: scrollYProgress }} />
          </svg>
          <ArrowUp size={20} aria-hidden="true" />
        </a>
      </GlassSurface>
    </div>
  );
}
