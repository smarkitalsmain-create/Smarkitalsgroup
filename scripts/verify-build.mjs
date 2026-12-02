// Post-build checks over dist/: one H1, unique titles & descriptions, self-referencing
// canonicals, valid JSON-LD, internal links resolve, required external links present,
// sitemap only lists built, indexable pages. Exits non-zero on failure.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const SITE = 'https://smarkitalsgroup.com';
const errors = [];
const warn = [];
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const pages = walk(DIST).filter((f) => f.endsWith('.html'));
const toPath = (f) => '/' + relative(DIST, f).replace(/index\.html$/, '').replace(/\\/g, '/');
const titles = new Map();
const descs = new Map();
const allLinks = new Set();
let foundationLinks = 0, strategistLinks = 0, techLinks = 0;

for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  const path = toPath(file);
  const is404 = path === '/404.html';
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) errors.push(`${path}: expected 1 <h1>, found ${h1}`);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!title) errors.push(`${path}: missing <title>`);
  if (!desc) errors.push(`${path}: missing meta description`);
  const tLen = title ? title.replace(/&amp;/g, "&").replace(/&#39;|&rsquo;/g, "x").length : 0;
  if (title && tLen > 70) warn.push(`${path}: long title (${tLen})`);
  if (desc && (desc.length > 170 || desc.length < 70)) warn.push(`${path}: description length ${desc.length}`);
  if (title) titles.set(title, [...(titles.get(title) || []), path]);
  if (desc) descs.set(desc, [...(descs.get(desc) || []), path]);
  const canon = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (!is404 && canon !== SITE + path) errors.push(`${path}: canonical ${canon} is not self-referencing`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { errors.push(`${path}: invalid JSON-LD`); }
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt(=|[\s>/])/.test(m[0])) errors.push(`${path}: <img> without alt`);
    if (!/\bwidth=/.test(m[0]) || !/\bheight=/.test(m[0])) errors.push(`${path}: <img> without dimensions`);
  }
  for (const m of html.matchAll(/href="([^"]+)"/g)) {
    const h = m[1];
    if (h === 'https://www.melmilapfoundation.com/') foundationLinks++;
    if (h === 'https://smarkitals.in/') strategistLinks++;
    if (h === 'https://smarkitalstech.com/') techLinks++;
    if (h.startsWith('/') && !h.startsWith('//')) allLinks.add(h.split('#')[0].split('?')[0]);
  }
  if (/melmilapfoundation\.com/.test(html) && /href="https?:\/\/(?!www\.)melmilapfoundation/.test(html)) errors.push(`${path}: non-canonical Foundation URL`);
}
for (const [t, ps] of titles) if (ps.length > 1) errors.push(`Duplicate title "${t}": ${ps.join(', ')}`);
for (const [d, ps] of descs) if (ps.length > 1) errors.push(`Duplicate description on: ${ps.join(', ')}`);

for (const link of allLinks) {
  const target = link.endsWith('/') ? join(DIST, link, 'index.html') : join(DIST, link);
  if (!existsSync(target)) errors.push(`Broken internal link: ${link}`);
  if (!link.endsWith('/') && !/\.[a-z0-9]+$/i.test(link)) errors.push(`Link without trailing slash: ${link}`);
}
if (!foundationLinks) errors.push('No link to https://www.melmilapfoundation.com/');
if (!strategistLinks || !techLinks) errors.push('Missing link to a dedicated company website');

const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const loc of locs) {
  const p = loc.replace(SITE, '');
  const f = join(DIST, p, 'index.html');
  if (!existsSync(f)) { errors.push(`Sitemap lists missing page ${p}`); continue; }
  const html = readFileSync(f, 'utf8');
  if (/content="noindex/.test(html) && process.env.PUBLIC_ALLOW_INDEXING === 'true') errors.push(`Sitemap lists noindex page ${p}`);
}
for (const p of ['/privacy/', '/terms/']) if (locs.includes(SITE + p) && /being finalised/.test(readFileSync(join(DIST, p, 'index.html'), 'utf8'))) errors.push(`Unapproved policy ${p} in sitemap`);

console.log(`Checked ${pages.length} pages, ${allLinks.size} internal links, ${locs.length} sitemap URLs.`);
console.log(`Dedicated-site links: Strategist ${strategistLinks}, Technologies ${techLinks}, Foundation ${foundationLinks}.`);
if (warn.length) console.log('Warnings:\n  ' + warn.join('\n  '));
if (errors.length) { console.error('Errors:\n  ' + errors.join('\n  ')); process.exit(1); }
console.log('All checks passed.');
