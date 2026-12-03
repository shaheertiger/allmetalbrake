# One core niche at a time (owner, 1 Dec 2026)

The owner's rules, in their words: *pull Bing data every day, double down on what works and fix what doesn't with
what works; use the Bing API for keyword research only; target ONE core niche, and once it is done move to the
next; heavy, proper interlinking; copy the structures that get thehonestreviewers.com its clicks; focus on
non-seasonal topics, and when a topic is seasonal write it only while its season is here; submit whatever is
refreshed to IndexNow; target high-volume keywords.*

The machine-readable plan is `docs/core-niche.json`: exactly one niche is `"active"`. `scripts/niche-links.mjs` and
`scripts/bing-keywords.mjs --mine` read it.

## Why basement waterproofing first (data of 1 Dec 2026)

- allmetalbrake's Bing clicks and Vercel search visits in the last 30 days came **only from sealer pages**
  (driveway, marble, basement wall, paver sand, cinder block). Backup power had zero.
- Driveway sealer is the biggest sealer cluster on Bing (thehonestreviewers.com: "driveway sealer" 2,648
  impressions in 13 weeks), but sealing season is April to October. It is queued for **1 March**.
- Basement waterproofing is year-round and big on Bing: "dehumidifier" 14,425 impressions in 12 weeks,
  "sump pump" 10,695, "flex seal" 8,279, "french drain" 6,690, "black mold" 4,532, "efflorescence" 3,370,
  "mildew" 2,787, "vapor barrier" 2,026, "hydraulic cement" 1,973, "basement waterproofing" 1,382,
  "crawl space encapsulation" 1,320 (Bing `GetKeywordStats`, US). On thehonestreviewers.com the cluster
  earns about 600 clicks in 13 weeks, and allmetalbrake already sits at position 2-4 for "best basement wall sealer".

## Keyword research: the Bing API only, high volume first

```bash
# 1. Volume of head terms (Bing US impressions, last 12 weeks): rank candidates by this.
node scripts/bing-keywords.mjs "sump pump" "french drain" "black mold"
# 2. Real queries in the niche from this site AND thehonestreviewers.com: the H2s, FAQs and long-tail.
node scripts/bing-keywords.mjs --mine "$(node -p "require('./docs/core-niche.json').niches.find(n=>n.status==='active').mine")"
```

Order of picks, every day:

1. **High-volume head terms with no page** (1,000+ impressions in 12 weeks first, then 200+). Put the head term
   at the start of the title, H1 and first sentence.
2. **Existing niche pages that should own a head term but don't** (the term is missing from the title or `query`,
   or the page sits at position 4-15): retitle them. That is a refresh.
3. Real queries with clicks on either site and no page (`--mine` → `NO PAGE`).
4. Questions and long-tail only as H2s and FAQs inside the pages above, unless they have their own volume.

Never a page for a term already owned by another page: one URL per search (the validator checks `query`).

## When is the niche "done"?

All of these hold, then set the niche to `"done"`, the next queued one to `"active"`, and log it in `docs/daily-log.md`:

- Every head term in the niche with 200+ Bing impressions (12 weeks) has a page that leads with it.
- No `NO PAGE` query with a click on either site in the last 13 weeks (`--mine`).
- `node scripts/niche-links.mjs --check` passes: every page has 6+ contextual links out and 4+ in.
- Every page is in the THR shape (`docs/thr-blueprint.md`): Short Answer first, numbered question H2s, a table,
  5 mistakes, 6-9 FAQs, Bottom Line.

## Queue and seasons

| # | Niche | Season rule |
|---|---|---|
| 1 | Basement Waterproofing and Wall Sealers (active since 1 Dec 2026) | year-round |
| 2 | Stone, Tile and Countertop Sealers | year-round |
| 3 | Driveway, Concrete and Paver Sealers | season April-October: expand from **1 March**; Nov-Feb only CTR fixes and cold-weather questions |
| 4 | Deck, Fence and Wood Sealers | season May-September: expand from **1 April** |

Seasonal exception: on 1 March (driveway) and 1 April (deck) that niche's **refresh** (retitles, 2026 → current
year, timing pages) runs next to the active niche even if the active niche is not done. New pages still go to one
niche at a time. Inside an evergreen niche, write the in-season angle now (December: frozen sump discharge lines,
winter condensation and mold, snowmelt prep), never an out-of-season one.

## Fixing what doesn't work with what works

What works (Bing clicks on this site and THR): query-first titles, an answer with a number in the first clause,
brand "is it any good" reviews (Latex-ite, Tekton, Ryobi, DRYLOK), "how long / what temperature" questions, best-
roundups whose title matches the search word for word. Apply them to niche pages that have impressions and
no clicks:

- 100+ impressions and CTR under 2% → rewrite the title and description in the winning shape.
- Position 4-15 for a high-volume term → title leads with the term, add the missing H2s/FAQs from `--mine`,
  add 3+ contextual links in from siblings.
- Never change the same page's title twice within 14 days.

## IndexNow: only what changed

After the merge reaches production (Vercel deployment READY), submit exactly the new and refreshed pages:

```bash
node scripts/indexnow-changed.mjs <commit before today's work>    # or --slugs a,b,c
```

Pages that got a new contextual link count as refreshed and are included (the git diff covers them).
Removed URLs are included too (since Dec 3, 2026): guides deleted since that commit and new redirect sources in
`vercel.json`, once production answers 301/308/404/410 for them. One-off lists: `--urls-file <file>`.
