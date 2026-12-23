import type { Metadata } from 'next';
import { Text } from '@/components/ui/Text';
import { casework } from '@/data/approach';
import { certifications, education, jobs } from '@/data/experience';
import { projects } from '@/data/projects';
import { paper } from '@/data/research';
import { site } from '@/data/site';
import { skillGroups } from '@/data/skills';
import { visibleItems } from '@/lib/placeholders';
import { PrintButton } from './PrintButton';

export const metadata: Metadata = { title: 'Résumé', description: `Résumé of ${site.name}.`, alternates: { canonical: '/resume' } };

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-8 gap-y-3 border-t border-line py-6 sm:grid-cols-[9.5rem_1fr] print:grid-cols-[8.5rem_1fr] print:py-3">
      <h2 className="font-bold">{title}</h2>
      <div className="grid min-w-0 gap-5 print:gap-3">{children}</div>
    </section>
  );
}

export default function ResumePage() {
  const work = visibleItems(jobs, site.showPlaceholders);
  const achievements = visibleItems(education.achievements, site.showPlaceholders);
  const certificates = visibleItems(certifications, site.showPlaceholders);
  const contact = visibleItems([site.email, ...[site.github, site.linkedin].map((url) => url.replace(/^https:\/\/(www\.)?/, '')), site.location], site.showPlaceholders);

  return (
    <main id="main" className="tone-pale min-h-svh bg-(--dip-1) px-4 pt-28 pb-28 text-ink print:min-h-0 print:bg-white print:p-0 print:text-[9.5pt] print:text-black">
      <div className="mx-auto max-w-[54rem]">
        <PrintButton />
        <article className="mt-6 rounded-xl bg-panel p-[clamp(1.25rem,5vw,3.5rem)] print:mt-0 print:rounded-none print:bg-transparent print:p-0">
          <header className="pb-8 print:pb-4">
            <h1 className="display text-[clamp(2.25rem,6vw,3.5rem)] print:text-[24pt]" lang="vi">{site.name}</h1>
            <p className="mt-2 text-xl font-semibold print:text-[12pt]">{site.title}</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5 text-soft print:mt-2">
              {contact.map((item) => <li key={item} className="break-all"><Text>{item}</Text></li>)}
            </ul>
          </header>

          <Block title="Summary"><p className="leading-relaxed">{site.headline} Final-year student at UIT and first author of a paper accepted at KSE 2026. {site.availability && `${site.availability}.`}</p></Block>

          {work.length > 0 && (
            <Block title="Experience">
              {work.map((job, index) => (
                <div key={index}>
                  <h3 className="font-semibold"><Text>{`${job.title}, ${job.organization}`}</Text></h3>
                  <p className="mt-1 text-soft"><Text>{job.period}</Text></p>
                  <ul className="mt-2 list-disc pl-5">{job.contributions.map((item, i) => <li key={i}><Text>{item}</Text></li>)}</ul>
                </div>
              ))}
            </Block>
          )}

          <Block title="Education">
            <div>
              <h3 className="font-semibold">{education.school}</h3>
              <p>{education.parent}</p>
              <p className="mt-1 text-soft"><Text>{`${education.degree}, ${education.period}`}</Text></p>
              {achievements.map((item) => <p key={item} className="mt-1"><Text>{item}</Text></p>)}
            </div>
          </Block>

          <Block title="Research">
            <div>
              <h3 className="font-semibold">{paper.title}</h3>
              <p className="mt-1">{paper.role} {paper.benchmark}</p>
              <p className="mt-1 text-soft">{paper.status}</p>
            </div>
          </Block>

          <Block title="Analysis">
            {casework.map((item) => (
              <div key={item.name} className="break-inside-avoid">
                <h3 className="font-semibold">{item.name}, {item.year}</h3>
                <p className="mt-1 text-soft">{item.role}</p>
                <p className="mt-1">{item.summary} Graded {item.result}.</p>
              </div>
            ))}
          </Block>

          <Block title="Projects">
            {projects.map((project) => (
              <div key={project.slug} className="break-inside-avoid">
                <h3 className="font-semibold">{project.name}, {project.year}</h3>
                <p className="mt-1">{project.summary}</p>
                <p className="mt-1 text-soft">{project.stack.join(', ')}</p>
              </div>
            ))}
          </Block>

          <Block title="Skills">
            <dl className="grid break-inside-avoid gap-1.5">
              {skillGroups.map((group) => (
                <div key={group.name}>
                  <dt className="inline font-semibold">{group.name}: </dt>
                  <dd className="inline">{group.skills.map((skill) => skill.name).join(', ')}</dd>
                </div>
              ))}
            </dl>
          </Block>

          {certificates.length > 0 && (
            <Block title="Certifications">
              {certificates.map((item) => <p key={item.name}><Text>{[item.name, item.issuer, item.date].filter(Boolean).join(', ')}</Text></p>)}
            </Block>
          )}
        </article>
      </div>
    </main>
  );
}
