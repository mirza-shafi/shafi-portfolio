import type { APIRoute } from 'astro';
import { projects, siteConfig } from '../data/portfolio';

export const GET: APIRoute = () => {
  const staticPaths = ['/', '/projects', '/projects/nairochat', '/research', '/resume'];
  const caseStudyPaths = projects
    .filter((p) => p.hasCaseStudy && !p.isFlagship)
    .map((p) => `/projects/${p.slug}`);

  const allPaths = [...staticPaths, ...caseStudyPaths];
  const lastmod = new Date().toISOString().split('T')[0];

  const urls = allPaths
    .map(
      (path) => `  <url>
    <loc>${new URL(path, siteConfig.siteUrl).toString()}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
