#!/usr/bin/env node
/**
 * Submit ONLY the pages changed since a git ref to IndexNow (Bing, Yandex, Seznam, Naver...).
 * The daily run uses this after its merge reaches production, so Bing recrawls exactly what was written or
 * refreshed that day. (npm run indexnow submits the whole sitemap; keep that for site-wide changes.)
 *
 *   node scripts/indexnow-changed.mjs <base-ref> [--dry]      e.g. origin/main@{1}, HEAD~1, a commit sha
 *   node scripts/indexnow-changed.mjs --slugs a,b,c [--dry]
 *   node scripts/indexnow-changed.mjs --urls-file <file> [--dry]   one-off list of removed paths/URLs
 *
 * Changed src/data/guides/<slug>.json -> /<slug>/. Each URL is checked to answer 200 on production first;
 * a URL that is not live yet is skipped and listed (re-run once the deploy is READY).
 *
 * Removed URLs too (Dec 3, 2026: Bing Webmaster "Notify IndexNow of dead links"): with a base ref, every
 * guide deleted since it and every new concrete redirect source in vercel.json is submitted as well, once
 * it answers 301/308/404/410 on production. They are not in the sitemap, so nothing else tells Bing.
 * The one-time backlog (every old URL that 308s or 404s) is in docs/indexnow-removed-2026-12-03.txt.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const CONFIG = JSON.parse(fs.readFileSync(path.join(root, 'site.config.json'), 'utf8'));
const SITE = CONFIG.url.replace(/\/$/, '');
const KEY = process.env.INDEXNOW_KEY || CONFIG.indexnowKey;
const args = process.argv.slice(2);
const dry = args.includes('--dry');
let slugs = [];
const removed = new Set(); // paths of URLs that are gone (redirect or 404/410) and must be reported as such
if (args.includes('--urls-file')) {
  for (const l of fs.readFileSync(args[args.indexOf('--urls-file') + 1], 'utf8').split('\n')) {
    const p = l.trim().replace(/^https?:\/\/[^/]+/, '');
    if (p.startsWith('/')) removed.add(p);
  }
} else if (args.includes('--slugs')) {
  slugs = args[args.indexOf('--slugs') + 1].split(',').filter(Boolean);
} else {
  const base = args.find((a) => !a.startsWith('--'));
  if (!base) {
    console.error('Usage: node scripts/indexnow-changed.mjs <base-ref> | --slugs a,b,c [--dry]');
    process.exit(1);
  }
  const files = execFileSync('git', ['diff', '--name-only', '--diff-filter=AM', base, 'HEAD', '--', 'src/data/guides/'], { cwd: root, encoding: 'utf8' });
  slugs = files.split('\n').filter(Boolean).map((f) => path.basename(f, '.json'));
  // Removed since <base>: deleted guides, and new concrete redirect sources in vercel.json.
  const git = (...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8', maxBuffer: 64 << 20 });
  for (const f of git('diff', '--name-only', '--diff-filter=D', base, 'HEAD', '--', 'src/data/guides/').split('\n').filter(Boolean)) {
    removed.add(`/${path.basename(f, '.json')}/`);
  }
  for (const l of git('diff', base, 'HEAD', '--', 'vercel.json').split('\n')) {
    const m = l.startsWith('+') && !l.startsWith('+++') && l.match(/"source"\s*:\s*"(\/[^"]*)"/);
    if (m && !/[:*()[\]\\$^|?{}]/.test(m[1])) removed.add(m[1]);
  }
}
const urls = [...new Set(slugs)].map((s) => `${SITE}/${s}/`);
// A removed URL is only reported once production redirects it or answers 404/410 (never a live 200 page).
const gone = [];
const stillUp = [];
for (const p of removed) {
  const u = SITE + p;
  const r = await fetch(u, { redirect: 'manual' }).catch(() => ({ status: 0 }));
  if ([301, 302, 307, 308, 404, 410].includes(r.status)) gone.push(u);
  else stillUp.push(`${u} (${r.status})`);
}
if (stillUp.length) console.log(`Removed URLs not redirecting/gone on production yet, skipped (${stillUp.length}):\n  ${stillUp.slice(0, 50).join('\n  ')}`);
if (gone.length) console.log(`Removed URLs (${gone.length}) will be submitted too.`);
if (!urls.length && !gone.length) {
  console.log('IndexNow: no changed pages to submit.');
  process.exit(0);
}
const live = [];
const notLive = [];
for (const u of urls) {
  const r = await fetch(`${u}?indexnow=${Date.now()}`, { redirect: 'manual' }).catch(() => ({ status: 0 }));
  (r.status === 200 ? live : notLive).push(`${u} (${r.status})`.replace(/ \(200\)$/, ''));
}
if (notLive.length) console.log(`Not live yet, skipped (${notLive.length}):\n  ${notLive.join('\n  ')}`);
live.push(...gone);
if (!live.length) process.exit(notLive.length ? 2 : 0);
console.log(`IndexNow: ${dry ? 'would submit' : 'submitting'} ${live.length} URL(s):\n  ${live.slice(0, 200).join('\n  ')}${live.length > 200 ? '\n  ...' : ''}`);
if (dry) process.exit(0);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: live.slice(0, 10000) }),
});
console.log(`IndexNow: ${res.status} ${res.statusText}`);
if (!res.ok) {
  console.error(await res.text().catch(() => ''));
  process.exit(1);
}
