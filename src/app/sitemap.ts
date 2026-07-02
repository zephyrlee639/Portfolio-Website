import type { MetadataRoute } from 'next';
import { getProjectSlugs } from '@/lib/projects';

const BASE = 'https://zephyrlee.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/work', '/about', '/resume', '/contact'].map(
    (path) => ({
      url: `${BASE}${path}`,
      lastModified: new Date(),
    })
  );

  const projectRoutes = getProjectSlugs().map((slug) => ({
    url: `${BASE}/work/${slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...projectRoutes];
}
