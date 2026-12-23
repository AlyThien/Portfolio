import type { Metadata } from 'next';
import { Hero } from '@/components/hero/Hero';
import { ProjectShowcase } from '@/components/projects/ProjectShowcase';
import { About } from '@/components/sections/About';
import { Approach } from '@/components/sections/Approach';
import { Contact } from '@/components/sections/Contact';
import { Credentials } from '@/components/sections/Credentials';
import { Experience } from '@/components/sections/Experience';
import { Footer } from '@/components/sections/Footer';
import { Research } from '@/components/sections/Research';
import { Skills } from '@/components/sections/Skills';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <About />
        <Approach />
        <ProjectShowcase />
        <Research />
        <Experience />
        <div className="dip-6 tone-deep text-ink">
          <Skills />
          <Credentials />
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
