import Link from 'next/link';
import { ViewTransition } from 'react';
import GlassSurface from '@/components/reactbits/GlassSurface';
import type { Project } from '@/data/projects';
import { ProjectLinks } from './ProjectLinks';
import { ProjectVisual } from './ProjectVisual';

/** Stacks in a narrow slot and turns sideways in a wide one, so filtering never leaves a stretched card. */
export function ProjectCard({ project, isReversed }: { project: Project; isReversed: boolean }) {
  const href = `/projects/${project.slug}`;
  return (
    <article className="@container">
      <div className={`flex flex-col gap-6 @3xl:items-center @3xl:gap-12 ${isReversed ? '@3xl:flex-row-reverse' : '@3xl:flex-row'}`}>
        <Link href={href} tabIndex={-1} aria-hidden="true" className="group relative block w-full @3xl:w-[60%] @3xl:shrink-0">
          <ViewTransition name={`visual-${project.slug}`} share="morph" default="none">
            <div className="transition-transform duration-700 ease-(--ease-out-expo) group-hover:scale-[1.012]">
              <ProjectVisual visual={project.visual} sizes="(min-width: 1024px) 55vw, 92vw" />
            </div>
          </ViewTransition>
          {project.visual.kind === 'image' && (
            <GlassSurface width="fit-content" height={48} borderRadius={16} frost={4} tintOpacity={0.35} dispersion={0.5} refraction={1.2} intro={false} className="!absolute bottom-4 left-4">
              <span className="px-5 text-[0.95rem] font-semibold">Read the case study</span>
            </GlassSurface>
          )}
        </Link>
        <div className="min-w-0">
          <h3 className="display text-[clamp(1.75rem,1.2rem+1.6vw,2.9rem)]">
            <Link href={href} className="hover:underline hover:decoration-2 hover:underline-offset-[0.18em]">{project.name}</Link>
          </h3>
          <p className="mt-3 max-w-[46ch] text-lg leading-relaxed text-soft">{project.summary}</p>
          <p className="mt-4 max-w-[46ch] font-medium">{project.stack.join(', ')}</p>
          <div className="mt-3">
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
    </article>
  );
}
