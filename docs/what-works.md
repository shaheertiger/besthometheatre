# What works on besthometheaterreview.com (rules for every new page)

Last updated: 2 Jan 2027. Read this before choosing or writing any page. **The STOP list overrides everything,
including the daily-publish skill's priority order.**

## Why these rules (the evidence)

This site has no winners of its own yet. Bing indexed it only this week: **66 impressions, 1 click** in 30 days
(first impressions 23 Nov 2026), and Bing's query and page stats are still empty. Vercel search visitors over
30 days: **about 60 in total**. Top search landing pages:

| Page | Search visitors (30 d) |
|---|---:|
| `/best-wireless-home-theater-system/` | 3 |
| `/epson-projector-review/` | 3 |
| `/sonos-home-theater-review/` | 3 |
| `/best-bookshelf-speakers-for-home-theater/` | 2 |
| `/best-tower-speakers-for-home-theater/` | 2 |
| a few `/gear/` pages | 1 each |

That is too little to prove anything. So, as the owner instructs for a site with no winners, this site follows
**what wins on the owner's other sites** (the portfolio playbook, 27 Nov 2026: Bing Webmaster API and Vercel search
landings for enthusiastreview.com, treadmillreviewsusa.com, best-proteinpowder.com and allmetalbrake.com), adapted
to home theater, plus measured Bing demand from the keyword research below.

Demand data: [`docs/keywords/bing-keyword-research-2026-11-27.md`](keywords/bing-keyword-research-2026-11-27.md)
(summary) and [`docs/keywords/bing-keywords-2026-11-27.json`](keywords/bing-keywords-2026-11-27.json) (555 on-topic
keywords, Bing impressions over 90 days, US). Latest refresh: [`docs/keywords/bing-keyword-research-2026-12-28.md`](keywords/bing-keyword-research-2026-12-28.md)
(27 Sep - 26 Dec 2026, wider seed list; previous: [21 Dec](keywords/bing-keyword-research-2026-12-21.md)). Refreshed weekly by the daily-publish skill (Mondays).

Replace a rule with the site's own data once a format has **14+ days and 5+ live pages** of evidence here
(see "Updating this file").

## Bing Playbook (28 Nov 2026, owner's portfolio rules; overrides older rules where they conflict)

Source: the owner's "Bing Playbook (Nov 28, 2026)". The rules that change how this site works:

- **Position first.** Top 3 gets the clicks; #6-10 gets ~2-3% CTR. Before writing anything new, work the #4-10 list
  from `npm run search:report`: answer-first opening, missing question H2s/FAQs worded like the query, more links from
  other pages **with the query as anchor**, real updates.
- **Weekly fix: at most 3 pages** (title, meta, first sentence, one H2 or FAQ, one internal link), page-one pages with
  no clicks first. **Never rewrite everything at once**, and leave earning pages alone. Log old/new and judge 14 days
  later (1-3 weeks for Bing to recrawl).
- **Literal match:** the exact search in title, H1, URL, meta and first 100 words. Slugs stay (no redirects on a
  ranking site); fix the other four in the weekly batches.
- **Titles:** `{N} Best {exact search} in 2026: {true hook}` or `{A} vs {B}: Which Is Better in 2026?`. Cost pages
  put the range in the title and meta. Never "Tested" without a lab record.
- **One page per topic, never per variant**; variants go in a table or H2. **No bare brand pages**: brand + intent
  (vs, cost, is it worth it, not working).
- **Numbered question H2s** from the long (4-7 word) queries; new pages get them from the start.
- **Publish in season**, 2-4 weeks before the peak, into a niche the site already wins.
- **Lookup tables** (charts) are Bing's best page type; give Copilot full, copyable tables.
- **Technical:** IndexNow only changed URLs on every deploy (done 29 Nov); no daily-quota bulk submission (done);
  content in server HTML; real lastmod; monthly Bing Site Scan; cache keyword lookups in the repo.
- **Measure honestly:** count Bing + DuckDuckGo + Yahoo + Ecosia referrers; single-digit days are noise; compare
  7-day totals and changed vs untouched pages.
- **Weekly routine:** save Bing query/page stats to `research/bing/YYYY-MM-DD/`; report top-3 entries/exits, the
  #4-10 list, top-5 queries under 10% CTR, new 4+ word queries; fix at most 3 pages; IndexNow those URLs only.

**29 Nov queue (literal match, question H2s, over-length roundups): done in one batch at the owner's request.** Next weekly fixes come from the #4-10 list in `npm run search:report`.

## Proven portfolio method: Honest Reviewers roundup formula (added 28 Nov 2026)

The owner's biggest site, thehonestreviewers.com, gets **about 20,000 search visitors in 30 days** (Vercel, search
referrers, 29 Oct - 28 Nov 2026) and **74,283 Bing impressions / 1,417 clicks in the week to 26 Nov** (Bing API). Its
traffic comes from "best X" buyer's guides on head terms Bing actually searches: `/best-home-generator-for-power-outages`
1,165 visitors, `/best-solar-power-bank` 872, `/best-water-filtration-system-for-home` 617, `/best-gas-water-heater`
477, plus cost pages (`/generac-generator-cost` 469). Its winners get **11.8-15.5% Bing CTR**. For comparison, this
site had ~60 search visitors and 89 Bing impressions in the same 30 days. So every roundup here now follows that formula:

- **Title:** `<N> Best <Bing head term> in 2026: <hook>`, 50-62 characters. The head term is the variant Bing
  searches ("best soundbars 2026" 625 and "best sound bars 2026" 865 impressions; "best surround sound systems 2026"
  361; "projector screen" 2,825), **not** the low-demand "... for home theater" form. The hook is the buyer's real
  deciding factor ("Which to Buy, Which to Skip", "Sized to Your Room, Not Hype", "Real Channels, Honest Watts").
  Never "Tested" (no testing claims here).
- **H1:** `The <N> Best <head term> in 2026`. The H1 is also the anchor text on every hub, card and sitemap link.
- **Description:** opens with the pick count and the one thing buyers get wrong (channels not watts, room size not
  wattage, gain not size), then the named top picks. Facts only from the page.
- **Order:** H1 → shortlist → TOC → Short Answer + picks table → **the full pick list** → specs → how we ranked →
  explainers. The winner puts the list first; `src/pages/[slug].astro` now renders that order for every roundup.
- **Slugs stay put** (no redirects); only the snippet, H1 and order change.

- **Opening paragraph:** the first lines lead with the one truth buyers get wrong (taken from the page's own
  "Common mistakes"), then "Here are the N ...". The winners' hero paragraphs do this ("The little solar panel on
  a power bank looks like free, endless power. It adds a few percent a day. Here is what actually keeps ...").
- **Pick headings:** the award sits inside the H3 ("Best Overall 1. SVS SB-2000 Pro"), as on the winner.
- **Brand reviews** use the same formula: `<N> Best <Brand> <products> in 2026: <hook>`, H1 to match.

