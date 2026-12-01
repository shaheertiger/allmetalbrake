#!/usr/bin/env node
/**
 * Submit ONLY the pages changed since a git ref to IndexNow (Bing, Yandex, Seznam, Naver...).
 * The daily run uses this after its merge reaches production, so Bing recrawls exactly what was written or
 * refreshed that day. (npm run indexnow submits the whole sitemap; keep that for site-wide changes.)
 *
 *   node scripts/indexnow-changed.mjs <base-ref> [--dry]      e.g. origin/main@{1}, HEAD~1, a commit sha
 *   node scripts/indexnow-changed.mjs --slugs a,b,c [--dry]
 *
 * Changed src/data/guides/<slug>.json -> /<slug>/. Each URL is checked to answer 200 on production first;
 * a URL that is not live yet is skipped and listed (re-run once the deploy is READY).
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
if (args.includes('--slugs')) {
  slugs = args[args.indexOf('--slugs') + 1].split(',').filter(Boolean);
} else {
  const base = args.find((a) => !a.startsWith('--'));
  if (!base) {
    console.error('Usage: node scripts/indexnow-changed.mjs <base-ref> | --slugs a,b,c [--dry]');
    process.exit(1);
  }
  const files = execFileSync('git', ['diff', '--name-only', '--diff-filter=AM', base, 'HEAD', '--', 'src/data/guides/'], { cwd: root, encoding: 'utf8' });
  slugs = files.split('\n').filter(Boolean).map((f) => path.basename(f, '.json'));
}
const urls = [...new Set(slugs)].map((s) => `${SITE}/${s}/`);
if (!urls.length) {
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
if (!live.length) process.exit(notLive.length ? 2 : 0);
console.log(`IndexNow: ${dry ? 'would submit' : 'submitting'} ${live.length} URL(s):\n  ${live.join('\n  ')}`);
if (dry) process.exit(0);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: live }),
});
console.log(`IndexNow: ${res.status} ${res.statusText}`);
if (!res.ok) {
  console.error(await res.text().catch(() => ''));
  process.exit(1);
}
