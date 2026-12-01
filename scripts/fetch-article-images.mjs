#!/usr/bin/env node
/**
 * Product photos for article roundups (pages whose products are written as "Best <label>: <Product name>" H3
 * blocks instead of product records). For each such H3 it searches the Amazon Creators API (official SDK, the
 * same credentials as scripts/fetch-product-images.mjs: AMAZON_CREATORS_CLIENT_ID / _SECRET / _PARTNER_TAG)
 * and inserts, right after the H3, an image block:
 *   { "img": { "src": <Amazon image URL>, "alt": <product name>, "href": "https://www.amazon.com/dp/<ASIN>?tag=<tag>", "asin": "<ASIN>" } }
 *
 * Matching is strict: every brand/model word of the product name (generic words like "sealer", "kit" dropped)
 * must be in the Amazon title, and renewed/compatible/for-parts listings are refused. No confident match =
 * no image (the page keeps its tagged Amazon search link). Unmatched names go to scripts/article-image-report.json.
 *
 *   node scripts/fetch-article-images.mjs --slugs best-basement-crack-sealer,best-hydraulic-cement [--dry-run] [--refresh]
 *   node scripts/fetch-article-images.mjs --niche        every roundup in the active core niche (docs/core-niche.json)
 */
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { NEVER } from './lib/match.mjs';

const require = createRequire(import.meta.url);
const { ApiClient, DefaultApi, SearchItemsRequestContent } = require('@amzn/creatorsapi-nodejs-sdk');

const ROOT = path.resolve(import.meta.dirname, '..');
const GUIDES = path.join(ROOT, 'src/data/guides');
const args = process.argv.slice(2);
const DRY = args.includes('--dry-run');
const REFRESH = args.includes('--refresh');
for (const k of Object.keys(process.env).filter((k) => k.startsWith('AMAZON_CREATORS_')))
  process.env[k] = process.env[k].trim().replace(/^<(.*)>$/, '$1').trim();
const ID = process.env.AMAZON_CREATORS_CREDENTIAL_ID || process.env.AMAZON_CREATORS_CLIENT_ID;
const SECRET = process.env.AMAZON_CREATORS_CREDENTIAL_SECRET || process.env.AMAZON_CREATORS_CLIENT_SECRET;
const TAG = process.env.AMAZON_CREATORS_PARTNER_TAG;
if (!ID || !SECRET || !TAG) {
  console.error('Missing AMAZON_CREATORS_CLIENT_ID / _CLIENT_SECRET / _PARTNER_TAG.');
  process.exit(1);
}
const client = new ApiClient();
client.credentialId = ID;
client.credentialSecret = SECRET;
client.version = process.env.AMAZON_CREATORS_VERSION || '3.1';
const api = new DefaultApi(client);
const MARKETPLACE = process.env.AMAZON_CREATORS_MARKETPLACE || 'www.amazon.com';

let slugs = [];
if (args.includes('--slugs')) slugs = args[args.indexOf('--slugs') + 1].split(',').filter(Boolean);
if (args.includes('--niche')) {
  const core = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/core-niche.json'), 'utf8')).niches.find((n) => n.status === 'active');
  const re = new RegExp(core.slugs);
  slugs = fs.readdirSync(GUIDES).map((f) => f.replace(/\.json$/, '')).filter((s) => re.test(s) && /^best-/.test(s));
}
if (!slugs.length) {
  console.error('Usage: --slugs a,b | --niche  [--dry-run] [--refresh]');
  process.exit(1);
}

