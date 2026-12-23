'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useState, useSyncExternalStore } from 'react';
import type { LanyardProps } from '@/components/reactbits/Lanyard';
import { site } from '@/data/site';

/** Card outline that holds the place while three.js loads. */
const Skeleton = () => (
  <div className="absolute top-[24%] left-1/2 lg:left-[73%] aspect-[1.6/2.25] h-[60%] -translate-x-1/2 animate-pulse rounded-3xl border border-line bg-field" />
);

const StillBadge = () => (
  <Image src="/images/badge-front.webp" alt="" width={1024} height={1440} className="absolute top-[20%] left-1/2 lg:left-[73%] h-[65%] w-auto -translate-x-1/2 rounded-3xl" />
);

const Lanyard = dynamic<LanyardProps>(
  () =>
    import('@/components/reactbits/Lanyard').catch((error) => {
      console.error('The 3D badge could not load, showing the picture instead', error);
      return { default: StillBadge };
    }),
  { ssr: false, loading: Skeleton },
);

const DESKTOP = '(min-width: 1024px)';
const watchDesktop = (notify: () => void) => {
  const query = window.matchMedia(DESKTOP);
  query.addEventListener('change', notify);
  return () => query.removeEventListener('change', notify);
};

const supportsWebGL = () => Boolean(document.createElement('canvas').getContext('webgl2'));

export function HeroLanyard() {
  const [mode, setMode] = useState<'waiting' | 'live' | 'still'>('waiting');

  // Motion that starts by itself has to stop within five seconds (WCAG 2.2.2), so only a visitor's own push swings freely.
  const [isHandled, setIsHandled] = useState(false);

  const isDesktop = useSyncExternalStore(watchDesktop, () => window.matchMedia(DESKTOP).matches, () => true);

  useEffect(() => {
    // Let the text paint first. three.js is the heaviest thing on the page.
    const timer = setTimeout(() => setMode(supportsWebGL() ? 'live' : 'still'), 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      role="img"
      aria-label={`Identity badge on a brass lanyard: a photo of ${site.shortName} outdoors in autumn, in a navy jacket, making a peace sign.`}
      onPointerDown={() => setIsHandled(true)}
      className="relative h-full w-full"
    >
      {mode === 'waiting' && <Skeleton />}
      {mode === 'live' && (
        <Lanyard
          frontImage="/images/badge-front.webp"
          backImage="/images/badge-back.webp"
          strapImage="/images/strap.webp"
          anchor={isDesktop ? 'right' : 'center'}
          size={0.62}
          strapLength={0.42}
          strapWidth={0.8}
          cornerRadius={0.32}
          metal="gold"
          damping={isHandled ? 0.42 : 1}
          breeze={0}
        />
      )}
      {mode === 'still' && <StillBadge />}
    </div>
  );
}
