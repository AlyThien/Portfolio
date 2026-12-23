import Link from 'next/link';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { navigation, site } from '@/data/site';
import { CurrentYear } from './CurrentYear';

export function Footer() {
  return (
    <footer className="no-print tone-deep bg-(--dip-7) pb-28 text-ink sm:pb-12">
      <div className="wrap">
        <div className="grid gap-10 border-t border-line pt-10 md:grid-cols-[1fr_auto]">
          <div className="flex gap-5">
            <span className="font-kanji text-6xl leading-none" lang="ja" aria-hidden="true">藍</span>
            <p className="max-w-[38ch] leading-relaxed text-soft">
              藍 is read “ai” and means indigo. The cloth gets darker each time it is dipped, and so did this page on your way down.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex max-w-md flex-wrap gap-x-6">
              {navigation.map(({ id, label }) => (
                <li key={id}><Link href={`/#${id}`} className="link inline-flex min-h-11 items-center font-medium">{label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-10 gap-y-2 sm:pr-20">
          <p className="text-soft">© <CurrentYear /> {site.name}</p>
          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}
