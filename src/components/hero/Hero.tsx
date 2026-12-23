import { FileText } from 'lucide-react';
import Link from 'next/link';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { site } from '@/data/site';
import { HeroLanyard } from './HeroLanyard';

export function Hero() {
  return (
    <section id="home" className="dip-1 tone-pale relative overflow-clip lg:h-svh lg:max-h-[68rem] lg:min-h-[42rem]">
      {/* Full width on desktop so the badge can swing behind the name without being cut off. */}
      <div className="h-[52svh] min-h-80 lg:absolute lg:inset-0 lg:mx-auto lg:h-full lg:max-w-[110rem]">
        <HeroLanyard />
      </div>

      <div className="wrap pointer-events-none relative pb-20 *:w-fit lg:flex lg:h-full lg:flex-col lg:justify-end lg:pb-[clamp(2.5rem,7vh,5rem)]">
        <h1 className="display pointer-events-auto text-[clamp(3.1rem,8.4vw,8.75rem)] leading-[1.06]" lang="vi">
          <span className="rise"><span>Lê Trần</span></span>
          <span className="rise"><span style={{ '--i': 1 } as React.CSSProperties}>Đức Thiện</span></span>
        </h1>
        <div className="fade-in pointer-events-auto mt-6 lg:mt-8">
          <p className="max-w-[34ch] text-[clamp(1.3rem,1.05rem+1.1vw,2rem)] leading-snug font-semibold tracking-[-0.02em]">{site.headline}</p>
          <p className="mt-4 max-w-[46ch] text-lg text-soft">
            {site.title}, studying information technology at UIT in Ho Chi Minh City.
            {site.availability && <> {site.availability}.</>}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="button button-solid">View projects</a>
            <Link href={site.resumeFile ?? '/resume'} className="button button-line">
              <FileText size={18} aria-hidden="true" />
              Download résumé
            </Link>
          </div>
          <SocialLinks className="mt-5" />
        </div>
      </div>
    </section>
  );
}
