# Daily publish log

One row per run (`.claude/skills/daily-publish/SKILL.md`). Newest first.

| Date | Bing (30 d) | Vercel search visitors (30 d) / top landings | Snippet rewrites | Pages written | Gates |
|---|---|---|---|---|---|
| 2026-11-28 | 89 impr, 1 click (CTR 1.1%; daily 0 until 23 Nov, then 9-32/day) | ~60; same top landings as 27 Nov | Site-wide Honest Reviewers structure: 37 roundup/review titles + H1s, 38 truth-first openings, list-first template, award in pick H3s, pillar / Before You Buy / Everything Else blocks, 20 in-body links (every article 3+ in), sitemap priority | none (structure run) | qa-content pass, build pass (422 pages, no broken links), audit:seo 0 failures, link-plan check pass |
| 2026-11-27 | 66 impr, 1 click (first impressions 23 Nov; query/page stats empty) | ~60; /best-wireless-home-theater-system 3, /epson-projector-review 3, /sonos-home-theater-review 3, /best-bookshelf-speakers-for-home-theater 2, /best-tower-speakers-for-home-theater 2 | best-wireless-home-theater-system (title + desc), epson-projector-review (title + desc), sonos-home-theater-review (title), best-bookshelf-speakers-for-home-theater (title + desc), best-tower-speakers-for-home-theater (desc) | projector-throw-distance-chart, tv-size-viewing-distance-chart, dolby-atmos-speaker-layout-chart, how-to-connect-projector-to-laptop, projector-screen-size-chart, is-polk-audio-good, soundbar-no-sound-hdmi-arc-earc, cyber-monday-soundbar-deals | build pass, check:links pass, qa-content pass, audit:seo no failures |

Setup run (not a regular daily run): created `docs/what-works.md`, `scripts/search-report.mjs`, this log and the
daily-publish skill; added Bing keyword research in `docs/keywords/`. Deferred to later runs: Costco guide,
Sonos surround cost page (cost/store formats kept on the double-down list).

## 2026-11-29

- **Data:** Bing keyword stats export for the "sound bar" cluster (`docs/keywords/bing-soundbar-keywords-2026-11-29.csv`, 21,077 impressions across 65 soundbar terms) and the Bing page traffic report (`docs/keywords/bing-page-traffic-2026-11-29.csv`). Only two pages earned clicks: `/best-tower-speakers-for-home-theater/` (3 impr, 1 click, pos 3.7) and `/gear/polk-monitor-xt60/` (3 impr, 1 click).
- **New page:** `/best-sound-bars-for-tv/` ("sound bars for tv" 1,679, "soundbar for tv" 702, "tv sound bars" 441, plus brand terms as H2s and table rows), built in the tower roundup format: count + year title and H1, truth-first opening, 8 award picks, How We Chose, Notable Mentions, buying sections, mistakes, FAQ, updates.
- **New products:** LG S70TY, Bose TV Speaker, Sonos Ray, Roku Streambar SE, TCL Q85H, with ASINs and images from the Creators API (3 pinned in `amazon-links.json` because "Remote Control" in their titles trips the accessory filter).
- **Links:** 8 in-body links into the new page (soundbar roundup, Bose/Sonos/Samsung reviews, TV roundup, ARC fix, Cyber Monday deals, viewing distance chart); link plan updated. 14 never-featured products (6 projectors incl. BenQ V5010i and JMGO N1S Ultimate, which have Bing impressions) now get contextual links from their roundups.
- **Format:** lifestyle roundup retitled to the count + year formula; Epson, Samsung and Yamaha reviews gained their "How We Ranked" section.
- **Gates:** build, link check, qa-content, audit:seo all clean.
