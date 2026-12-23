import { ExternalLink } from 'lucide-react';
import { BrandIcon } from '@/components/ui/BrandIcon';
import type { Project } from '@/data/projects';

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-1">
      <a href={project.repo} className="link inline-flex min-h-11 items-center gap-2 font-semibold">
        <BrandIcon name="github" size={18} />
        <span>{project.repoLabel ?? 'Code'}<span className="sr-only"> for {project.name} on GitHub</span></span>
      </a>
      {project.demo && (
        <a href={project.demo.href} className="link inline-flex min-h-11 items-center gap-2 font-semibold">
          <ExternalLink size={18} aria-hidden="true" />
          <span>{project.demo.label}<span className="sr-only"> for {project.name}</span></span>
        </a>
      )}
    </div>
  );
}
