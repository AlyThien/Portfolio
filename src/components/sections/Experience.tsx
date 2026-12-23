import { Text } from '@/components/ui/Text';
import { education, jobs } from '@/data/experience';
import { site } from '@/data/site';
import { visibleItems } from '@/lib/placeholders';

function Entry({ period, title, place, children }: { period: string; title: string; place: string; children: React.ReactNode }) {
  return (
    <li className="grid gap-x-12 gap-y-4 border-t border-line py-10 lg:grid-cols-[1fr_3fr]">
      <p className="text-lg text-soft"><Text>{period}</Text></p>
      <div className="grid gap-x-12 gap-y-5 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h4 className="subheading"><Text>{title}</Text></h4>
          <p className="mt-2 text-lg font-medium"><Text>{place}</Text></p>
        </div>
        <div className="grid gap-4 leading-relaxed text-soft">{children}</div>
      </div>
    </li>
  );
}

export function Experience() {
  const shownJobs = visibleItems(jobs, site.showPlaceholders);
  const achievements = visibleItems(education.achievements, site.showPlaceholders);

  return (
    <section id="experience" className="section dip-5 tone-deep text-ink" aria-labelledby="experience-title">
      <div className="wrap">
        <h2 id="experience-title" className="display heading">{shownJobs.length > 0 ? 'Experience and education' : 'Education'}</h2>

        {shownJobs.length > 0 && (
          <>
            <h3 className="mt-16 mb-5 text-lg font-semibold">Work and leadership</h3>
            <ol>
              {shownJobs.map((job, index) => (
                <Entry key={index} period={job.period} title={job.title} place={job.organization}>
                  <p><Text>{job.summary}</Text></p>
                  <ul className="grid list-disc gap-1.5 pl-5">
                    {job.contributions.map((item, i) => <li key={i}><Text>{item}</Text></li>)}
                  </ul>
                  {job.stack.length > 0 && <p className="font-medium text-ink"><Text>{job.stack.join(', ')}</Text></p>}
                </Entry>
              ))}
            </ol>
          </>
        )}

        <h3 className={shownJobs.length > 0 ? 'mt-16 mb-5 text-lg font-semibold' : 'sr-only'}>Education</h3>
        <ol className={shownJobs.length > 0 ? undefined : 'mt-14'}>
          <Entry period={education.period} title={education.school} place={education.parent}>
            <p className="text-ink"><Text>{education.degree}</Text></p>
            {achievements.map((item) => <p key={item}><Text>{item}</Text></p>)}
            <div>
              <p>Coursework with public repositories:</p>
              <ul className="mt-1 flex flex-wrap gap-x-5">
                {education.coursework.map((course) => (
                  <li key={course.name}>
                    <a href={course.href} className="link inline-flex min-h-10 items-center font-medium text-ink">{course.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          </Entry>
        </ol>
      </div>
    </section>
  );
}
