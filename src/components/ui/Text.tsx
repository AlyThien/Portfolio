import { site } from '@/data/site';
import { splitPlaceholders } from '@/lib/placeholders';

/** Renders text and marks any [PLACEHOLDER] in it, or drops the marker when placeholders are turned off. */
export function Text({ children }: { children: string }) {
  return splitPlaceholders(children).map((part, index) => {
    if (index % 2 === 0) return part;
    if (!site.showPlaceholders) return null;
    return (
      <mark
        key={index}
        className="rounded-md border border-dashed border-brass/70 bg-transparent box-decoration-clone px-1.5 py-0.5 text-[0.86em] font-medium text-brass"
      >
        {part.slice(1, -1).toLowerCase()}
      </mark>
    );
  });
}
