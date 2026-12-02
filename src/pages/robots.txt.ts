import type { APIRoute } from 'astro';
import { env } from '../lib/seo';
import { SITE_URL } from '../content/site';

/** Production (PUBLIC_ALLOW_INDEXING=true) allows crawling; every other build disallows it. */
export const GET: APIRoute = () => {
  const body = env.allowIndexing
    ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
    : `# Non-production build: keep out of search indexes.\nUser-agent: *\nDisallow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
