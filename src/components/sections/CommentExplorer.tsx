'use client';

import { useState } from 'react';
import { GlassTabs } from '@/components/ui/GlassTabs';
import { aspectLabels, aspects, comments, labelCounts, TOTAL_COMMENTS, type Aspect, type Polarity } from '@/data/research';

const options = aspects.map((value) => ({ value, label: aspectLabels[value] }));
const expressed = ['positive', 'neutral', 'negative'] as const;
const format = new Intl.NumberFormat('en');

const mark: Record<Polarity, string> = {
  positive: 'bg-positive',
  negative: 'bg-negative',
  neutral: 'bg-neutral-mark',
  none: 'border border-line',
};
const word: Record<Polarity, string> = { positive: 'Positive', negative: 'Negative', neutral: 'Neutral', none: 'Not mentioned' };

export function CommentExplorer() {
  const [aspect, setAspect] = useState<Aspect>('music');
  const counts = labelCounts[aspect];
  const mentioned = TOTAL_COMMENTS - counts.none;

  return (
    <div className="rounded-3xl bg-[#122a57] p-[clamp(1.25rem,3.5vw,3rem)] in-data-[theme=dark]:bg-[#0a1230]">
      <h3 className="subheading">Read the comments the way a model has to</h3>
      <p className="mt-2 max-w-[56ch] text-soft">Pick an aspect. The same eight comments change meaning depending on what you ask about.</p>
      <div className="mt-6">
        <GlassTabs label="Aspect" options={options} value={aspect} onChange={setAspect} />
      </div>

      <ul className="mt-8 grid gap-x-12 lg:grid-cols-2">
        {comments.map((comment) => {
          const polarity = comment.labels[aspect] ?? 'none';
          return (
            <li key={comment.text} className="flex gap-4 border-t border-line py-5">
              <span className={`mt-1.5 w-1.5 shrink-0 self-stretch rounded-full transition-colors duration-500 ${mark[polarity]}`} aria-hidden="true" />
              <div className={`transition-opacity duration-500 ${polarity === 'none' ? 'opacity-75' : ''}`}>
                <p lang="vi" className="text-lg leading-snug font-semibold">{comment.text}</p>
                <p className="mt-1.5 text-soft">{comment.gloss}</p>
                <p className="mt-2 text-sm font-semibold">{word[polarity]}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <figure className="mt-8 border-t border-line pt-8">
        <figcaption aria-live="polite">
          <strong className="font-semibold">{aspectLabels[aspect]}</strong> comes up in {format.format(mentioned)} of {format.format(TOTAL_COMMENTS)} comments.
        </figcaption>
        <div className="mt-4 flex h-5 gap-0.5" aria-hidden="true">
          {expressed.map((polarity) => (
            <span
              key={polarity}
              title={`${word[polarity]}: ${format.format(counts[polarity])}`}
              style={{ flexGrow: counts[polarity] }}
              className={`min-w-1 basis-0 rounded-[4px] transition-[flex-grow] duration-700 ease-(--ease-out-expo) ${mark[polarity]}`}
            />
          ))}
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-1">
          {expressed.map((polarity) => (
            <li key={polarity} className="flex items-center gap-2">
              <span className={`size-2.5 rounded-full ${mark[polarity]}`} aria-hidden="true" />
              {word[polarity]} {format.format(counts[polarity])}
            </li>
          ))}
        </ul>
      </figure>
    </div>
  );
}
