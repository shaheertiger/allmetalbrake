---
name: daily-publish
description: Daily run for allmetalbrake.com. Pull today's Bing Webmaster data (and Vercel search visits), double down on what works, fix what doesn't with what works, research high-volume keywords with the Bing API only, write and refresh pages in the ONE active core niche in the thehonestreviewers.com structure with heavy interlinking, validate, build, merge, then submit only the new and refreshed URLs to IndexNow. Use when asked to "run the daily publish", "write today's pages", or by the daily scheduled task.
---

# Daily run: Bing data → one core niche → interlink → IndexNow

Owner's rules (1 Dec 2026): read `docs/core-niche.md` first; it explains each one.

1. Bing data every day. Double down on what works; fix what doesn't with what works.
2. Keyword research from the **Bing Webmaster API only** (`scripts/bing-keywords.mjs`). **High-volume terms first.**
3. **One core niche** (`docs/core-niche.json`, the `"active"` one). Finish it, then move to the next.
4. **Heavy, proper interlinking** (`docs/thr-blueprint.md` §3, checked by `scripts/niche-links.mjs`).
5. Article, SEO and linking structure copied from **thehonestreviewers.com's top-traffic pages** (`docs/thr-blueprint.md`,
   built from its repo `shaheertiger/The-Honest-Reviewers`: `docs/BING-PLAYBOOK.md`, `scripts/structure-check.mjs`).
   Clone it read-only to re-check: `git clone --depth 1 https://github.com/shaheertiger/the-honest-reviewers`.
6. Non-seasonal first; a seasonal topic only while its season is here (the queue in `docs/core-niche.md`).
7. **IndexNow for whatever was written or refreshed**, nothing else (`scripts/indexnow-changed.mjs`).

Bing's index serves Bing, DuckDuckGo, Yahoo, Ecosia and Copilot: almost all of this site's search visits. Google is
ignored. Never write a page before the Bing pull succeeds; if it fails, stop and report.

## 1. Branch

```bash
git fetch origin main
git checkout -B claude/daily-publish-$(date -u +%F) FETCH_HEAD
git rev-parse HEAD > /tmp/daily-base   # IndexNow diffs against this at the end
npm ci
```

## 2. Data (required)

```bash
node scripts/search-report.mjs --days 30 --json /tmp/bing-$(date -u +%F).json
NICHE_RE=$(node -p "require('./docs/core-niche.json').niches.find(n=>n.status==='active').mine")
node scripts/bing-keywords.mjs --mine "$NICHE_RE" --weeks 13 --json /tmp/kw-mine.json
node scripts/niche-links.mjs
```

Key: `apikey` or `BING_WEBMASTER_API_KEY` (never print or commit it). `--mine` merges real Bing queries from this
site and thehonestreviewers.com (same account, same topics). Then check head-term volume for every candidate:

```bash
node scripts/bing-keywords.mjs "<head term>" "<head term 2>" ...   # Bing US impressions, last 12 weeks
```

Vercel (optional; skip with a note if the tools are missing): `aggregate_pageviews`, project `allmetalbrake`
(`prj_kqneyM1K7hQueTZr0cR59QhXliqg`), team `team_pAoikpyeUpvHszE2JvWQKq7c`, by `requestPath` filtered to
`referrerHostname in ('duckduckgo.com','bing.com','search.yahoo.com','ecosia.org','search.brave.com')`, 30 days.

## 3. Decide: what works, what doesn't

From the data, write two short lists into the log row:

- **Works**: pages and page types with Bing clicks (this site, then THR for the same slug or type). These set the
  format for today's pages.
- **Doesn't**: niche pages with impressions and no clicks, CTR under 2% at 100+ impressions, or position 4-15 on a
  high-volume term. These get fixed in step 4 with the winning format.

If the data changes a verdict, update `docs/what-works.md` in the same PR.

## 4. Pick today's 10 page touches, all inside the active niche

