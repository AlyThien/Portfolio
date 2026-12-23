import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ViewTransition } from 'react';
import { DataTable } from '@/components/projects/DataTable';
import { ProjectLinks } from '@/components/projects/ProjectLinks';
import { ProjectVisual } from '@/components/projects/ProjectVisual';
import { Footer } from '@/components/sections/Footer';
import { ResultsTable } from '@/components/sections/ResultsTable';
import { Text } from '@/components/ui/Text';
import { getProject, projects } from '@/data/projects';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const { name: title, summary: description } = project;
  return { title, description, alternates: { canonical: `/projects/${project.slug}` }, openGraph: { title, description }, twitter: { title, description } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <>
      <main id="main">
        <div className="tone-pale bg-(--dip-1) pt-32 pb-20 text-ink lg:pt-36">
          <div className="wrap">
            <Link href="/#projects" className="link inline-flex min-h-11 items-center gap-2 font-semibold">
              <ArrowLeft size={18} aria-hidden="true" />
              All projects
            </Link>
            <div className="mt-6 grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.5fr_1fr]">
              <h1 className="display text-[clamp(2.6rem,1.2rem+6vw,6.5rem)] break-words">{project.name}</h1>
              <p className="max-w-[44ch] text-xl leading-relaxed text-soft">{project.summary}</p>
            </div>
            <div className="mt-12">
              <ViewTransition name={`visual-${project.slug}`} share="morph" default="none">
                <div><ProjectVisual visual={project.visual} sizes="(min-width: 1440px) 1280px, 92vw" priority isWide /></div>
              </ViewTransition>
            </div>
          </div>
        </div>

        <div className="dip-2 tone-pale pb-24 text-ink">
          <div className="wrap grid gap-x-16 gap-y-14 lg:grid-cols-[1fr_2.4fr]">
            <dl className="grid content-start gap-7 lg:sticky lg:top-28 lg:self-start">
              <div><dt className="font-semibold">My role</dt><dd className="mt-1 text-soft"><Text>{project.role}</Text></dd></div>
              <div><dt className="font-semibold">Year</dt><dd className="mt-1 text-soft">{project.year}</dd></div>
              <div><dt className="font-semibold">Field</dt><dd className="mt-1 text-soft">{project.categories.join(', ')}</dd></div>
              <div><dt className="font-semibold">Tools and methods</dt><dd className="mt-1 text-soft">{project.stack.join(', ')}</dd></div>
              <div><dt className="sr-only">Links</dt><dd><ProjectLinks project={project} /></dd></div>
            </dl>
            <div className="grid max-w-[46rem] min-w-0 grid-cols-[minmax(0,1fr)] gap-14 text-lg leading-relaxed">
              <section><h2 className="subheading">The problem</h2><p className="mt-4 text-soft">{project.problem}</p></section>
              <section><h2 className="subheading">Approach</h2><p className="mt-4 text-soft">{project.approach}</p></section>
              <section>
                <h2 className="subheading">Scope</h2>
                <ul className="mt-4 grid list-disc gap-2 pl-5 text-soft">{project.features.map((item) => <li key={item}>{item}</li>)}</ul>
              </section>
              {project.stories && (
                <section>
                  <h2 className="subheading">User stories</h2>
                  <ul className="mt-4 grid gap-4 text-soft">{project.stories.map((story) => <li key={story}>{story}</li>)}</ul>
                </section>
              )}
              {project.table && <DataTable {...project.table} />}
              <section><h2 className="subheading">What is unfinished or weak</h2><p className="mt-4 text-soft">{project.limits}</p></section>
            </div>
          </div>

          {project.gallery && (
            <div className="wrap mt-20 grid gap-6 md:grid-cols-2">
              {project.gallery.map((shot) => (
                <Image key={shot.src} src={shot.src} alt={shot.alt} width={1440} height={900} sizes="(min-width: 768px) 46vw, 92vw" className="h-auto w-full rounded-2xl" />
              ))}
            </div>
          )}
        </div>

        {project.slug === 'vimovieabsa' && (
          <section className="tone-deep bg-(--dip-4) py-20 text-ink" aria-labelledby="results-title">
            <div className="wrap">
              <h2 id="results-title" className="subheading mb-2">Baseline results</h2>
              <ResultsTable />
            </div>
          </section>
        )}

        <Link href={`/projects/${next.slug}`} className="tone-deep group block bg-(--dip-6) py-20 text-ink focus-visible:-outline-offset-8">
          <span className="wrap block">
            <span className="block text-lg text-soft">Next project</span>
            <span className="display heading mt-2 block transition-transform duration-500 ease-(--ease-out-expo) group-hover:translate-x-3">{next.name}</span>
          </span>
        </Link>
      </main>
      <Footer />
    </>
  );
}
