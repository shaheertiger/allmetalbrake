#!/usr/bin/env node
// Ported 1 Dec 2026 from thehonestreviewers.com (repo shaheertiger/The-Honest-Reviewers, scripts/structure-check.mjs):
// the same targets its top Bing pages meet. Compare our built pages with them.
//
//   node scripts/structure-check.mjs best-new-guide [best-other-guide ...]
//
// Run after `npx astro build`. For each slug it reads dist/<slug>/index.html and prints:
// numbered H2s, H3s, tables, Amazon links, unique internal links, internal links inside body
// paragraphs, and how many other built pages link to it. Targets come from the top pages by
// Bing clicks (Nov 30): 25-45 unique internal links, 6-12 in paragraphs, 3+ inbound pages.
// Exits 1 if any slug misses a target, so the lead can fix links before pushing.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const slugs = process.argv.slice(2);
if (!slugs.length) {
  console.log('Usage: node scripts/structure-check.mjs <slug> [<slug> ...]');
  process.exit(2);
}
const DIST = 'dist';
const TARGET = { uniqueLinks: 25, paragraphLinks: 6, inbound: 3, h3: 15 };

const body = (html) => (html.includes('<article') ? html.slice(html.indexOf('<article')) : html);
const internal = (s) => new Set([...s.matchAll(/href="(\/[a-z0-9-]+\/)"/g)].map((m) => m[1]));

// Inbound: count built pages (other than the slug itself and best-of) whose article links to it.
const pages = readdirSync(DIST, { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(join(DIST, d.name, 'index.html')))
  .map((d) => d.name);
const inboundCount = (slug) => {
  let n = 0;
  for (const p of pages) {
    if (p === slug || p === 'best-of') continue;
    const html = readFileSync(join(DIST, p, 'index.html'), 'utf8');
    if (body(html).includes(`href="/${slug}/"`)) n++;
  }
  return n;
};

let failed = false;
console.log('slug | H2 | H3 | tables | amazon | unique internal | in paragraphs | inbound pages');
for (const slug of slugs) {
  const file = join(DIST, slug, 'index.html');
  if (!existsSync(file)) { console.log(`${slug} | not built`); failed = true; continue; }
  const b = body(readFileSync(file, 'utf8'));
  const h2 = (b.match(/<h2/g) || []).length;
  const h3 = (b.match(/<h3/g) || []).length;
  const tables = (b.match(/<table/g) || []).length;
  const amazon = (b.match(/amazon\.com\/dp\//g) || []).length;
  const unique = internal(b); unique.delete(`/${slug}/`);
  const para = new Set();
  for (const m of b.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)) for (const l of internal(m[1])) para.add(l);
  para.delete(`/${slug}/`);
  const inbound = inboundCount(slug);
  const miss = [];
  if (unique.size < TARGET.uniqueLinks) miss.push(`unique links < ${TARGET.uniqueLinks}`);
  if (para.size < TARGET.paragraphLinks) miss.push(`paragraph links < ${TARGET.paragraphLinks}`);
  if (inbound < TARGET.inbound) miss.push(`inbound pages < ${TARGET.inbound}`);
  if (h3 < TARGET.h3) miss.push(`H3s < ${TARGET.h3}`);
  if (miss.length) failed = true;
  console.log(`${slug} | ${h2} | ${h3} | ${tables} | ${amazon} | ${unique.size} | ${para.size} | ${inbound}${miss.length ? '  MISS: ' + miss.join(', ') : '  OK'}`);
}
process.exit(failed ? 1 : 0);