1. **Fixes (up to 3)**: the "doesn't" list. Retitle query-first with the head term, answer and a number first in
   the description, add the missing H2s/FAQs from `--mine`, add contextual links in. Skip pages whose title
   changed in the last 14 days (`git log -1 --format=%cs -- src/data/guides/<slug>.json`).
2. **New pages (5-7)**: in THR's cluster order (pillar → cost → how-tos → exact questions → "best X for <use>" →
   X vs Y only if Bing shows the pair), high-volume head terms in the niche with no page, highest Bing volume first, then
   `--mine` queries with clicks and `NO PAGE`. Skip existing slugs, anything another page already targets, and
   anything out of season (`docs/core-niche.md` queue).
3. **Interlink pass (always)**: every page `niche-links.mjs` flags gets contextual links until `--check` passes,
   and each new page gets linked from 3+ existing niche pages.

If the active niche meets "done" in `docs/core-niche.md`, flip it in `docs/core-niche.json` and start the next.
On 1 March and 1 April, run the seasonal refresh described there. Never write outside the active niche except
those refreshes.

## 5. Write (parallel subagents, one page each)

Give each writer: `docs/content-schema.md`, `docs/thr-blueprint.md`, the closest model page, its slug, head term
and volume, the real Bing queries for its H2s and FAQs, and the list of niche slugs it may link.

| Kind | Model page |
|---|---|
| Roundup | `src/data/guides/best-basement-wall-sealer.json` |
| How-to | `src/data/guides/how-to-waterproof-a-basement.json` |
| Explainer / cost | `src/data/guides/basement-waterproofing-cost.json` |
| Brand review | `src/data/guides/drylok-review.json`, `tekton-tools-review.json` |

Each page: head term first in the title (50-62), H1 and first sentence; description 140-158 with the answer and
a number first; 9-12 question H2s; 2+ tables; 5 mistakes; 6-9 FAQs from real queries; Bottom Line; 2,800-4,500
words; **8+ contextual links** with search-phrase anchors, the pillar in the first two sections. No testing
claims, no invented specs or prices, no copied THR text.

## 6. Check

Product photos for new or changed roundups (Amazon Creators API, `AMAZON_CREATORS_*` env vars; strict title match,
accessory listings refused; check every match it prints and delete a wrong one):

```bash
node scripts/fetch-article-images.mjs --slugs <new roundup slugs>
```

```bash
node scripts/validate-content.mjs
node scripts/niche-links.mjs --check
npm run build          # page dates, validate, astro build, Markdown twins
npm run audit:seo
node scripts/structure-check.mjs <today's slugs>   # THR targets: 25+ unique internal links, 6+ in paragraphs, 3+ inbound, 15+ H3s
```

Fix every error. Spot-check one built page in `dist/`.

**Whole site, every Monday** (owner, 1 Dec 2026: "make sure our whole website follows" the THR structure):

```bash
node scripts/structure-check.mjs $(ls src/data/guides | sed 's/\.json$//') | grep MISS
npm run audit:seo -- --list
```

Fix up to 10 misses outside the niche the same day (contextual links in from related pages, H3s, answer-first
descriptions). They count as refreshed pages for IndexNow. On 1 Dec 2026 the site stood at 265 of 283 passing.

## 7. Log, commit, merge

- Add a dated row to `docs/daily-log.md`: Bing impressions/clicks (30 days), works / doesn't, every page touched
  (new or fixed) with its head term and Bing volume, niche link-check result.
- Commit, push the branch, open a PR into `main` titled `Daily <YYYY-MM-DD>: <niche>, N new + M refreshed`
  and merge it (the owner asked on 22 Nov 2026 for the daily run to merge its own PR once everything passes).
  If a check fails and can't be fixed, push nothing and report why.

## 8. IndexNow (after production is live)

Wait for the Vercel production deployment of the merge to be READY (`list_deployments`), then:

```bash
node scripts/indexnow-changed.mjs $(cat /tmp/daily-base)
```

It submits only pages added or changed since the run started, after checking each answers 200. If some are not
live yet, re-run it once the deploy finishes. Report the count submitted.
