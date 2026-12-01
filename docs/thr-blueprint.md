# The thehonestreviewers.com blueprint (what to copy for Bing)

thehonestreviewers.com (THR) is the sister site on the same Bing Webmaster account. It ranks on Bing for the
same topics, often with the same slugs: **9,886 Bing clicks on 285,269 impressions from 1 Oct to 29 Nov 2026**
(189 pages). Its top sealer pages: `best-asphalt-driveway-sealer-reviews` 358 clicks, `best-exterior-caulk` 255,
`how-to-get-oil-out-of-concrete` 230, `best-basement-wall-sealer` 196, `how-much-does-it-cost-to-seal-a-driveway`
181, `what-temperature-to-seal-driveway` 135, `how-to-waterproof-a-basement` 104.

Measured 1 Dec 2026 from the live HTML of six pages (home, `best-basement-wall-sealer`,
`best-asphalt-driveway-sealer-reviews`, `how-to-get-oil-out-of-concrete`, `what-temperature-to-seal-driveway`,
`milwaukee-vs-dewalt`). Re-measure with the commands at the bottom when a page type stops working.


## 0. THR's own rules (from its repo, shaheertiger/The-Honest-Reviewers, read 1 Dec 2026)

Their `docs/BING-PLAYBOOK.md` (28 Nov 2026) and `scripts/structure-check.mjs` are the source of truth; this site
follows them except for testing claims. The numbers they enforce:

| Rule | THR target | Our check |
|---|---|---|
| Topical depth before breadth: "build clusters of 15-40 pages around one buying topic before starting a new topic" (driveway cluster: 42 pages, 9,257 clicks, 34% of the site) | one core niche at a time | `docs/core-niche.md` |
| Cluster build order: (1) "best X" pillar, (2) "how much does X cost", (3) 3-6 how-tos, (4) 2-4 exact-question pages, (5) "best X for <use>" variants, (6) X vs Y only when Bing shows the pair | same order inside the niche | daily skill step 4 |
| Format clicks/page: cost guide 330, best-X 131, brand review 121, how-to 111, question 79 (7.4% CTR), X vs Y 47 | write cost and best pages first | |
| Built page: **25+ unique internal links, 6+ links inside body paragraphs, 3+ other pages linking in** | same | `node scripts/structure-check.mjs <slugs>` (ported, plus 15+ H3s) |
| 13-22 numbered H2s, each a full question/answer sentence; 23-65 H3s (one per product, method, step, FAQ) | same | structure-check prints them |
| Pillar linked in the first 200 words; spokes link 4-8 siblings; "Everything Else About", "Related Guides", "More in" blocks | template blocks + `niche-links.mjs` | |
| Title `{N} Best {Keyword} in {Year}: {Hook}` 44-62 chars, keyword in the first 5 words; cost/question pages put the answer in the title | same, never "Tested" | validator |
| Description 105-160 chars with numbers and the answer | 140-158 (template) | validator |
| Roundups: 5-7 real products, 5 pros / 3 cons, 200-235 words each, a comparison table, **4-7 product images**, ~2 Amazon links per product | images from the Amazon Creators API | `node scripts/fetch-article-images.mjs --slugs ...` |
| FAQ: 6-12 real Bing queries, the first "What is the best <product>?" on roundups | same | |
| CTR fixes before new pages: 300+ impressions and CTR under 1%, or position 4-10 | same (we also use 100+ / 2%) | |
| Fresh `dateModified`, sitemap lastmod and IndexNow on every changed URL | `scripts/indexnow-changed.mjs` | |

**Never copy their text.** Bing sees both sites. Copy the structure, the query targeting and the linking; write
every sentence new. Never copy "Tested" or test claims: we did not test (see `docs/content-schema.md`).

## 1. Snippet

| Page type | THR title | THR description |
|---|---|---|
| Roundup | `7 Best Basement Wall Sealers in 2026: Tested` | what was compared + the deciding factor, ~115-140 chars |
| How-to / question | `What Temperature to Seal a Driveway: The Real Window` (no year) | the answer's ingredients, ~120 chars |
| Brand vs brand | `Milwaukee vs DeWalt: Which Is Better in 2026?` | the two brands + what is compared |

Ours: same shape, the query first, but the template rules win (50-62 chars, description 140-158 with the
answer and a number first). Replace "Tested" with the deciding factor: `... in 2026: Interior Waterproofing`.

## 2. Page skeleton

