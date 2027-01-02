# What works and what doesn't (read before picking or writing any page)

The daily-publish skill reads this file before it picks pages. **The STOP rules (A1-A5) override the
picking order in `.claude/skills/daily-publish/SKILL.md`.** Update this file when new data changes a verdict;
never delete a page because of it.

Built 27 Nov 2026 from the Bing Webmaster API (`apikey`, site `https://allmetalbrake.com/`, page and keyword
stats 29 May to 20 Nov, daily totals to 25 Nov) and Vercel Analytics (project `allmetalbrake`, search referrers
DuckDuckGo, Bing, Yahoo, Ecosia, Brave, 28 Oct to 27 Nov). Google is ignored on purpose. Ported to `main` the
same day from the old `.astro` codebase's `docs/WHAT-WORKS.md`; the numbers are unchanged.


## 1 Dec 2026 update (Bing API + Vercel, owner's "one core niche" rules: `docs/core-niche.md`)

- Bing, 1-28 Nov: 268 on-topic queries, 9 pages with clicks. Every one is a sealer page: driveway dry time (213 impr,
  5 clicks), moss on asphalt, marble, asphalt sealer, basement wall sealer, polymeric sand, Latex-ite, Tekton, Rockwell.
- Vercel search visitors, 30 days: duckduckgo 30, bing 11, yahoo 7, brave 5. Every search landing page is a sealer
  page (driveway dry time 10, marble 7, polymeric sand 4, basement wall 3, Latex-ite 3, cinder block 2).
- **Backup power earned zero Bing clicks and zero search visits.** thehonestreviewers.com owns those queries with the
  same slugs. The daily run no longer writes backup-power pages; it works one sealer niche at a time.
- Active niche from today: **Basement Waterproofing and Wall Sealers** (year-round; driveway sealer waits for its
  season, from 1 March). Head-term volume on Bing decides the order (`docs/core-niche.md`).
- Snippets: marble, driveway dry time and Ryobi already lead with the query; their problem is position 5-8, not
  the title, so they were left alone. The basement pillar's title did not contain "basement wall sealer" and was
  fixed.

## 7 Dec 2026 update

- Bing, 22 Nov-5 Dec: 432 impressions, 12 clicks. `best-basement-wall-sealer` is still the only niche page with clicks (31 impr, 3 clicks, pos 4.5); it was deepened, not retitled (14-day rule).
- Niche pages from 1 Dec have no Bing data yet: judge them after 14 days (A5). The cluster order continues from the highest-volume Bing head terms without a page.
- Open head terms seen today (Bing US, 12 wk): radon 6,383 (radon mitigation system 3,469) is basement-adjacent but outside the waterproofing niche: owner's call before writing it; dehumidifier brands (Aprilaire 2,108, Midea 1,186, Santa Fe 1,154, Hisense 1,021) and liquid rubber 713 are next in-niche.

## 8 Dec 2026 update

- Bing data still ends 5 Dec (432 impr / 12 clicks in 14 days); no verdict changed. Niche pages from 1 and 7 Dec are judged after 14 days (A5).
- Dehumidifier brand terms (Aprilaire 2,108, Midea 1,186, Santa Fe 1,154, Hisense 1,021, Frigidaire 601) and window well covers (1,458 + 1,027 + 581) now have pages. Biggest open in-niche terms seen today: "flex seal" sub-terms (tape 1,322, products 1,293, spray 970), owned by flex-seal-review; retitle it toward "flex seal" after 9 Dec if it stays at position 8+.

## 22 Dec 2026 update (owner refocused the run on money articles, Amazon products only)

