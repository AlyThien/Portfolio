import type { Metadata, Viewport } from 'next';
import { Mona_Sans } from 'next/font/google';
import localFont from 'next/font/local';
import { BackToTop } from '@/components/navigation/BackToTop';
import { SiteNav } from '@/components/navigation/SiteNav';
import { Providers } from '@/components/ui/Providers';
import { site } from '@/data/site';
import { hasPlaceholder } from '@/lib/placeholders';
import { siteUrl } from '@/lib/site-url';
import './globals.css';

const mona = Mona_Sans({ subsets: ['latin', 'vietnamese'], axes: ['wdth'], variable: '--font-mona' });
/** Shippori Mincho (SIL Open Font License), cut down to the one character used as the logo. */
const kanji = localFont({ src: '../fonts/shippori-ai.woff2', variable: '--font-ai', preload: false });

const title = `${site.name}, ${site.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${site.shortName}` },
  description: site.description,
  authors: [{ name: site.name, url: site.github }],
  openGraph: { type: 'website', siteName: site.name, title, description: site.description, locale: 'en_US' },
  twitter: { card: 'summary_large_image', title, description: site.description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#eaf1f7' },
    { media: '(prefers-color-scheme: dark)', color: '#14224d' },
  ],
};

// Runs before first paint so the saved theme never flashes.
const themeScript = `try{var t=localStorage.getItem('theme')}catch(e){}document.documentElement.dataset.theme=t==='light'||t==='dark'?t:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'`;

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  alternateName: site.handle,
  jobTitle: site.title,
  description: site.description,
  url: siteUrl,
  image: `${siteUrl}/images/portrait.webp`,
  affiliation: { '@type': 'CollegeOrUniversity', name: 'University of Information Technology, VNU-HCM' },
  sameAs: [site.github, site.linkedin].filter((link) => !hasPlaceholder(link)),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${mona.variable} ${kanji.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body>
        <a
          href="#main"
          className="no-print fixed top-3 left-3 z-[60] -translate-y-24 rounded-lg bg-[#0c1b3d] px-4 py-3 font-semibold text-white focus:translate-y-0"
        >
          Skip to content
        </a>
        <Providers>
          <SiteNav />
          {children}
          <BackToTop />
        </Providers>
      </body>
    </html>
  );
}
