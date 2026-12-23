'use client';

import Link from 'next/link';
import { useState } from 'react';
import { PathIcon } from '@/components/ui/BrandIcon';
import type { Skill, SkillGroup } from '@/data/skills';

export function SkillPicker({ groups, projectNames }: { groups: SkillGroup[]; projectNames: Record<string, string> }) {
  const [selected, setSelected] = useState<Skill>(groups[0].skills[0]);

  return (
    <div className="mt-14 grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_2.2fr]">
      <div className="sticky top-20 z-10 self-start max-lg:-mx-3 max-lg:min-h-32 max-lg:rounded-2xl max-lg:bg-(--dip-7) max-lg:p-4 lg:top-32" aria-live="polite">
        <p className="display text-[clamp(1.5rem,0.9rem+2.6vw,3.25rem)] text-brass">{selected.name}</p>
        {selected.projects && (
          <ul className="mt-1 flex flex-wrap gap-x-5 lg:mt-4 lg:grid">
            {selected.projects.map((slug) => (
              <li key={slug}>
                <Link href={`/projects/${slug}`} className="link inline-flex min-h-11 items-center font-semibold lg:text-xl">{projectNames[slug]}</Link>
              </li>
            ))}
          </ul>
        )}
        {selected.note && <p className="mt-2 max-w-[34ch] lg:mt-4 lg:text-lg leading-relaxed text-soft">{selected.note}</p>}
      </div>

      <dl>
        {groups.map((group) => (
          <div key={group.name} className="grid gap-x-8 gap-y-3 border-t border-line py-5 md:grid-cols-[13rem_1fr]">
            <dt className="pt-2 font-semibold">{group.name}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill.name}>
                    <button
                      type="button"
                      aria-pressed={skill === selected}
                      onClick={() => setSelected(skill)}
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line max-lg:scroll-mt-44 px-3.5 font-medium transition-colors duration-200 hover:border-current aria-pressed:border-transparent aria-pressed:bg-accent aria-pressed:text-accent-ink"
                    >
                      {skill.icon && <PathIcon path={skill.icon} size={17} />}
                      {skill.name}
                    </button>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