### Link structure (same source, applied 28 Nov 2026)

Data: `src/data/link-plan.ts` (checked by `scripts/check-link-plan.mjs` in the build). Add every new page there.

- **Pillar:** every guide and brand review feeds one buyer's guide and shows a "Ready to buy?" box under its Short
  Answer (`PillarBox.astro`).
- **Before You Buy** (`BeforeYouBuy.astro`) above every FAQ: "Questions to settle first" (sizing, cost, setup
  guides) and "Other gear this setup needs" (companion roundups). Guides borrow their pillar's lists.
- **Everything Else About <topic>** (`ClusterLinks.astro`): a pillar reaches its whole cluster; a guide or review
  reaches its pillar and siblings.
- **In-body links:** every article has **3+ contextual links in** from other articles' copy (the Honest Reviewers
  push took pages with none from 103 to 2). Check with the inbound count before adding a page; give each new page
  3 in-body links from related pages in the same commit.
- **Sitemap priority:** home 1.0, roundups and hubs 0.9, guides and reviews 0.8, gear/compare/tools 0.6.

Applied 28 Nov 2026 to every roundup (29) and brand review (8): titles, H1s, descriptions where needed, openings.
Guides kept their 27 Nov query-first titles with no year (the enthusiastreview how-to rule). Check on 12 Dec 2026:
Bing CTR and Vercel search visitors per page against the 28 Nov baseline (89 impressions, 1 click, ~60 visitors
in 30 days).

New roundups follow the same formula, and only on a head term with Bing demand (`docs/keywords/` or
`GetKeywordStats`). A size, budget or brand variant of an existing guide goes in that guide as an H2, not a new page
(the Honest Reviewers lesson: 109 of 131 variant pages got zero Bing impressions).

## Formats that win (write these)

| Format | Portfolio proof | Home theater version | Template |
|---|---|---|---|
| **Cost question** | Treadmill cost page: #1 page, pos 2.2, 12% CTR; cost pages 5x site average | "how much does a home theater cost" (live), "how much does a <Sonos/Bose/Samsung> soundbar setup cost", "cost to install a home theater", "how much does a soundbar cost" | Price range in sentence 1, table by build/tier, what drives price, hidden costs, FAQ. Prices only from our `priceBand` data. |
| **Reference charts** | Enthusiast equivalents ~9.7 visitors/page (top type); treadmill speed and incline charts | Projector throw distance chart, screen size dimensions (100/120/125-inch), TV size vs viewing distance, Dolby Atmos layout (5.1 vs 7.1 vs 5.1.2 vs 7.1.4; what "9.2" means), receiver power vs speaker impedance, soundbar size per TV size, speaker wire gauge chart, subwoofer placement | Chart first, one H2 per row family answering "what is X", reverse lookup table, formula shown. |
| **Brand how-to / troubleshooting** | Enthusiast BIOS/RGB how-tos ~6/page; ProForm troubleshooting 59 visitors | Sonos/Bose/Samsung/Vizio soundbar not working, how to connect <brand> soundbar to TV, HDMI ARC/eARC no sound, how to connect a projector to a laptop/PC (31k impr), Epson projector setup/troubleshooting | "<Brand> <task/problem>": numbered steps, symptom → cause → fix table, brand setting names, when to call support. No year in the title. |
| **Brand trust "is <brand> good"** | Protein "is Elevation good"; allmetalbrake "is Tekton a good brand" | Is Polk / Klipsch / Bose / Denon / Vizio / Monoprice / Dayton / SVS good | Yes/no in sentence 1, our scores vs category average, ownership, where it falls short, vs main rival. |
| **Store guides** | Protein store guides ~2.4/page, best per-page type | Costco / Walmart (onn) / Best Buy home theater and soundbars | What the store stocks (cite its own pages), return/warranty terms from the store's policy page, best pick per need. |
| **Deals in season** | Treadmill Black Friday pages 5-6x average | Cyber Monday / Black Friday soundbar and home theater (Sonos 806, Bose 297 impr) | Dated; price targets from our `priceBand`, never live sale prices; "check current price"; retire (noindex or redirect) after the season. |
| **Attribute roundups** | Treadmill incline/no-subscription 1.4x | Only when the attribute is a real Bing query: short throw, mini/portable projector, wireless (4.6k impr) | One pick per need. |
| **Budget brand pages** | Treadmill LifeSmart/WellFit beat premium | onn, Vizio, Monoprice, Dayton, Micca, Sony budget | Cheap brands people ask about. |

## Double-down list (next pages, in order)