| | Roundup (`best-basement-wall-sealer`, 6,441 words) | How-to (`what-temperature-to-seal-driveway`, 4,833) | Versus (`milwaukee-vs-dewalt`, 3,491) |
|---|---|---|---|
| H1 | `The 7 Best Basement Wall Sealers in 2026` | the query, plain | the query + "Which ... Is Actually Better?" |
| First block | "In This Guide" table of contents | same | same |
| H2 1 | `1. The 7 Best ... in 2026, Ranked`: one H3 per product, H3 = "Best Overall", "Best Budget Pick", "Best for Block Walls" + name | `1. The Real Temperature Window` (the answer) + "A quick summary of the numbers" | `1. Brand Overview` |
| Middle | numbered H2s: buying guide (why walls leak), types, head-to-head of the top 3 brands, DIY how-to in steps, interior vs exterior | numbered H2s, each a sub-question with 2-7 H3s (by region, by condition) | numbered H2s: head-to-head table, platform, by tool category, price, who wins |
| End | FAQ (9 real queries as H3s) → Common Mistakes (4-5 H3s) → Related <cluster> Guides (H3 cards) → The Bottom Line → "More in <category>" | Common Mistakes (5) → FAQ (8) → Related <cluster> Guides → Bottom Line → "More in <category>" | FAQ (6) → Everything Else About <topic> → Related → Mistakes → Bottom Line |

Counts to match: **8-12 numbered H2s, 25-45 H3s, at least one comparison table, 6-9 FAQs worded as real
queries, 4-5 mistakes, a Bottom Line.** Our `GuidePage.astro` / `ArticlePage.astro` already render the TOC,
numbering, Short Answer, mistakes, FAQ, bottom line, related and "More in" blocks: fill them, don't rebuild them.

## 3. Interlinking (the part that matters most)

| | Roundup | How-to | Versus |
|---|---|---|---|
| Internal links on the page | 53 (35 unique) | 52 (36 unique) | 50 (37 unique) |
| Contextual links inside paragraphs | 2 | **8** | few |
| Amazon links | 15 | 0 | 0 |

How THR links, in order of weight:

1. **Contextual links in the prose of how-tos and question pages: 8 per page, each anchored on the target page's
   search**, spread through the article: "[oil-based vs water-based driveway sealer]", "[rain after driveway
   sealing]", "[how long driveway sealer takes to dry]", "[why driveway sealer is still sticky]". Every
   how-to links its siblings in the same cluster, so the cluster is a mesh, not a star.
2. **"Related <Cluster> Guides"** block of 3-6 cards near the end (titled by cluster, e.g. "Related Sealer
   Guides": cinder block, concrete countertop, marble).
3. **"More in <Category>"**: 4-6 cards of the same category above the footer.
4. Roundups carry few prose links (they spend their links on products) but always link the cluster's how-tos
   from the buying-guide sections, and every how-to links back to the roundup (the money page).

Our rules, from this (enforced daily by `node scripts/niche-links.mjs --check`):

- Every core-niche page: **6+ contextual prose links out to other niche pages and 4+ in** from niche pages.
  New pages: 8+ out. Anchor = the target's search phrase, never "click here" or the bare title.
- The pillar (`docs/core-niche.json` → `pillar`) is linked in the first two sections of every niche page.
- Never two links to the same page in one article; never link a page that does not exist.
- `related` (3 slugs) stays inside the niche. The template's series block ("More Basement Waterproofing Guides",
  `src/data/niche.ts` `SERIES`) lists every sibling automatically.
- When a new page goes up, add a contextual link to it from 3+ existing niche pages (that is a refresh: those
  pages go to IndexNow too).

## 4. Schema THR ships

Organization, WebSite, BreadcrumbList, Article, FAQPage, and ItemList on roundups. Ours already ships the same set
plus Product/Review nodes (`src/lib/schema.ts`); nothing to add.

## Re-measure

```bash
S=<scratch dir>; mkdir -p $S/thr
curl -sL -A "Mozilla/5.0" https://www.thehonestreviewers.com/<slug>/ -o $S/thr/<slug>.html
```

Then list `<title>`, meta description, H1-H3 in order, word count, internal/contextual/Amazon link counts and the
JSON-LD `@type`s (a 40-line Python HTMLParser does it). THR's own Bing page stats: the Bing Webmaster API with
`siteUrl=https://thehonestreviewers.com/` (same key), or `node scripts/bing-keywords.mjs --mine "<regex>"`.