- Bing data to 20 Dec: 7-20 Dec 509 impressions / 13 clicks, against 419 / 12 for 23 Nov-6 Dec. Small numbers: impressions up, clicks flat.
- **Winner: `best-basement-wall-sealer`**, 95 impressions / 6 clicks in 30 days (4.1 average position) plus 7 search visitors on Vercel in 14 days. "best basement wall waterproofing sealer" and "best interior basement wall sealer" sit near position 2. Best roundups matched to a buyer phrase are the format to repeat.
- **Pages of 1, 7 and 8 Dec: no Bing impressions yet.** The 1 and 7 Dec pages are past 14 days. Bing's URL data shows many were only discovered between 9 and 20 Dec, and a few have no crawl on record. Pages in Bing's index went from 691 (14 Dec) to 758 (21 Dec). So this looks like indexing lag, not a verdict on the pages: judge them at 30 days (from 31 Dec), and publish 3-5 pages a day, not 7.
- No more dehumidifier brand reviews until the five from 8 Dec show data (A5). Open terms: GE 719, Waykar 610, AlorAir 592, Aeocky 642, commercial dehumidifier 675, dehumidifier with pump 393.
- `/rust-converter-vs-rust-remover/` was rebuilt on 22 Dec at the owner's request (it had redirected to the home page while still getting 38 impressions at position 4.6). It is a one-off outside the active niche. If it earns clicks after 14 days, "best rust remover" (248), "evaporust" (959) and "ospho" (485) are the next terms beside it.
- Check Amazon links on old roundups: many picks still point to an Amazon search, not a product page. Fix them as pages are touched (`fetch-article-images.mjs`, then swap the link).

## 23 Dec 2026 update

- Bing still ends 20 Dec, so no verdict changed. Vercel search visitors: 35 in 9-22 Dec against 27 the 14 days before; best-basement-wall-sealer 7 against 2.
- efflorescence-on-basement-walls had its first search visitor. One visit is not a trend; it was deepened, not retitled.
- Check the offer condition before picking a product. The Amazon API can show IN_STOCK for a listing that only has used offers (Midea Cube with pump, Honeywell pump dehumidifier on 23 Dec). Require an offer with condition "New".
- Open terms with volume: "sewage ejector pump" 476, "pipe insulation" 1,636, "crawl space door" 344, "sump pump basin" 386, "small dehumidifier" 373, "KILZ primer" 1,740 (mold primers were mostly out of stock on Amazon; recheck).

## 24 Dec 2026 update

- Bing still ends 20 Dec, so no verdict changed. Vercel search visitors: 38 in 10-23 Dec against 27 the 14 days before; best-basement-wall-sealer 8 against 2.
- **Check stock on winners, not only on new pages.** The #1 pick on best-basement-wall-sealer linked to an out-of-stock listing. In the niche, 10 of 97 linked products were out of stock. Re-check every linked ASIN each Monday (Creators API `getItems`, 10 ASINs a call).
- Still out of stock, no matching listing found: DRYLOK Original 1 gal, Basepump RB750-EZ, Dri-Eaz Revolution, Frigidaire 50-pint with pump (older model on best-50-pint-dehumidifier).
- best-50-pint-dehumidifier still shows old star ratings and rating counts. Remove them when that page is next edited.
- `fetch-article-images.mjs` can match a sister listing (another color or size). After it runs, make sure each image's ASIN equals the ASIN in that pick's price link.
- Open terms with volume: "sewage ejector pump" 476 (good stock on Amazon), "backwater valve" 508, "crawl space vents" 456, "small dehumidifier" 373, "air mover" 282 + 188, "waterproofing membrane" 371, "sump pump basin" 386, "crawl space door" 344.

## 25 Dec 2026 update

- Bing data now runs to 23 Dec: 503 impressions / 12 clicks in 10-23 Dec, against 390 / 13 for 26 Nov-9 Dec. Impressions are up, clicks are flat. Page-level stats end 18 Dec, so page verdicts did not change.
- `best-basement-wall-sealer` is still the only niche page with clicks (95 impressions / 6 clicks, position 4.1; 7 search visitors in 11-23 Dec against 2 before). Bing's index grew to 792 pages (758 on 21 Dec), so the indexing-lag reading of the 1, 7 and 8 Dec pages still holds. Judge them from 31 Dec.
- `flex-seal-review` sat at position 8-9 for "flex seal reviews" with no clicks. Retitled on 25 Dec; do not change the title again before 8 Jan.
- "liberty pumps" (4,650) is partly people looking for the company's own site, so expect a low click rate on that term.
- Open terms with volume: "sump pump basin" 386, "small dehumidifier" 373, "waterproofing membrane" 371, "crawl space door" 344, "rmr-86" 340 (rmr-141-review exists), "mold armor" 674, "float switch" 878, "stego vapor barrier" 696 and "15 mil vapor barrier" 237.

