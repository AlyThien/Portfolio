import { projects } from '@/data/projects';
import { skillGroups } from '@/data/skills';
import { SkillPicker } from './SkillPicker';

export function Skills() {
  const names = Object.fromEntries(projects.map((project) => [project.slug, project.name]));
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="wrap">
        <h2 id="skills-title" className="display heading max-w-[16ch]">Pick a skill, see where I used it</h2>
        <SkillPicker groups={skillGroups} projectNames={names} />
      </div>
    </section>
  );
}
