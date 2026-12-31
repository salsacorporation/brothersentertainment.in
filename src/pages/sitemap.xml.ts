import type { APIRoute } from 'astro';
import { allRoutes } from '../lib/routes';
import { site } from '../data/site';

export const GET: APIRoute = () => {
  // No <lastmod> is published: the repository does not keep reliable per-page
  // modification dates, and an inaccurate timestamp is worse than none.
  const urls = allRoutes
    .map((r) => {
      const loc = new URL(r.path, site.url).href;
      const priority = r.path === '/' ? '1.0' : r.path.startsWith('/services/') && r.path !== '/services/' ? '0.8' : '0.7';
      return `  <url>\n    <loc>${loc}</loc>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
