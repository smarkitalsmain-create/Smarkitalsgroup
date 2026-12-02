import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { publishedCapabilities } from '../content/capabilities';
import { publishedSolutions } from '../content/solutions';
import { publishedIndustries } from '../content/industries';
import { policies } from '../content/policies';
import { leaders, leadershipLive, leadershipPreview, leaderHasPage } from '../content/leadership';
import { absUrl } from '../lib/seo';

/** Canonical, indexable public URLs only. Drafts and unapproved policies are excluded. */
export const GET: APIRoute = async () => {
  const articles = await getCollection('insights', (a) => a.data.status === 'published');
  const urls: { loc: string; lastmod?: string }[] = [
    '/', '/about/', '/companies/', '/companies/smarkitals-strategist/', '/companies/smarkitals-technologies/',
    '/capabilities/', '/solutions/', '/industries/', '/impact/mel-milap-foundation/', '/insights/', '/contact/',
  ].map((p) => ({ loc: absUrl(p) }));
  // Leadership: only when at least one profile is approved, and never from a preview build.
  if (leadershipLive && !leadershipPreview) {
    urls.push({ loc: absUrl('/leadership/') });
    leaders.filter(leaderHasPage).forEach((l) => urls.push({ loc: absUrl(`/leadership/${l.id}/`) }));
  }
  publishedCapabilities.forEach((c) => urls.push({ loc: absUrl(`/capabilities/${c.slug}/`) }));
  publishedSolutions.forEach((s) => urls.push({ loc: absUrl(`/solutions/${s.slug}/`) }));
  publishedIndustries.forEach((i) => urls.push({ loc: absUrl(`/industries/${i.slug}/`) }));
  articles.forEach((a) => urls.push({ loc: absUrl(`/insights/${a.id}/`), lastmod: (a.data.updated ?? a.data.published).toISOString().slice(0, 10) }));
  policies.filter((p) => p.status === 'published' && p.body.trim()).forEach((p) => urls.push({ loc: absUrl(`/${p.slug}/`) }));

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