const GENERIC = new Set('the a an and or for with of in to by sealer sealant sealers kit cement waterproofer waterproofing masonry concrete repair crack cracks foundation basement wall walls floor plug patch paint coating gallon gal oz pack quart clear dehumidifier dehumidifiers pump pumps sump pint pints series plus system'.split(' '));
const tokens = (name) =>
  name.replace(/\(.*?\)/g, ' ').replace(/[®™'’]/g, '').toLowerCase().split(/[^a-z0-9.+-]+/).map((w) => w.replace(/^[-.]+|[-.]+$/g, '')).filter((w) => w && !GENERIC.has(w));
const norm = (t) => t.toLowerCase().replace(/[®™'’]/g, '').replace(/-/g, ' ');
// Accessory and parts listings that name the product they fit ("filter for Santa Fe Advance90").
const ACCESSORY = /\b(filters?|replacement|compatible|fits|for use with|cover|hose|adapter|parts?|kit for|refill|cartridge|bags?)\b/i;
const passes = (name, title) => {
  if (!title || NEVER.test(title)) return false;
  if (ACCESSORY.test(title) && !ACCESSORY.test(name)) return false;
  const t = norm(title);
  const need = tokens(name);
  return need.length > 0 && need.every((w) => t.includes(w.replace(/-/g, ' ')));
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function search(q) {
  for (let i = 1; ; i++) {
    try {
      const req = new SearchItemsRequestContent();
      req.partnerTag = TAG;
      req.keywords = q;
      req.itemCount = 10;
      req.searchIndex = 'All';
      req.resources = ['itemInfo.title', 'images.primary.large', 'images.primary.medium'];
      const res = await api.searchItems(MARKETPLACE, req);
      return (res?.searchResult?.items ?? []).map((it) => ({ asin: it.asin, title: it?.itemInfo?.title?.displayValue ?? '', image: it?.images?.primary?.large?.url ?? it?.images?.primary?.medium?.url ?? '' }));
    } catch (e) {
      const st = e?.status ?? e?.response?.status;
      if (st !== 429 || i >= 5) throw new Error(`${st ?? ''} ${JSON.stringify(e?.response?.body ?? e?.body ?? e?.message ?? e)}`);
      await sleep(1100 * 2 ** i);
    }
  }
}

const report = [];
for (const slug of slugs) {
  const file = path.join(GUIDES, `${slug}.json`);
  const g = JSON.parse(fs.readFileSync(file, 'utf8'));
  let changed = 0;
  for (const s of g.sections ?? []) {
    if (!s.blocks) continue;
    for (let i = 0; i < s.blocks.length; i++) {
      const b = s.blocks[i];
      const m = 'h3' in b && /^Best\b[^:]*:\s*(.+)$/.exec(b.h3);
      if (!m) continue;
      const name = m[1].trim();
      const next = s.blocks[i + 1];
      if (next && 'img' in next && !REFRESH) continue;
      let items = [];
      try {
        items = await search(name);
      } catch (e) {
        report.push({ slug, name, status: 'error', error: String(e.message).slice(0, 300) });
        if (/40[13]/.test(e.message)) {
          console.error(`Amazon auth failed: ${e.message.slice(0, 200)}`);
          process.exit(1);
        }
        continue;
      }
      await sleep(1100);
      const hit = items.find((it) => it.image && passes(name, it.title));
      if (!hit) {
        report.push({ slug, name, status: 'no-confident-match', need: tokens(name), top: items.slice(0, 4).map((it) => it.title) });
        console.log(`  no match   ${slug}: ${name}`);
        continue;
      }
      const img = { img: { src: hit.image, alt: name, href: `https://www.amazon.com/dp/${hit.asin}?tag=${TAG}`, asin: hit.asin } };
      if (next && 'img' in next) s.blocks[i + 1] = img;
      else s.blocks.splice(i + 1, 0, img);
      changed++;
      report.push({ slug, name, status: 'matched', asin: hit.asin, title: hit.title });
      console.log(`  matched    ${slug}: ${name} -> ${hit.asin} "${hit.title.slice(0, 70)}"`);
    }
  }
  if (changed && !DRY) fs.writeFileSync(file, JSON.stringify(g, null, 2) + '\n');
  console.log(`${slug}: ${changed} image(s)${DRY ? ' (dry run)' : ''}`);
}
fs.writeFileSync(path.join(ROOT, 'scripts/article-image-report.json'), JSON.stringify(report, null, 2) + '\n');
const c = (st) => report.filter((r) => r.status === st).length;
console.log(`matched=${c('matched')} unmatched=${c('no-confident-match')} errors=${c('error')}`);