Written 27 Nov 2026 (do not repeat): projector throw distance chart, TV size viewing distance chart, Dolby Atmos
explained + layout chart, how to connect a projector to a laptop, projector screen size chart, is Polk Audio good,
soundbar no sound (ARC/eARC), Cyber Monday soundbar deals. Already live: how much does a home theater cost.
Written 4 Dec 2026 (do not repeat): is Klipsch good, is Denon a good brand, is a Vizio soundbar good, soundbar size
chart, how much does a soundbar cost.
Written 5 Dec 2026 (do not repeat): Vizio soundbar not working, how much does a Sonos surround system cost, is Bose
worth it, speaker wire gauge chart, is Panamax a good brand.
Written 8 Dec 2026 (do not repeat): Epson projector not working, Bose soundbar not working, Samsung soundbar not
working, is Sonos worth it, is SVS a good brand; second run: receiver power vs speaker impedance chart, subwoofer
placement guide, HDMI port not working.
Written 9 Dec 2026 (do not repeat): how to connect a Sonos Arc to a TV, Sonos soundbar not working (incl. reset),
how to set up a Sonos Amp, acoustic panel placement (chart), Best Buy sound bars (store guide).
Written 10 Dec 2026 (do not repeat): what is HDMI ARC (ARC vs eARC chart), TV size chart (dimensions), how to
connect a soundbar to a TV, Costco sound bars (store guide), surround sound speakers not working.
Written 11 Dec 2026 (do not repeat): LG soundbar not working, Roku soundbar not working, is Yamaha a good brand,
Walmart sound bars (store guide). Short throw stays inside the laser roundup and throw chart (no separate page).
Written 12 Dec 2026 (do not repeat): how to set up a Sonos Port, how to set up Sonos surround sound (rears + sub),
how much does a projector cost, how much does a receiver cost. Sonos review got a tier chart (position fix).
Written 13 Dec 2026 (do not repeat): how much does a subwoofer cost, subwoofer size chart, how much does a projector
screen cost, stereo receiver vs AV receiver (concept chart), how to set up a Denon receiver.
Written 14 Dec 2026 (do not repeat): how to use Epson iProjection, how to update a Bose soundbar, Sonos app for PC
(web + desktop), how to test surround sound speakers, is an LG soundbar good. From the 14 Dec keyword refresh: JBL
soundbar (~850) is the next brand-trust candidate; "how to measure tv size" and "speaker wire connectors" belong as
H2s in the existing TV size and wire gauge charts, not new pages.
Written 15 Dec 2026 (do not repeat): is a Samsung soundbar good, is a JBL soundbar good, Bose Solo Soundbar 2 setup,
speaker stand height chart, best projector settings.
Written 16 Dec 2026 (do not repeat): best mini projector (attribute roundup covering portable, outdoor and Nebula
as H2s), is XGIMI a good brand, is a Sony soundbar good, is Onkyo a good brand (Pioneer as an H2), is a TCL soundbar good.
Written 17 Dec 2026 (do not repeat): is BenQ a good projector brand, is Optoma a good projector brand, is a Hisense
soundbar good, what is an AV receiver (concept chart), amplifier types chart (Class A/AB/D, power vs integrated).
Written 18 Dec 2026 (do not repeat): is AWOL Vision a good projector brand, is Valerion a good projector brand, is REL a
good subwoofer brand, what is a subwoofer (concept chart incl. subwoofer test), is the Sonos Sub worth it (Sub 4 vs Sub Mini as an H2).
Written 19 Dec 2026 (do not repeat): is the Sonos Arc Ultra worth it (Arc vs Arc Ultra as an H2), is the Sonos Beam worth it
(Beam Ultra and Ray as H2s), is the Sonos Era 100 worth it (Era 300 and Era 100 SL as H2s), Bose soundbar comparison chart
(Solo 2, TV Speaker, Smart, Smart Ultra; older 700/900/600 as an H2), is a Klipsch subwoofer good.
Written 20 Dec 2026 (do not repeat): Sonos speaker comparison chart (Move 2, Roam 2, Sonos Play, Five, legacy Play/One as an H2),
Denon receiver comparison chart (X3800H vs Cinema 60 as an H2), Epson projector comparison chart (LS11000 laser/dynamic contrast as an H2),
Yamaha receiver comparison chart (stereo receivers as a second chart), is a Klipsch soundbar good (Flexus lineup; The Fives as an H2).
Written 21 Dec 2026 (do not repeat): is Marantz good, Marantz receiver comparison chart (stereo models as a second chart), Klipsch speaker
comparison chart (Reference, RP, Heritage incl. Rebellion, powered Fives/Sevens/Nines), Polk speaker comparison chart (Monitor XT, Signature Elite,
Reserve, T-Series; RC80i 8 ohm vs 70V as an H2), SVS subwoofer comparison chart (Prime and Ultra Evolution speakers as a second chart).
From the 21 Dec keyword refresh: Hisense AX5140Q/AX700, "what is
arc", throw calculator and TV dimensions belong as H2s/FAQs in existing pages.
Written 22 Dec 2026 (do not repeat): GE universal remote codes (CL3-CL6; Onn, Samsung TV and projector codes as H2s), RCA universal remote codes
(4- and 5-digit), wireless HDMI transmitter and receiver (chart + setup), is Emotiva good (vs Outlaw/Monolith as an H2), is the Bose Lifestyle Ultra
worth it (soundbar, speaker and sub on one page). Next candidates: projector ceiling mount how-to ("ceiling projector" 539; needs lens offsets from
the makers' manuals), is Ultimea good (329). GE and RCA codes are two pages because the code libraries are separate; do not add one per TV brand.
Written 23 Dec 2026 (do not repeat): projector ceiling mount height (offset, drop and screw charts), Hsu vs RSL vs Rythmik subwoofer chart (one page for
the three brands; no single-brand pages), is Ultimea good, Dolby Atmos for PC (setup, missing option, test), is a ViewSonic projector good. Next candidates:
McIntosh amplifier (361), Vankyo projector (501, only once a maker spec page can be read). Sonos S1/S2 stays inside the Sonos app and speaker chart pages.
Written 24 Dec 2026 (do not repeat): is KEF good, KEF speaker comparison chart (Q, R, LS50, powered, XIO, subs), is Edifier good (R1280 letter codes, TV and
T5s sub as H2s), is Dayton Audio good (CS800/1000/1200, B65, T65), whole house surge protector vs power strip (Type 1/2/3, VPR vs joules, power conditioner and
UPS as H2s; no separate power-conditioner page). Brand seeds missed by the 21 Dec refresh and found today; add them to the Monday seed list: kef, edifier,
paradigm speakers (1,295), focal speakers (985), definitive technology (949), bowers and wilkins (3,297, partly headphones), furman (1,352), sofabaton x2 (580).
Written 25 Dec 2026 (do not repeat): is Hisense a good TV brand, is TCL a good TV brand, HDMI cable types chart (versions, long runs, connectors and
adapters as H2s; no separate "best HDMI cable" or USB-C to HDMI page), is SofaBaton worth it (X2 vs X1S vs U3 on one page), is Paradigm good (no score). TV brand
questions were missing from the weekly seed list; add to the Monday seeds: hisense tv, tcl tv, is <brand> a good tv, hdmi cable, sofabaton.
Next candidates: is Definitive Technology good, is Focal good, is Bowers & Wilkins good, is Wharfedale good (712), is Furman good, is ELAC good (702).
Written 26 Dec 2026 (do not repeat): is ELAC good (Debut 2.0 vs 3.0 as an H2), is Bowers & Wilkins good (600/700/800 on one page), is Definitive Technology good
(Dymension and Descend on one page), is the Nakamichi Dragon worth it (Shockwafe as an H2), VESA mount size chart (TV wall mount height, screws and mount types as H2s; no
separate TV mounting page). Still unwritten and now paused with the format (see STOP): is Focal good (985), is Wharfedale good (712 + 579; its site blocks reading), is Furman good (401).
Written 27 Dec 2026 (do not repeat): Sony soundbar not working, JBL soundbar not working, Logitech Harmony remote not working (software, sync, supported models),
how to turn on HDMI-CEC (all TV brands on one page; no Anynet+ or SIMPLINK pages), how to connect a Bluetooth speaker to a TV (all brands on one page). Next fix/how-to
candidates: onn soundbar not working (onn soundbar 376), TCL soundbar not working (408), Hisense soundbar not working. Banana plugs (742) belong in the wire gauge chart.
Written 28 Dec 2026 (do not repeat): Denon receiver not working, subwoofer not working (no sound, hum, no power; all brands on one page), TCL soundbar not working,
HDMI splitter vs switch (audio extractors as H2s; no separate switch, splitter or extractor page), how to connect RCA to HDMI (HDMI to RCA as an H2). Next fix/how-to candidates:
Onkyo receiver not working ("onkyo receivers" 1,277), how to add Bluetooth to a receiver ("bluetooth audio receiver" 1,615, partly a Windows app), Yamaha receiver not working,
Hisense soundbar not working (230). onn soundbar (400) only once a maker manual can be read.
Written 29 Dec 2026 (do not repeat): Onkyo receiver not working, Yamaha receiver not working, Hisense soundbar not working (reset differs by model), BenQ projector not working
(full light code table), how to add Bluetooth to a receiver (Wi-Fi streamers and transmitters as H2s; no separate transmitter page). Next fix/how-to candidates: XGIMI projector not
working ("xgimi projector" 786), Optoma projector not working (581), Marantz receiver not working ("marantz receivers" 870; only if its steps differ from the Denon page), Sony receiver
not working (277), and "input source hdmi" / "hdmi input settings" (2,821 / 632, partly PC searches). Check that a maker manual can be read before picking.
Written 30 Dec 2026 (do not repeat): Optoma projector not working, XGIMI projector not working, Sony receiver not working (AV receivers; the soundbar page is separate), Edifier speakers not
working, Polk soundbar not working (sub pairing and reset by model). Next fix/how-to candidates: Nebula projector not working ("nebula projector" 388), Klipsch powered speakers or Flexus not
working (beside /klipsch-home-theater-review, the #1 Bing-family landing of the week; "klipsch soundbar" itself is only 12), Marantz receiver not working (only if its steps differ from Denon's), ViewSonic
projector not working. "optical audio cable" (325) belongs as an H2 in the HDMI cable chart or the soundbar connection guide. Do not pick JVC, Philips or Insignia soundbars (6 / 77 / 0).
Written 31 Dec 2026 (do not repeat): Klipsch speakers not working (The Fives, Flexus bars, SUB 100, plus a passive section; no separate Flexus or Fives page), Hisense TV not working, TCL TV not working,
Sony TV not working, how to set up Dirac Live (license rules, mic, errors; no separate "Dirac vs Audyssey", Bass Control or ART page). TV brand terms are far bigger than soundbar ones (TCL TV 6,580, Vizio TV 6,726), but only do a TV brand
we score, so Vizio TV is out. Next fix/how-to candidates: Samsung TV and LG TV not working (check demand and that maker manuals can be read), Nebula projector not working (388), ViewSonic projector not working (275), Marantz receiver not
working ("marantz receivers" 870; only if its steps differ from Denon's), Emotiva or Outlaw amplifier not working ("emotiva" 3,879, "outlaw audio" 539). TV remote pairing belongs as an H2 in each TV page.
Written 1 Jan 2027 (do not repeat): Roku remote not working (simple, voice and rechargeable on one page; no separate pairing or reset page), Samsung TV not working, LG TV not working, KEF speakers not working (LS50 Wireless II light
chart; LSX II, LS60 and passive KEFs on the same page), how to use Room EQ Wizard (UMIK-1 setup and room-mode table on the same page; no separate UMIK-1 page). Next fix/how-to candidates: Roku TV not working ("roku tv" 25,826; only if the steps differ
from the TCL page), HEOS app not working ("heos app" 589, "heos" 566), Emotiva amplifier not working ("emotiva" 3,879), Nebula projector not working (388), ViewSonic projector not working (275), Marantz receiver not working ("marantz" 3,568; only if its
steps differ from Denon's). Samsung and LG TV remotes stay as H2s in their TV pages.
Written 2 Jan 2027 (do not repeat): Firestick / Fire TV remote not working (three resets by model, light codes), Apple TV remote not working, screen mirroring to a TV (iPhone, Android, Windows, Roku on one page; no
separate AirPlay, Smart View, Miracast or cast pages), how to connect a laptop to a TV (Windows and Mac, cable and wireless; no separate MacBook or PC page), how to clean a TV screen (all brands and OLED on one page). Next fix/how-to candidates: HEOS app
not working ("heos app" 589, "heos" 566), Bose app not working ("bose app" 5,051, "bose music app" 638; check that it is not already covered by the Bose updater page), Emotiva amplifier not working (3,879), Google TV remote not working ("google tv remote" 423),
Nebula (388) and ViewSonic (275) projector not working. "onn universal remote codes" (138) belongs on the GE codes page.
**From 27 Dec, pick brand fix and how-to pages first** (the only guide format earning Bing-family visitors), from live queries such as "the bass box on my lg soundbar is not working",
"connect jvc soundbar to braun tv", "roku soundbar interrupt isn't available", then position work on the earning roundups and gear pages.
**Do not type numbers into section headings:** the template already numbers every H2, so "1. ..." shows as "2. 1. ..." on the page.

Next, biggest measured demand first:

1. **Brand trust:** is Klipsch good (4.8k), is Bose worth it (6.7k bose speakers), is Denon a good receiver brand (3.6k), is Sonos worth it (4.0k), is Vizio soundbar good (1.6k), is SVS good (1.5k), onn soundbar (Walmart).
2. **Troubleshooting / how-to:** Bose soundbar not working, Samsung soundbar no sound, Vizio soundbar not working, how to connect a Sonos Arc to a TV, how to reset a Sonos soundbar, Epson projector setup and troubleshooting, HDMI port not working.
3. **Charts:** soundbar size chart (what size soundbar for a 55/65/75-inch TV), receiver power vs speaker impedance, speaker wire gauge chart, acoustic panel placement, subwoofer placement.
4. **Cost:** how much does a soundbar cost, how much does a Sonos surround system cost, cost to install a home theater (only with a citable source for labour rates).
5. **Store guides:** Costco home theater and soundbars (cite costco.com return/warranty pages), Walmart onn, Best Buy.
6. **Deals:** Sonos and Bose Black Friday / Cyber Monday (seasonal; retire after December).

## STOP (do not write, whatever the data step suggests)

- **PAUSED from 27 Dec 2026 (site data): new brand-trust pages ("is <brand> good", "is <product> worth it") and new reference charts.** Pages live 14+ days, Bing-family
  visitors since 27 Nov: brand trust **0 on 9 pages** (2 Bing impressions, 0 clicks), charts **0 on 11 pages** (7 impressions, 0 clicks); site average 0.34 per page. Fix and
  how-to pages of the same age got 6 on 16, so age alone does not explain it. Keep and link the live ones. Lift the pause if a re-check on **9 Jan 2027** shows them at half the
  site average or better, or if the owner says so.

- **No combinatorial "best X for Y" floods** (enthusiast "best GPU for <CPU>": 31 pages, 2 visitors; protein's
  1,800 templated pages tanked Google). An attribute roundup needs the exact attribute in Bing queries.
- **No guessed vs pages.** A `/compare/a-vs-b/` page only when that exact pair appears in Bing queries.
- **No broad "best <category>" pages** without a narrow angle; the site already has its head-term roundups. Improve those
  with the Honest Reviewers formula above instead of adding near-duplicates.
- **No premium single-model pages** without a search for that model.
- **No testing claims.** Never write "we tested", "hands-on", "in our lab", "we measured", "we listened" unless the
  product JSON has a real `tested` record (none do as of 27 Nov 2026). Write "on paper", "the spec sheet says",
  "owners report". `scripts/qa-content.mjs` flags the common phrases.
- **No invented prices or facts.** Prices come only from `priceBand` in our product data, never a live sale price.
  Store, warranty and policy facts only from the store's or maker's own page. If unsure, leave it out.
- **No off-topic pages** (allmetalbrake mowers/flooring: 0 visitors). Ignore keyword noise: Polk County, Yamaha
  motorcycles, laptop/phone screen sizes, app/login queries.
- **No more than ~10 new indexable URLs a day.**

## Snippet rules (CTR), every page

- **Title:** the exact searched phrase first, then a concrete promise or number; 50-62 characters. A year only on
  buying guides, brand pages, cost and deals, never on how-tos and fixes.
- **Description:** 140-158 characters; the answer itself with a specific number or name in the first clause
  (`npm run audit:seo` checks for a digit before the first `.`, `:` or `;`).
- **H1 matches the query; the first paragraph and the "<H1>: The Short Answer" box answer it.**
- **Rewrite before expanding:** a page with impressions and CTR under 2% gets a title/description rewrite (max 2 per
  daily run, then wait 7 days) before new siblings are written.

## Process rules

- Every run starts from today's Bing API (`apikey`) and Vercel numbers (`.claude/skills/daily-publish/SKILL.md`).
- Every new page links its **pillar plus 2+ siblings** (in `related` and in the body), and the pillar and siblings
  get a reciprocal link back.
- Gates before push: `npm run build` (includes the link check), `npm run check:links`, `node scripts/qa-content.mjs`,
  `npm run audit:seo` (no new rows in the failure lists).
- Log every run in `docs/daily-log.md`.

## Updating this file

A format is **proven** on this site after **14 days and 5+ live pages** of that format. Then compare its
search visitors per page (Vercel) and CTR (Bing) with the site average:

- At or above average: mark it proven here with the numbers and keep writing it.
- Clearly below average (under half) with impressions: move it to STOP with the numbers.
- No impressions yet: leave the playbook rule in place and check again in 7 days.

Write the date and the numbers next to every change.

## Change log

| Date | Change |
|---|---|
| 2027-01-02 | No rule changed. Bing page stats are still those of 28 Dec (136 pages), so there is no new evidence by format; the brand-trust and chart pause and its 9 Jan re-check stand. Observed: Bing 1,692 impr / 53 clicks (30 d), 502 / 18 (7 d, CTR 3.6%); Bing-family visitors 234 (30 d), 88 (7 d, was 82). No link push was due for judging today; the next is /best-wireless-home-theater-system/ on 4 Jan. **Demand lesson:** device-to-TV how-tos have exact-match demand that the brand fix phrases lack ("how to connect laptop to tv" 1,228, "how to cast to tv" 1,809, "how to clean a tv screen" 518, "firestick remote not working" 433); add fire tv, apple tv, screen mirroring and tv how-to seeds to the Monday refresh. These are broader than our speaker and receiver earners, so if they have no Bing impressions at 14 days, go back to gear-brand fixes. Judge today's five on 16 Jan. |
| 2027-01-01 | No rule changed. Bing page stats are still those of 28 Dec (136 pages), so there is no new evidence by format; the brand-trust and chart pause and its 9 Jan re-check stand. Observed: Bing 1,623 impr / 51 clicks (30 d), 476 / 16 (7 d, CTR 3.4%); Bing-family visitors 226 (30 d), 82 (7 d, was 67). **Judged the 18 Dec link push on /best-popcorn-machine-for-home-theater/ (3 -> 8 linking articles):** 7 impr / 0 clicks / #3.3 then, 7 / 0 / #2.7 now, with no Bing-family landing among the top 60 pages of the last 7 days. Position is slightly better, but with no more impressions: the page lacks demand, not rank. Use link pushes on pages with 10+ impressions. **Demand lesson:** remote faults are searched by name ("roku remote not working" 1,272, "samsung tv remote not working" 241) while most "<brand> TV/soundbar not working" phrases return 0, so check the remote phrase when picking a brand fix page. Judge today's five on 15 Jan. |
| 2026-12-31 | No rule changed. Bing page stats are still those of 28 Dec (136 pages), so there is no new evidence by format; the brand-trust and chart pause and its 9 Jan re-check stand. Observed: Bing 1,549 impr / 48 clicks (30 d), 436 / 13 (7 d, CTR 3.0%); Bing-family visitors 213 (30 d), 67 (7 d, was 65). **Judged the 17 Dec link push on /klipsch-home-theater-review/ (9 -> 17 linking articles, anchor "best Klipsch speakers", no copy change):** 6 impr / 0 clicks / #6 then, 30 / 2 / #5.1 now, and it is the top Bing-family landing of the last 7 days (6 visitors). Clicks and position improved, though the whole site grew too (760 -> 1,549 impr), so part of the gain is not from the links. Keep link pushes as the first tool for pages at #4-10. **Data lesson:** button steps differ inside one product line (the Flexus Core 300 pairs Bluetooth with a different button from the Core 100 and 200), so check each model's own manual. Judge today's five on 14 Jan. |
| 2026-12-30 | No rule changed. Bing page stats are still those of 28 Dec (136 pages), so there is no new evidence by format; the brand-trust and chart pause and its 9 Jan re-check stand. Newest day (28 Dec) was the best yet: 97 impr, 5 clicks. Observed: Bing 1,519 impr / 47 clicks (30 d), 439 / 12 (7 d, CTR 2.7%); Bing-family visitors 210 (30 d), 65 (7 d, was 61). No link push was due for judging today; the Klipsch review push is due 31 Dec. **Data lesson:** text pulled from a PDF can turn button icons into wrong characters (Polk's moon button came out as "3"), so look at the page image before writing any button step. Judge today's five and the Dangbei N2 mini fix on 13 Jan. |
| 2026-12-29 | No rule changed. Bing page stats are the same as yesterday (136 pages), so there is no new evidence by format; the brand-trust and chart pause and its 9 Jan re-check stand. Newest day (27 Dec) was the best yet: 88 impr, 3 clicks. Observed: Bing 1,442 impr / 42 clicks (30 d), 425 / 7 (7 d, CTR 1.6%); Bing-family visitors 203 (30 d), 61 (7 d, was 60). No link push was due for judging today. **Data lesson:** reading the maker's own quick start guide showed our Hisense AX5120G page was wrong about its rear speakers; check maker manuals, not only store listings, for what is in the box. Judge today's five and the Onkyo TX-NR5100 link push on 12 Jan. |
| 2026-12-28 | No rule changed. Bing page stats moved (136 pages, was 123 on 21 Dec) and point the same way as the 26 Dec rule: fix/how-to guides now show 30 impr and 3 clicks over 7 pages (first clicks for Roku soundbar and surround speakers not working), charts 14 impr and 0 clicks over 3, brand trust 2 impr and 0 clicks over 1. The pause stays; the re-check is still 9 Jan. Judged the 14 Dec link push: /compare/denon-avr-x1800h-vs-yamaha-rx-v6a/ (1 -> 6 linking articles) went from 3 impr at #7 to 6 impr at #6, still 0 clicks: a slight move, not a win. Observed: Bing 1,375 impr / 40 clicks (30 d), 410 / 7 (7 d; CTR 1.7%, down from 2.4%, on single-digit clicks); Bing-family visitors 195 (30 d), 60 (7 d). Judge today's five and the Bose position fix on 11 Jan. |
| 2026-12-27 | No rule changed. First run under the 26 Dec pause: five fix/how-to pages, no brand trust or charts. Fix/how-to guides had 5 search landings in the last 7 d (Roku soundbar 2, surround speakers not working, Sonos Arc to TV, Sonos surround setup 1 each), in line with putting them first. Observed: Bing 1,330 impr / 40 clicks (30 d), 424 / 10 (7 d); Bing-family visitors 187 (30 d), 55 (7 d, was 50 yesterday). Page stats still frozen at 21 Dec. Judge today's five on 10 Jan 2027; the brand-trust and chart re-check stays 9 Jan. |
| 2026-12-26 | **Rule change, from the scheduled re-check.** Guides live 14+ days, Bing-family visitors since 27 Nov (Vercel) and Bing page stats: fix/how-to 16 pages, 6 visitors (0.38 a page), 1 click; brand trust 9 pages, 0 visitors, 2 impr; charts 11 pages, 0 visitors, 7 impr; cost 5 pages, 0 visitors, 4 impr (its landings all came from Google). Site average 181 / 535 = 0.34. By "Updating this file": **fix/how-to is at the site average, so it leads the list**; brand trust and charts are under half with impressions, so new ones are **paused from 27 Dec** (see STOP). Caveats: the counts are tiny and Bing page stats have not moved since 21 Dec, so this is a pause with a re-check on 9 Jan, not a verdict. Today's five were picked and written before this check and are in the two paused formats; they are the last until the re-check. Cost stays (5 pages, re-check 9 Jan). Judged the 12 Dec Sonos fix: /sonos-home-theater-review/ went from 8 impr at #4.5 with 0 clicks to 22 impr, 1 click at #3.7, with 6 Bing-family visitors in 30 d: a small gain, keep. Observed: Bing 1,285 impr / 39 clicks (30 d), 418 / 10 (7 d); newest day 24 Dec 52 / 0; Bing-family visitors 181 (30 d), 50 (7 d). |
| 2026-12-25 | 25 Dec guide checkpoint: **no rule changed.** The trigger to stop new guides was "still no Bing impressions"; nine guides now have some (25 impr, 1 click together, page stats of 21 Dec), so it is not met. That is still only 5% of the 510 page impressions, from most of the site's articles, so roundups, brand reviews and gear pages remain the earners. Judged the 11 Dec link push: /best-surge-protector-for-home-theater/ (9 -> 23, now 29 linking articles) went from 3 to 6 search visitors in 30 d, but Bing still shows it at #7 with 2 impr and 0 clicks, and it had no Bing-family landing in the last 7 d. Reading: no ranking gain after 14 days, the same as the other pushes judged so far. Observed: Bing 1,258 impr / 39 clicks (30 d), 424 / 13 (7 d); 22 Dec was the best impressions day yet (83) but had 0 clicks; Bing-family search visitors 176 (30 d), 48 (7 d, was 57 yesterday; the holiday week). Charts and brand trust keep the 26 Dec re-check. |
| 2026-12-24 | No rule changed. Judged the 10 Dec link push: /best-budget-home-theater-system/ (3 -> 12 linking articles) is at 9 impr, #4.4, 0 clicks in Bing 30 d (baseline #5, 0 clicks; 8 impr at #4.9 on 17 Dec) with 4 Bing-family visitors in 30 d. Reading: position slightly better, still no Bing-reported click, too thin to call a win. Bing page stats unchanged since 21 Dec (123 pages). Observed: Bing 1,133 impr / 38 clicks (30 d); newest day 21 Dec 73 impr / 3 clicks; Bing-family search visitors 178 (30 d), 57 (7 d). Demand finding: speaker brands were missing from the weekly seed list (KEF 2,331 + 1,803, Edifier 2,121 + 1,334), although KEF and Dayton gear pages already earn landings, so today's pages sit on them. Formatting finding: numbered section headings double up with the template's own H2 numbers; today's pages leave them out, older guides still show it. |
| 2026-12-23 | No rule changed; one reading corrected. **/best-projector-for-home-theater/ is not a Bing winner:** all 13 of its search visitors in 30 d came from google.com and none from Bing, DuckDuckGo, Yahoo or Ecosia (Bing itself shows 5 impr, #4, 0 clicks). Earlier rows called it the #1 landing because Google visits were counted, and the "6 -> 13 visitors" result of its 8 Dec link push was Google too. From now on rank landings by Bing-family referrers only. On that count the earners are /best-tower-speakers-for-home-theater/ (8), then /best-budget-subwoofer-for-home-theater/, /best-surge-protector-for-home-theater/, /bose-home-theater-review/, /gear/dayton-classic-cs1200/ and /gear/vizio-soundbar-se-sv210y/ (6 each), so favour speakers, subwoofers, power and soundbars over more projector pages. 9 Dec Sonos cluster at 14 days: still too thin to judge (1 Bing-family visitor in 30 d, on the Arc-to-TV page; no Bing page rows). Bing reported no new day since 20 Dec, so guides keep the 25/26 Dec checkpoints. |
| 2026-12-22 | No rule changed. Judged the 8 Dec link pushes: /best-tower-speakers-for-home-theater/ (4 -> 15 linking articles, now 19) went from 20 impr / 3 clicks / #5 to 62 / 4 / #5 in Bing 30 d; /best-projector-for-home-theater/ (12 -> 15, now 29) went from 6 to 13 search visitors in 30 d and stays the #1 landing. Reading: exact-anchor links came with 3x the impressions but no better position and one more click, on tiny numbers and while the whole site grew (333 -> 1,069 impr), so keep doing them but do not credit them with rankings yet; the other pushes keep their judge dates (25, 26, 28, 31 Dec, 1, 4, 5 Jan). Observed: Bing 1,069 impr / 35 clicks (30 d), 365 / 14 (7 d, CTR 3.8%), best day yet 74 impr (20 Dec); Bing-family search visitors 164 (30 d), 54 (7 d). Page stats unchanged since 21 Dec, so guides keep the 25/26 Dec checkpoints. New sub-format on trial: remote code lookup tables taken from the makers' own code lists. |
| 2026-11-27 | Created from the portfolio playbook, the site's first Vercel/Bing numbers and the Bing keyword research. |
| 2026-11-29 | Added the Bing Playbook rules (weekly 3-page fixes, literal match, question H2s, changed-URL IndexNow, no bulk submission, research/bing/ snapshots). |
| 2026-11-29 | Removed the "Not tested hands-on." disclosure line at the owner's request; the existing disclosure text stays. |
| 2026-11-29 | First clicks on this site (Bing page report): `/best-tower-speakers-for-home-theater/` 1 click from 3 impressions (pos 3.7) and `/gear/polk-monitor-xt60/` 1 of 3. The tower roundup is the reference layout for every roundup; `/best-sound-bars-for-tv/` built on it. Too little data to call proven (rule: 14 days, 5+ pages). |
| 2026-12-04 | No format has 14 days and 5+ live pages yet (the 27 Nov guides are 7 days old), so no rule changed. Observed: Bing 229 impr / 6 clicks (30 d); search landings are spread thin (top page 3-4 visitors), led by `/best-tower-speakers-for-home-theater/` and `/gear/vizio-soundbar-se-sv210y/`. Wrote the next 5 double-down pages next to those earners (brand trust x3, chart, cost). Re-check the 27 Nov formats on 11 Dec. |
| 2026-12-05 | No rule changed: no format has 14 days and 5+ live pages yet (27 Nov guides are 8 days old; re-check 11 Dec). Observed: `/best-projector-for-home-theater/` became the top search landing (6 visitors, all since 28 Nov), ahead of `/gear/vizio-soundbar-se-sv210y/` (5). Next runs should put projector pages next to it (Epson setup/troubleshooting, double-down item 2) and give it more exact-anchor in-body links. |
| 2026-12-08 | No rule changed: no format has 14 days and 5+ live pages yet (27 Nov guides are 11 days old; re-check 11 Dec). Observed: Bing 333 impr / 9 clicks (30 d), 147 / 4 (7 d); `/best-tower-speakers-for-home-theater/` is the one page with real Bing CTR (20 impr, 3 clicks, 15%, pos 5); `/best-projector-for-home-theater/` stays the #1 search landing (6). Following the owner's THR study (topic demand + inbound links decide), today's pages sit next to those earners and every new page has 4-5 in-paragraph links in with the exact query as anchor. Next: give the tower and projector roundups more exact-anchor in-body links before writing new siblings. |
| 2026-12-08 (2nd run) | No rule changed (no format has 14 days and 5+ live pages; re-check 11 Dec). Applied the THR study's link finding to this site's two earners: `/best-tower-speakers-for-home-theater/` now has 15 in-body linking articles (was 4) and `/best-projector-for-home-theater/` 15 (was 12), anchors = exact query. Judge on 22 Dec against today's baseline (tower page 20 impr / 3 clicks / pos 5 in 30 d; projector page 6 search visitors in 7 d). |
| 2026-12-09 | No rule changed: no format has 14 days and 5+ live pages yet (27 Nov guides are 12 days old; re-check 11 Dec). Observed: Bing 404 impr / 10 clicks (30 d), 200 / 5 (7 d); `/best-projector-for-home-theater/` still the #1 search landing (5 of ~58 search visitors in 7 d). Built a Sonos cluster (Arc hookup, not working/reset, Amp setup) around `/sonos-home-theater-review/` (#4.5, no clicks) and `/is-sonos-worth-it/`, the first store guide (Best Buy), and the acoustic panel chart; each new page has 3-6 in-body links in with the query as anchor. Judge on 23 Dec. |
| 2026-12-10 | No rule changed: no format has 14 days and 5+ live pages yet (27 Nov guides are 13 days old; re-check 11 Dec). Observed: Bing 445 impr / 12 clicks (30 d), 216 / 6 (7 d); `/best-projector-for-home-theater/` still the #1 search landing (7 in 30 d). THR step (d) applied before new pages: `/best-budget-home-theater-system/` (#5, 0 clicks) went from 3 to 12 exact-anchor in-body links; judge on 24 Dec. New pages chosen by the biggest measured Bing demand left in winning formats (HDMI ARC, TV sizes, connect soundbar to TV, speakers not working) plus the Costco store guide. |
| 2026-12-11 | 14-day re-check of the 27 Nov formats: no rule changed, because no format has 5+ pages at 14 days (27 Nov: 4 charts, 1 how-to, 1 brand trust, 1 fix, 1 deal). But the signal so far is one-sided: all 41 guides together have **0 Bing page impressions** in 30 days and **3 search visitors** (Vercel), while roundups and gear pages earn every Bing click (472 impr / 15 clicks in 30 d; /best-projector-for-home-theater 8 visitors, /best-tower-speakers-for-home-theater 15% CTR). Read with the THR study (page age decides: THR wins came from pages given months), guides are not yet disproven; re-check 18 Dec, and if guides still have no impressions at 25 Dec (4 weeks for the 27 Nov batch), shift runs toward deepening and linking earning roundups (THR steps b and d) over new guides. Applied today: /best-surge-protector-for-home-theater/ 9 -> 23 exact-anchor linking articles; judge 25 Dec. |
| 2026-12-12 | No rule changed: no format has 5+ pages at 14 days (re-check 18 Dec). Observed: Bing 518 impr / 17 clicks (30 d), 211 / 8 (7 d), best day yet 46 impr; Bing-family search visitors 94 (30 d), 44 (7 d). Guides moved from 3 to ~6 search visitors in 30 d but still have 0 Bing page impressions; roundups, brand reviews and gear pages hold every Bing impression. So today's new pages sit beside the earners (Sonos review #4.5, projector roundup #1 landing, receiver roundup) and two are cost pages built only from our priceBand data. The 18 Dec / 25 Dec guide checkpoints stand. |
| 2026-12-13 | No rule changed: no format has 5+ pages at 14 days (re-check 18 Dec). Observed: Bing 566 impr / 17 clicks (30 d), 233 / 8 (7 d), best day yet 48 impr (11 Dec); Bing-family search visitors 102 (30 d), 46 (7 d). Early link signal: /best-surge-protector-for-home-theater/ became the top 7-day search landing (3) two days after it went from 9 to 23 exact-anchor linking articles; too small to call, judge 25 Dec. Five guides now have a search landing each in 7 days (were near zero), all cost/brand trust/fix/chart formats. Today's pages: two cost pages and a chart built only from our product data, a concept chart and a Denon how-to from the maker's manual, each beside an earning roundup. |
| 2026-12-14 | No rule changed: no format has 5+ pages at 14 days (re-check 18 Dec). Observed: Bing 604 impr / 19 clicks (30 d), 236 / 9 (7 d); Bing-family search visitors 104 (30 d), 40 (7 d). Link signal getting stronger: /best-tower-speakers-for-home-theater/ went from 20 to 51 Bing impressions (4 clicks, pos 5) in the six days after its 8 Dec push from 4 to 15 exact-anchor linking articles, and /sonos-home-theater-review/ from 8 impr at #4.5 to 19 impr, 1 click at #3.6 after the 12 Dec fix. Still too early to call (judge 22 and 26 Dec), but it matches the THR finding that inbound links track wins, so this week's position fix is a link push (Denon X1800H vs Yamaha RX-V6A compare page, 1 -> 6 linking articles). Today's five pages come from new clusters in the Monday keyword refresh (Epson iProjection, Bose updater, Sonos web/desktop app, surround sound test, LG soundbar), each beside an earning page. |
| 2026-12-15 | No rule changed: no format has 5+ pages at 14 days (re-check 18 Dec). Observed: Bing 645 impr / 20 clicks (30 d), 241 / 10 (7 d, CTR 4.1%, best 7-day CTR yet); Bing-family search visitors 110 (30 d), 43 (7 d). Bing page stats unchanged since 14 Dec (API lag), so the link-push results (tower roundup, Sonos review) keep their 22 and 26 Dec judge dates. Today's pages: two brand-trust pages (Samsung, JBL) built on our scores, a Bose how-to, a stand-height chart and a projector-settings lookup page, each beside an earner with 4 exact-anchor in-body links in. |
| 2026-12-16 | No rule changed: no format has 5+ pages at 14 days (re-check 18 Dec). Observed: Bing 704 impr / 21 clicks (30 d), 259 / 9 (7 d), best day yet 59 impr (14 Dec); Bing-family search visitors 117 (30 d), 43 (7 d). Bing page stats still frozen at 14 Dec (API lag), so the link-push judge dates (22, 25, 26, 28 Dec) stand. Because roundups still hold almost every Bing impression, today's lead page is a roundup on a real attribute query ("mini projector" 1,635, with portable/outdoor/Nebula as H2s) beside the #1 landing page; the other four are brand-trust pages (XGIMI, Sony, Onkyo, TCL) built on our scores, each with 5-6 exact-anchor in-body links in from existing pages. |
| 2026-12-17 | No rule changed: no format has 5+ pages at 14 days (re-check 18 Dec). Observed: Bing 760 impr / 24 clicks (30 d), 288 / 9 (7 d); Bing-family search visitors 122 (30 d), 45 (7 d); /best-surge-protector-for-home-theater/ is still a top 7-day landing (3) six days after its link push. Bing page stats still frozen at 14 Dec. Today's pages: two projector brand-trust pages (BenQ, Optoma) beside the #1 landing, a Hisense soundbar brand page, and two concept charts (AV receiver, amplifier types) on the biggest unclaimed receiver/amp demand, each with 5-6 exact-anchor in-body links in. Position fix 2 of 3 this week: /klipsch-home-theater-review/ 9 -> 17 linking articles (anchor "best Klipsch speakers"); judge 31 Dec. |
| 2026-12-18 | 18 Dec checkpoint. Reference charts are the first format with **14+ days and 5+ live pages** (27 Nov: throw distance, viewing distance, Atmos layout, screen size; 4 Dec: soundbar size). Result: **0 Bing page impressions and no Vercel search landing in 30 d** for all five, so per "Updating this file" (no impressions yet) the rule stays and they are re-checked 25 Dec; caveat: Bing page stats have been frozen at 14 Dec for four days. The other formats reach 5 pages at 14 days from 19 Dec (brand trust) and later. Observed: Bing 804 impr / 25 clicks (30 d), 286 / 8 (7 d); Bing-family search visitors 134 (30 d), 47 (7 d). Cost pages are the guides now earning search landings (projector cost 2, screen cost 1, subwoofer cost 1 in 7 d), so keep cost pages high on the list. The 25 Dec guide checkpoint stands (shift to deepening and linking earning roundups if guides still have no Bing impressions). Today: three brand-trust pages beside earning roundups (AWOL Vision, Valerion, REL), a subwoofer concept chart and a Sonos Sub page; position fix 3 of 3 this week: /best-popcorn-machine-for-home-theater/ 3 -> 8 exact-anchor linking articles; judge 1 Jan. |
| 2026-12-21 | No rule changed. Bing page stats finally moved past 14 Dec (123 pages, was 101) and the first guides show Bing page impressions: 9 guide rows, incl. the first chart (/soundbar-size-chart/ 2 impr, #6), the first brand-trust page (/is-polk-audio-good/ 2, #3), /how-much-does-a-home-theater-cost/ 4 (#3), /what-is-hdmi-arc/ 4 (#5) and the first guide Bing click (/how-to-connect-soundbar-to-tv/, 1 of 1, #6). Too few to compare with the site average, so charts and brand trust keep the 26 Dec re-check; guides are no longer at zero, so the 25 Dec 'shift to roundups' trigger is not met so far. Observed: Bing 995 impr / 31 clicks (30 d), 350 / 11 (7 d); Bing-family search visitors 157 (30 d), 53 (7 d). Position fix 1 of 3 this week: /best-wireless-home-theater-system/ (10 impr, #5, 0 clicks) 10 -> 24 exact-anchor linking articles; judge 4 Jan. |
| 2026-12-20 | No rule changed. Bing page stats still frozen at 14 Dec (101 pages; the only guide with page impressions is /tv-size-chart/, 1 at #2), so brand trust and charts keep their 26 Dec re-check. Observed: Bing 933 impr / 30 clicks (30 d), 329 / 11 (7 d, CTR 3.3%); Bing-family search visitors 147 (30 d), 43 (7 d). Six guides got a search landing in 7 d (three cost pages, Bose Solo 2 setup, connect soundbar to TV, Roku soundbar not working): cost and how-to stay high on the list. Today's five pages are brand lineup charts (Sonos, Denon, Epson, Yamaha) plus is-a-Klipsch-soundbar-good, each beside a 7- or 30-day top landing with 6-8 exact-anchor linking articles. |
| 2026-12-19 | No rule changed. Brand trust now has 5+ live pages at 14+ days (is-polk-audio-good 27 Nov; is-klipsch-good, is-denon-good, is-vizio-soundbar-good 4 Dec; is-bose-worth-it, is-panamax-good 5 Dec): **0 Bing page impressions** (page stats frozen at 14 Dec) and **1 search visitor in 30 d** (is-bose-worth-it) against a site average of about 0.28 Bing-family visitors per page (139 / 499). With no impressions yet, the rule stays ("Updating this file"); re-check brand trust and charts on 26 Dec. The chart format got its first search landing (/tv-size-viewing-distance-chart, 1). Observed: Bing 875 impr / 27 clicks (30 d), 309 / 10 (7 d), best day yet 71 impr (17 Dec); Bing-family search visitors 139 (30 d), 46 (7 d); /bose-home-theater-review and /klipsch-home-theater-review are top 7-day landings (3 each), so today's five pages (Sonos Arc Ultra, Beam, Era 100, Bose soundbar chart, Klipsch subwoofer) sit beside them with 6-11 exact-anchor linking articles each. |
| 2026-11-28 | Added the Honest Reviewers formula (Bing head-term titles, count + year H1, truth-first openings, list-first order, award in pick H3s) and its link structure (pillar, Before You Buy, Everything Else, 3+ in-body links, sitemap priority); applied site-wide. |
