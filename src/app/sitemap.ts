import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { siteUrl } from '@/lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/resume', ...projects.map(({ slug }) => `/projects/${slug}`)].map((path) => ({ url: `${siteUrl}${path}` }));
}
