#!/usr/bin/env node
/**
 * Interlinking audit for the core niche (docs/core-niche.md). For every page in the niche:
 * contextual links OUT to other niche pages (written in prose as [anchor](/slug/)), links IN from other
 * niche pages, the `related` list, and the niche pages it does not link to yet. Fails (exit 1) with --check
 * when a niche page has fewer than --min-out contextual links out or --min-in links in.
 *
 *   node scripts/niche-links.mjs                      niche regex from docs/core-niche.json
 *   node scripts/niche-links.mjs --check --min-out 6 --min-in 4
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const opt = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const niche = JSON.parse(fs.readFileSync(path.join(root, 'docs/core-niche.json'), 'utf8'));
const core = niche.niches.find((n) => n.status === 'active');
const re = new RegExp(core.slugs);
const MIN_OUT = Number(opt('--min-out', core.minOut ?? 6));
const MIN_IN = Number(opt('--min-in', core.minIn ?? 4));

const dir = path.join(root, 'src/data/guides');
const all = fs.readdirSync(dir).map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
const pages = all.filter((g) => re.test(g.slug) && !g.noindex);
const slugs = new Set(pages.map((g) => g.slug));
const linksIn = (g) => {
  const s = JSON.stringify({ ...g, related: undefined });
  return [...new Set([...s.matchAll(/\]\(\/([a-z0-9-]+)\/\)/g)].map((m) => m[1]))];
};
const out = new Map(pages.map((g) => [g.slug, linksIn(g).filter((s) => slugs.has(s) && s !== g.slug)]));
const inb = new Map(pages.map((g) => [g.slug, []]));
for (const [from, tos] of out) for (const t of tos) inb.get(t).push(from);

console.log(`# Core niche: ${core.name} (${pages.length} pages, /${core.slugs}/)\n  out  in  rel  slug`);
let bad = 0;
for (const g of pages.sort((a, b) => out.get(a.slug).length - out.get(b.slug).length)) {
  const o = out.get(g.slug).length, i = inb.get(g.slug).length;
  const flag = o < MIN_OUT || i < MIN_IN ? '  <-- needs links' : '';
  if (flag) bad++;
  console.log(`${String(o).padStart(5)} ${String(i).padStart(3)} ${String((g.related || []).length).padStart(4)}  ${g.slug}${flag}`);
}
console.log(`\n${bad} of ${pages.length} pages under ${MIN_OUT} contextual links out or ${MIN_IN} in.`);
if (args.includes('--check') && bad) process.exit(1);