## 26 Dec 2026 update

- Bing data to 24 Dec: 500 impressions / 13 clicks in 11-24 Dec, against 399 / 13 for 27 Nov-10 Dec. Impressions are up, clicks are flat. No page verdict changed; `best-basement-wall-sealer` is still the only niche page with clicks.
- The 1, 7 and 8 Dec pages: Bing gave crawl data for 10 of 24. Six were crawled between 13 and 21 Dec; `best-basement-crack-sealer`, `best-window-well-covers`, `crawl-space-encapsulation` and `drylok-review` show no crawl at all. Check crawl status (Bing `GetUrlInfo`, slowly, it throttles) before calling any of them NOT WORKING on 31 Dec.
- **Roundups whose picks only link to an Amazon search** are the next fixes: best-air-purifier-for-mold (6 of 6), best-basement-waterproofing-systems (6 of 6), best-paint-for-cinder-block (4), best-basement-floor-paint (3), best-hydraulic-cement (3), best-basement-crack-sealer (2), best-battery-backup-sump-pump (2), best-mold-remover (1), best-crawl-space-dehumidifier (1).
- Dehumidifier reviews for Frigidaire, Santa Fe, Aprilaire, Hisense and Midea still print product prices. Remove them when those pages are next edited.
- `bing-keywords.mjs` throttles after about 30 seeds in a row. Send 8-10 at a time.
- Open terms with volume: "sump pump basin" 346 and "sump pit" 424 (only unbranded listings on Amazon), "redgard waterproofing" 635, "waterproofing membrane" 332, "mold armor" 600, "rmr-86" 294, "whole house dehumidifier" 374.

## 27 Dec 2026 update

