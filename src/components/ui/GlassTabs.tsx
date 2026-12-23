'use client';

import { motion } from 'motion/react';
import { useId } from 'react';
import GlassSurface from '@/components/reactbits/GlassSurface';

type Props<T extends string> = {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
};

/** A row of choices on liquid glass, with the current one marked by a sliding highlight. */
export function GlassTabs<T extends string>({ label, options, value, onChange }: Props<T>) {
  const id = useId();
  return (
    <GlassSurface width="fit-content" height="auto" borderRadius={18} frost={6} tintOpacity={0.5} dispersion={0.3} elasticity={0.3} intro={false} className="max-w-full">
      <div role="group" aria-label={label} className="scroll-x flex w-full gap-1 rounded-[18px] p-1.5">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
            className="relative min-h-11 shrink-0 rounded-xl px-4 text-[0.95rem] font-semibold whitespace-nowrap focus-visible:-outline-offset-2"
          >
            {option.value === value && (
              <motion.span
                layoutId={id}
                transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                className="absolute inset-0 rounded-xl bg-current/15"
              />
            )}
            <span className="relative">{option.label}</span>
          </button>
        ))}
      </div>
    </GlassSurface>
  );
}
