import { FileText } from 'lucide-react';
import { BrandIcon } from '@/components/ui/BrandIcon';
import { paper } from '@/data/research';
import { CommentExplorer } from './CommentExplorer';
import { ResultsTable } from './ResultsTable';

export function Research() {
  return (
    <section id="research" className="dip-4 tone-deep pb-[clamp(5rem,3rem+8vw,10rem)] text-ink" aria-labelledby="research-title">
      <div className="wrap">
        <h2 id="research-title" className="display heading max-w-[17ch]">What did Vietnamese viewers actually like about the film?</h2>

        <div className="mt-14 grid gap-x-16 gap-y-10 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <h3 className="subheading max-w-[36ch]">{paper.title}</h3>
            <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-soft">{paper.abstract}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1">
              <a href={paper.repo} className="link inline-flex min-h-11 items-center gap-2 font-semibold">
                <BrandIcon name="github" size={18} />
                Dataset and code
              </a>
              {paper.href && (
                <a href={paper.href} className="link inline-flex min-h-11 items-center gap-2 font-semibold">
                  <FileText size={18} aria-hidden="true" />
                  Read the paper
                </a>
              )}
            </div>
          </div>
          <dl className="grid content-start gap-6">
            <div>
              <dt className="font-semibold">Field</dt>
              <dd className="mt-1 text-soft">{paper.domain}</dd>
            </div>
            <div>
              <dt className="font-semibold">Publication status</dt>
              <dd className="mt-1 text-soft">{paper.status}</dd>
            </div>
            <div>
              <dt className="font-semibold">My part</dt>
              <dd className="mt-1 text-soft">{paper.role}</dd>
            </div>
            <div>
              <dt className="font-semibold">Questions it asks</dt>
              <dd className="mt-2">
                <ul className="grid gap-2.5 text-soft">
                  {paper.questions.map((question) => <li key={question}>{question}</li>)}
                </ul>
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-20">
          <CommentExplorer />
        </div>

        <div className="mt-24 grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.9fr]">
          <div>
            <h3 className="subheading">How the labels were made</h3>
            <ol className="mt-8 grid gap-7">
              {paper.method.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[2.25rem_1fr]">
                  <span className="text-xl font-bold text-brass" aria-hidden="true">{index + 1}</span>
                  <div>
                    <p className="text-lg font-semibold">{step.title}</p>
                    <p className="mt-1 leading-relaxed text-soft">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="min-w-0">
            <h3 className="subheading mb-2">PhoBERT leads, except on directing</h3>
            <ResultsTable />
            <p className="mt-6 max-w-[60ch] leading-relaxed text-soft">{paper.benchmark}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
