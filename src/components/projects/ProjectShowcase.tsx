'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { GlassTabs } from '@/components/ui/GlassTabs';
import { categories, projects, type Category } from '@/data/projects';
import { Casework } from './Casework';
import { ProjectCard } from './ProjectCard';

type Filter = Category | 'All';
const options = (['All', ...categories] as const).map((value) => ({ value, label: value }));
const PARAM = 'work';

const isFilter = (value: string | null): value is Filter => options.some((option) => option.value === value);

export function ProjectShowcase() {
  const [filter, setFilter] = useState<Filter>('All');

  // The filter lives in the address so a filtered view can be shared.
  useEffect(() => {
    const saved = new URLSearchParams(window.location.search).get(PARAM);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the server cannot see the query on a static page
    if (isFilter(saved)) setFilter(saved);
  }, []);

  const choose = (next: Filter) => {
    setFilter(next);
    const url = new URL(window.location.href);
    if (next === 'All') url.searchParams.delete(PARAM);
    else url.searchParams.set(PARAM, next);
    window.history.replaceState(window.history.state, '', url);
  };

  const shown = projects.filter((project) => filter === 'All' || project.categories.includes(filter));

  return (
    <section id="projects" className="section dip-3 tone-pale" aria-labelledby="projects-title">
      <div className="wrap">
        <h2 id="projects-title" className="display heading max-w-[14ch]">Work you can open and check</h2>
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-soft">
          Each case study starts with the problem, links to the source and says what is unfinished.
        </p>
        <div className="mt-10">
          <GlassTabs label="Filter projects by field" options={options} value={filter} onChange={choose} />
        </div>
        <p className="sr-only" role="status">{shown.length} projects shown</p>

        <div className="mt-14 flex flex-wrap gap-x-12 gap-y-20 lg:gap-y-28">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((project, index) => (
              <motion.div
                key={project.slug}
                layout="position"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ type: 'spring', stiffness: 220, damping: 30 }}
                className={project.featured ? 'w-full' : 'grow basis-full lg:basis-[calc(50%-1.5rem)]'}
              >
                <ProjectCard project={project} isReversed={index % 2 === 1} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <Casework />
      </div>
    </section>
  );
}
