#!/usr/bin/env node
/**
 * Keyword research from the Bing Webmaster API (the only keyword source the daily run uses).
 *
 *   node scripts/bing-keywords.mjs "marble sealer" "granite sealer" [--json out.json] [--weeks 12]
 *   node scripts/bing-keywords.mjs --mine "seal|grout|marble|granite" [--sites allmetalbrake.com,thehonestreviewers.com]
 *
 * --mine is the main research mode: real Bing queries (GetQueryStats, last --weeks weeks) from this site and
 * the sister sites on the same Bing account that match the regex, merged, with clicks, impressions, CTR and
 * position, each marked with the page that already covers it or NO PAGE. thehonestreviewers.com ranks on
 * Bing for the same topics with the same slugs, so its queries are the best keyword list for this site.
 *
 * For each seed: Bing's US search volume for the exact query (GetKeywordStats, weekly impressions summed
 * over the last --weeks weeks) and the related queries Bing returns (GetRelatedKeywords), filtered to the ones
 * that share a word with the seed. Prints one table per seed, sorted by impressions, and marks each query
 * that already has a page (its words all appear in a guide slug, title or query field).
 * Key: BING_WEBMASTER_API_KEY or apikey.
 */
import fs from 'node:fs';
import path from 'node:path';

const KEY = process.env.BING_WEBMASTER_API_KEY || process.env.apikey;
if (!KEY) {
  console.error('No Bing Webmaster API key: set BING_WEBMASTER_API_KEY (or apikey).');
  process.exit(1);
}
const args = process.argv.slice(2);
const opt = (n, d) => (args.includes(n) ? args.splice(args.indexOf(n), 2)[1] : d);
const JSON_OUT = opt('--json', null);
const WEEKS = Number(opt('--weeks', 12));
const MINE = opt('--mine', null);
const SITES = opt('--sites', 'allmetalbrake.com,thehonestreviewers.com').split(',');
const seeds = args.filter((a) => !a.startsWith('--'));
if (!seeds.length && !MINE) {
  console.error('Usage: node scripts/bing-keywords.mjs "seed one" "seed two" [--json out.json]');
  process.exit(1);
}

const API = 'https://ssl.bing.com/webmaster/api.svc/json';
const end = new Date();
const start = new Date(end - WEEKS * 7 * 864e5);
const iso = (d) => d.toISOString().slice(0, 10) + 'T00:00:00Z';
async function call(method, params) {
  const qs = new URLSearchParams({ apikey: KEY, country: 'us', language: 'en-US', ...params });
  for (let i = 0; i < 3; i++) {
    const r = await fetch(`${API}/${method}?${qs}`);
    if (r.ok) return (await r.json()).d || [];
    if (i === 2) throw new Error(`${method}: HTTP ${r.status} ${(await r.text()).slice(0, 200)}`);
    await new Promise((res) => setTimeout(res, 1500 * (i + 1)));
  }
}
const day = (d) => new Date(Number(/\d+/.exec(d)[0]));

// Existing pages: slug + title + query words, to flag queries already covered.
const dir = path.resolve(import.meta.dirname, '../src/data/guides');
const pages = fs.readdirSync(dir).map((f) => {
  const g = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  return { slug: g.slug, text: `${g.slug.replace(/-/g, ' ')} ${g.title || ''} ${g.query || ''}`.toLowerCase() };
});
const STOP = new Set(['the', 'a', 'an', 'for', 'of', 'to', 'on', 'in', 'and', 'is', 'my', 'your', 'best', 'how', 'what', 'do', 'does', 'you', 'can']);
const words = (q) => q.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w && !STOP.has(w));
const covered = (q) => {
  const w = words(q);
  const hit = pages.find((p) => w.every((x) => p.text.includes(x.replace(/s$/, ''))));
  return hit ? hit.slug : '';
};

if (MINE) {
  const re = new RegExp(MINE, 'i');
  const m = new Map();
  for (const site of SITES) {
    const rows = await call('GetQueryStats', { siteUrl: `https://${site.replace(/^https?:\/\/|\/$/g, '')}/` });
    for (const r of rows) {
      if (day(r.Date) < start || !re.test(r.Query)) continue;
      const a = m.get(r.Query) || { query: r.Query, impressions: 0, clicks: 0, posSum: 0, sites: new Set() };
      a.impressions += r.Impressions;
      a.clicks += r.Clicks;
      a.posSum += r.AvgImpressionPosition * r.Impressions;
      a.sites.add(site.split('.')[0]);
      m.set(r.Query, a);
    }
  }
  const rows = [...m.values()]
    .map((a) => ({ query: a.query, impressions: a.impressions, clicks: a.clicks, ctr: +((100 * a.clicks) / Math.max(a.impressions, 1)).toFixed(1), position: +(a.posSum / Math.max(a.impressions, 1)).toFixed(1), sites: [...a.sites].join('+'), page: covered(a.query) }))
    .sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions);
  console.log(`# Bing queries matching /${MINE}/ on ${SITES.join(', ')}, last ${WEEKS} weeks (${rows.length})\n  impr clk  ctr%   pos  query  -> page`);
  for (const r of rows.slice(0, 200)) console.log(`${String(r.impressions).padStart(6)} ${String(r.clicks).padStart(3)} ${String(r.ctr).padStart(5)} ${String(r.position).padStart(5)}  ${r.query}  -> ${r.page ? '/' + r.page + '/' : 'NO PAGE'}`);
  if (JSON_OUT) fs.writeFileSync(JSON_OUT, JSON.stringify({ date: end.toISOString().slice(0, 10), weeks: WEEKS, regex: MINE, sites: SITES, queries: rows }, null, 2));
  process.exit(0);
}

const out = [];
for (const seed of seeds) {
  const [stats, related] = await Promise.all([
    call('GetKeywordStats', { q: seed }),
    call('GetRelatedKeywords', { q: seed, startDate: iso(start), endDate: iso(end) }),
  ]);
  const volume = stats.filter((s) => day(s.Date) >= start).reduce((n, s) => n + s.Impressions, 0);
  // Keep related queries that contain every word of the seed (stemmed: sealer, sealers, sealing -> seal),
  // so "marble sealer" keeps "best sealer for marble countertops" and drops "marble run".
  const stem = (w) => w.replace(/(ers|er|ing|ed|es|s)$/, '');
  const seedStems = words(seed).map(stem);
  const rel = related
    .filter((r) => seedStems.every((s) => r.Query.toLowerCase().includes(s)))
    .map((r) => ({ query: r.Query, impressions: r.Impressions, broad: r.BroadImpressions, page: covered(r.Query) }))
    .sort((a, b) => b.impressions - a.impressions);
  out.push({ seed, volume, page: covered(seed), related: rel });
  console.log(`\n## ${seed}  (${volume} Bing impressions, last ${WEEKS} weeks)  ${covered(seed) ? 'page: /' + covered(seed) + '/' : 'NO PAGE'}`);
  for (const r of rel.slice(0, 25)) console.log(`${String(r.impressions).padStart(6)}  ${r.query.padEnd(50)} ${r.page ? '/' + r.page + '/' : 'NO PAGE'}`);
}
if (JSON_OUT) fs.writeFileSync(JSON_OUT, JSON.stringify({ date: end.toISOString().slice(0, 10), weeks: WEEKS, seeds: out }, null, 2));