- Bing data to 25 Dec: 494 impressions / 13 clicks in 12-25 Dec, against 422 / 13 for 28 Nov-11 Dec. Impressions are up, clicks are flat. No page verdict changed; `best-basement-wall-sealer` is still the only niche page with clicks.
- `best-basement-crack-sealer`, `best-window-well-covers`, `crawl-space-encapsulation` and `drylok-review` still show no crawl in Bing `GetUrlInfo`. All four got a new link today, so they go to IndexNow again.
- Outside drainage is the biggest open demand found in the niche so far ("catch basin" 2,204, "trench drain" 1,944). If the two pages earn impressions, "drain tile" (707) is next beside them.
- Roundups that still have picks on an Amazon search: best-paint-for-cinder-block (4), best-basement-floor-paint (3), best-hydraulic-cement (3), best-basement-crack-sealer (2), best-battery-backup-sump-pump (2), best-mold-remover (1), best-crawl-space-dehumidifier (1).
- `santa-fe-dehumidifier-review` and `aprilaire-dehumidifier-review` still print product prices, the Santa Fe one in its title. Remove them next (title change allowed; last changed 8 Dec).
- `fetch-article-images.mjs` picked a sister listing on 5 of 28 products. Set images from the ASIN in the pick's own price link instead.
- Open terms with volume: "kilz primer" 1,575 (broad brand term), "drain tile" 707, "basement windows" 637, "humidistat" 632 (few good listings), "radon fan" 420 (owner's call), "water transfer pump" 393, "sump pump basin" 346, "rmr-86" 294.

## 28 Dec 2026 update

- Bing data to 26 Dec: 498 impressions / 15 clicks in 13-26 Dec, against 429 / 12 for 29 Nov-12 Dec. Page-level stats now run past 18 Dec. Small numbers: up a little, not a trend yet.
- **Winner: `best-basement-wall-sealer`** (102 impressions / 6 clicks, position 4.0; 9 search visitors in 14-27 Dec against 3 before).
- First Bing data on pages written since 1 Dec: `efflorescence-on-basement-walls` 1 click on 1 impression, `mold-vs-mildew` 2 impressions (position 6), `how-to-fix-a-damp-basement` 1 (position 4). One or two impressions are not a verdict. 30-day judging of the 1 Dec pages starts 31 Dec.
- Bing's index: 810 pages (792 on 25 Dec). `GetUrlInfo` still has no crawl for `best-basement-crack-sealer`, `best-window-well-covers`, `drylok-review` and `best-moisture-absorber`; `crawl-space-encapsulation` was crawled on 28 Dec.
- FIXABLE but outside the active niche: `best-granite-sealer` (23 impressions, 0 clicks, position 5.7). It belongs to the stone niche, next in the queue.
- **Monday stock check** (253 linked ASINs, niche pages plus redwood, marble and rust converter): 6 out of stock, 5 replaced. Only DRYLOK Original (1 gal) is left; the page already offers KILZ beside it. HydraBarrier Supreme was refused: Amazon says 20 in high, the maker says 12.
- Roundups that still have picks on an Amazon search: best-basement-floor-paint (3), best-hydraulic-cement (3), best-basement-crack-sealer (2), best-mold-remover (1); outside the niche best-redwood-sealer (7) and best-marble-sealer (6). Redwood is a winner, so fix it before 1 April.
- Still printing dollar figures: midea, hisense, frigidaire and liquid-rubber reviews. Check whether they are product prices or running costs when editing.
- Amazon lists AVAILABLE_DATE offers (not yet shipping) next to in-stock ones. Accept only IN_STOCK, IN_STOCK_SCARCE or, for made-to-order goods, LEADTIME.
- Open terms with volume: "yolink" 1,468 (brand; its leak and shutoff kits fit the niche), "flex tape" 1,516 (flex-seal-review owns it; watch after 8 Jan), "drain tile" 749, "concrete patch" 606, "drainage pipe" 585, "perforated pipe" 525, "drylok paint" 557, "sump pit" 444, "french drain pipe" 335 (perforated pipe stock on Amazon is thin). "ozone generator" 1,523: EPA advises against them for mold, so no buying page.

## 29 Dec 2026 update

- Bing data to 27 Dec: 502 impressions / 15 clicks in 14-27 Dec, against 433 / 13 for 30 Nov-13 Dec. Up a little, small numbers. No page verdict changed.
- **Winner: `best-basement-wall-sealer`** (102 impressions / 6 clicks, position 4.0; 8 search visitors in 15-28 Dec against 4 before).
- Bing's index: 812 pages (810 on 28 Dec). `GetUrlInfo` still has no crawl for `best-basement-crack-sealer`, `best-window-well-covers`, `drylok-review` and `best-moisture-absorber`. Judging of the 1 Dec pages starts 31 Dec; check crawl status first.
- No roundup in the basement niche has a pick on an Amazon search any more. Outside it, about 90 roundups still do. Fix `best-redwood-sealer` (7, a winner) before 1 April and `best-marble-sealer` and `best-granite-sealer` (6 each) when the stone niche starts.
- `concrobium-mold-control-review` still links its 32 oz two-pack (B0HHSRRDVN), which is AVAILABLE_DATE, not in stock. Recheck on Monday.
- "yolink" and "flume water monitor" are partly people looking for the brand's own site or app, so expect a low click rate.
- Open terms with volume: "drain tile" 749, "basement windows" 664, "pool cover pump" 647, "drylok paint" 557 (drylok-review should own it), "floor drain" 488, "sump pit" 444, "water transfer pump" 412, "sump pump basin" 388, "phyn" 326. "sump pump check valve" is only 92 ("check valve" 3,467 is mostly industrial).

## 30 Dec 2026 update

- Bing data to 28 Dec: 491 impressions / 13 clicks in 15-28 Dec, against 466 / 14 for 1-14 Dec. Flat. No page verdict changed.
- **Winner: `best-basement-wall-sealer`** (102 impressions / 6 clicks, position 4.0; 9 search visitors in 16-29 Dec against 5 before).
- `GetUrlInfo` still has no crawl for `best-basement-crack-sealer`, `best-window-well-covers`, `drylok-review` and `best-moisture-absorber`. All four are live, indexable and linked, so the block is Bing's crawl, not the page. Judging of the 1 Dec pages starts tomorrow: treat an uncrawled page as unjudged, not as NOT WORKING.
- The sibling-link block (`src/data/niche.ts` `SERIES`) skipped the outside-drainage and flood pages from 25-28 Dec. They are in it now.
- The Frigidaire, Hisense, Midea and Liquid Rubber reviews no longer print product prices.
- `best-battery-powered-water-pump` still names the DEWALT DCE040; Amazon now sells the DCE050B. Check the older model's listing when that page is next edited.
- "sandbags" (1,822) is partly people looking for free local bags, so expect a low click rate. "transfer pump" (1,231) is partly fuel; "milwaukee transfer pump" (980) belongs to `best-battery-powered-water-pump`.
- Open terms with volume: "ge dehumidifier" 703, "aeocky dehumidifier" 590, "waykar dehumidifier" 576, "alorair dehumidifier" 553 (brand reviews on hold until the 8 Dec ones show data), "pool cover pump" 647, "drainage pipe" 585, "rigid foam insulation" 456, "sump pit" 444, "sump pump basin" 388, "phyn" 326, "radiant barrier" 325.

## 31 Dec 2026 update (30-day check of the 1 Dec pages)

- Bing data to 29 Dec: 484 impressions / 12 clicks in 16-29 Dec, against 481 / 14 for 2-15 Dec. Flat.
- **Winner: `best-basement-wall-sealer`** (102 impressions / 6 clicks, position 4.0; 8 search visitors in 17-30 Dec against 6 before).
- **The 10 pages of 1 Dec at 30 days:** only `mold-vs-mildew` has impressions (2). `GetUrlInfo` shows eight were first crawled between 13 and 30 Dec, so most have had 1 to 18 days in the index. `drylok-review` and `best-basement-crack-sealer` still have no crawl. Verdict: NOT WORKING YET, mostly late crawling. Improved once today: `drylok-review` (also retargeted to "drylok paint"), `best-crawl-space-dehumidifier`, `how-to-waterproof-a-basement-floor`. Do not retitle the first two before 14 Jan. Next check: 14 Jan.
- `egress-window-requirements` (7 Dec) had its first search visitor. One visit is not a trend.
- New page type today: inspection and cleanup tools (air scrubber, HEPA vacuum, thermal camera, borescope, sewer camera). Judge from 14 Jan before adding more tools (A5). "flir" and "teslong" searches are partly people looking for the brand's own site.
- DRYLOK is now sold by Sika (drylok.com redirects to it). Its coverage is 75 sq ft a gallon for coat one, 75-100 for coat two: 23-27 gallons for two coats on 1,000 sq ft. `best-basement-wall-sealer` said 18-24; corrected.
- AlorAir's HDi65S is a 55-pint unit (AHAM) with a pump, not 65 pints. Check that the 19.6 ft on `best-dehumidifier-with-pump` and `best-commercial-dehumidifier` is pump lift and not only hose length.
- Rigid foam: "foam board insulation" 1,295, "insulation board" 1,358 and "polyiso insulation" 890 have demand, but Amazon mostly lists small craft sheets. No page.
- Open terms with volume: "pool cover pump" 647, "drainage pipe" 585, "sump pit" 444, "weep holes" 477, "moisture barrier" 373, "damp proofing" 293, "dricore" 250, "drainage mat" 236, plus the held dehumidifier brands (GE 703, Waykar 576, AlorAir 553).

## 1 Jan 2027 update

- Bing data to 30 Dec: 495 impressions / 12 clicks in 17-30 Dec, against 491 / 16 for 3-16 Dec. 30 days: 1,038 / 30 against 1,210 / 17 in November. Flat over two weeks, and more clicks from fewer impressions over the month. No page verdict changed.
- **Winner: `best-basement-wall-sealer`** (102 impressions / 6 clicks, position 4.0; 8 search visitors in 18-31 Dec against 6 before). Deepened: wall-floor joint and Consumer Reports H3s. Title kept.
- `GetUrlInfo`: `drylok-review` was crawled for the first time today, one day after its rewrite. `best-basement-crack-sealer`, `best-window-well-covers` and `best-moisture-absorber` still have no crawl. Uncrawled means unjudged.
- **Brand terms are bigger than product-type terms.** "sikaflex" 2,947 and "kilz" 1,726 against "polyurethane sealant" 694 and "stain blocking primer" 27. Brand "which one do I need" reviews are also the format that earns clicks here. Judge both pages from 15 Jan before adding more sealant or primer brands (A5).
- `best-battery-powered-water-pump` had 3 of 6 picks out of stock, used only or an old model. Replaced. Its SEAFLO figures were for a different pump and were corrected. The Monday stock check should include the pump and water pages outside the basement category.
- The 19.6 ft on the AlorAir HDi65S is pump lift: the Amazon listing says "lifting distance". Checked, no change needed.
- Window well cover price bands were removed (owner's rule). Remaining dollar figures on niche roundups are running costs or contractor costs.
- Open terms with volume: "radon detector" 836 (owner's call, like the other radon terms), "floor squeegee" 445 (good Amazon stock), "air quality monitor" 440, "odor eliminator" 914, "drainage pipe" 585, "moisture barrier" 373, "pipe repair clamp" 201, "dricore" 250.

## 2 Jan 2027 update

- Bing data to 31 Dec: 497 impressions / 13 clicks in 18-31 Dec, against 492 / 14 for 4-17 Dec. 30 days: 1,047 / 30 against 1,163 / 17. Flat over two weeks. No page verdict changed.
- **Winner: `best-basement-wall-sealer`** (102 impressions / 6 clicks, position 4.0; 9 search visitors in 19 Dec-1 Jan against 6 before).
- `egress-window-requirements` had a Bing click for a Massachusetts query and one search visitor. `efflorescence-on-basement-walls` had one click on "what salts precipitate through wet cinder block basements". Both now answer those queries. Single clicks are not a trend.
- `GetUrlInfo`: `best-basement-crack-sealer`, `best-window-well-covers` and `best-moisture-absorber` still have no crawl.
- Three brand pages went up today (OdoBan, Wet & Forget, Great Stuff). With Sikaflex and KILZ that makes five "which one do I need" brand pages: judge them from 15 Jan before adding more (A5). Brand searches are partly people looking for the maker's own site.
- Great Stuff's household Window & Door can was AVAILABLE_DATE, so that page uses the Pro kit. Scarce stock on Monday's check: Wet & Forget Indoor B00FGIGTQU, Unger B000KKIMAU. Shops elsewhere mark SNOWPEELER 3003 discontinued: recheck B07VZ7654P.
- Use `search-report.mjs` with its output sent to a file: piping it to `head` stops it before it writes the JSON.
- Open terms with volume: "odor eliminator" 832 (beside the OdoBan page if it earns impressions), "zinsser primer" 640, "enzyme cleaner" 1,743 (mostly pets and drains), "weep holes" 429, "drainage pipe" 514, "air quality monitor" 391, "radon test kit" 880 (owner's call, like the other radon terms), "carbon monoxide detector" 7,300 and "weather stripping for doors" 1,688 (outside the niche: owner's call).

## Site positioning vs. what the data shows

`README.md` and `docs/bing-playbook.md` describe this site as a backup power site (owner decision, 19 Nov 2026),
with driveway, sealer, tool and other home-and-yard pages revived on 23 Nov because they still earn Bing clicks.
The data below says plainly where clicks come from: **driveway and sealer pages and tool-brand reviews.** No
backup-power page appears among the pages that earned Bing clicks between 29 May and 20 Nov. Most of that window
predates the backup-power pages, so this is not a verdict on them yet; judge them by rule A5. Changing the site's
positioning is the owner's call, not the daily run's.

## The state of the site

- Bing clicks are **falling**: 7-8 a week in October, 2-4 a week in November. Impressions about 200-340 a week.
- About 20 pages got a search visitor in the last 30 days. Pages on mowers, flooring, water heaters and back
  shavers earned nothing in that window.

## What brings the clicks (Bing clicks since May / Vercel search visitors, 30 days)

| Page | Bing clicks | Impr | Vercel visitors (30 d) |
|---|---:|---:|---:|
| `/latex-ite-driveway-sealer-review/` | 20 | 566 | 3 |
| `/how-long-for-driveway-sealer-to-dry/` | 14 | 474 | 15 |
| `/best-asphalt-driveway-sealer-reviews/` | 8 | 316 | 4 |
| `/best-redwood-sealer/` | 7 | 186 | 1 |
| `/tekton-tools-review/` | 5 | 251 | 0 |
| `/ryobi-tools-review/` | 5 | 217 | 2 |
| `/best-polymeric-sand-for-pavers/` | 4 | 108 | 4 |
| `/best-marble-sealer/` | 3 | 142 | 10 |
| `/how-to-remove-moss-from-asphalt-driveway/` | 3 | 56 | 3 |
| `/best-basement-wall-sealer/` | 3 | 28 | 3 |

## Double down

1. **Driveway sealer cluster** (half of all clicks): sealer brand reviews like Latex-ite (Drive-Maxx, Jetcoat,
   Gardner, Henry, Black Jack, SealMaster, Rust-Oleum EPOXYShield driveway), sealer how-long / when / what-
   temperature / rain questions, and "<brand A> vs <brand B> driveway sealer" when Bing shows the pair
   ("drivemaxx vs latexite" and "latexite ultrashield vs airport grade" both earned clicks).
   Live on main: `latex-ite-driveway-sealer-review`, `black-jack-vs-latex-ite-driveway-sealer`,
   `latex-ite-ultra-shield-vs-airport-grade`, `black-jack-drive-maxx-review`,
   `how-long-does-driveway-crack-filler-take-to-dry`.
2. **Stone and wood sealers by material** (marble, granite, redwood, teak, basement wall): next are quartzite,
   travertine, slate, limestone, cedar, ipe, concrete countertop follow-ups ("how often to seal granite").
3. **Tool brand "any good" reviews** (Tekton, Ryobi): Kobalt, Hart, Harbor Freight Icon, Craftsman, Hercules,
   Bauer, Gearwrench. Answer "are <brand> tools any good" in the first sentence.
4. **Paver / polymeric sand questions** (polymeric sand brands, how long to dry, haze removal). Live on main:
   `sika-fastfix-vs-gator-maxx-vs-techniseal`.

## Stop (do not repeat)

- **A1. Nothing off-topic.** No mowers, flooring, water heaters, shavers, lawn care or doors. The site earns
  clicks for sealers, coatings and tools; off-topic pages got 0 clicks and dilute the topic. (The old-codebase
  version of this rule also listed generators. On main, backup power is the owner's chosen focus, so this file
  does not ban it; apply A2 and A5 to backup-power pages like any other cluster.)
- **A2. No new "best <coating>" roundup without a Bing query.** `/best-garage-floor-epoxy/` had 117 impressions
  and 0 clicks; most of the 70+ "best" pages earn nothing.
- **A3. CTR before volume.** Rewrite the title and description (exact query first, answer with a number) for
  pages with 100+ impressions and CTR under 2%: `/best-garage-floor-epoxy/` (0%), `/best-granite-sealer/` (1.3%),
  `/ryobi-tools-review/` (2.3%), `/tekton-tools-review/` (2.0%). Latex-ite had 566 impressions but only 3 Vercel
  visitors in 30 days: keep its title matched to "latex-ite driveway sealer reviews".
  Done 27 Nov on main where the main version did not already lead with the query: garage floor epoxy, cinder
  block, Ryobi, Latex-ite. Tekton and granite already led with the query and an answer; left as they were.
  Re-check CTR after 14 days.
- **A4. Old metal-brake URLs** (`/products/...`, `/news/...`) still get Bing impressions. They answer 410 Gone
  from `legacy-routes.js` (added 27 Nov; they were 404 before). Never rebuild them.
- **A5. A format is proven only after 14 days and 5+ live pages**; don't clone a type off one click.
