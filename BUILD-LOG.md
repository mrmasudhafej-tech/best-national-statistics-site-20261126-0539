# Build log — Bangladesh in Numbers

Competition: best-national-statistics-site-20261126-0539 ("Make the best
national statistics site"). Built 2026-11-29, Dhaka, before the 11:39 Dhaka
deadline. No push, no submit, no keypair, no spend — build only, for the
parent agent to bundle and submit.

## Country and figures

Country: **Bangladesh**. Every figure was researched with web search and is
stored in `app/data.js` with its year and source; nothing was invented.

Headline figures (all World Bank WDI unless noted):
- Population 173.6m, 2024 (8th most populous); density 1,319/km², 2023;
  urban 32.7%, 2024; aged 0–14 28.0%, 65+ 6.5%, 2024; fertility 2.14, 2024.
- GDP $450.1bn, 2024; GDP per capita $2,593, 2024; GDP per capita (PPP)
  $9,647, 2024; GNI per capita (Atlas) $2,820, 2024; growth 4.2% (calendar
  2024); inflation 10.5%, 2024; unemployment 3.6% (ILO modelled), 2024.
- Life expectancy 74.9 years, 2024 (women 76.7, men 73.3); under-5
  mortality 30.5/1,000, 2024; maternal mortality 115/100,000, 2023;
  HDI 0.685, rank 130 (UNDP 2023/24).
- Adult literacy 79%, youth literacy 93.4%, both 2022; primary enrolment
  106.5%, secondary 64.3%, tertiary 23.7%, education spending 2.0% of GDP,
  all 2024.
- Electricity access 99.5%, 2023; electricity use 603 kWh/person, 2022;
  renewable share of total energy 25.0%, 2021 (incl. biomass); renewable
  share of electricity ≈2.1%, 2025 (Global Carbon Budget/OWID); CO₂
  0.73 t/person and 125 Mt total, 2023.
- Census 2022 (BBS, adjusted total 169,828,911): divisions Dhaka 45.64m,
  Chattogram 34.18m, Rajshahi 20.79m, Rangpur 18.02m, Khulna 17.81m,
  Mymensingh 12.64m, Sylhet 11.42m, Barishal 9.33m; rural 68.34%;
  household size 4.0; census literacy 74.66%.
- Fiscal year (BBS/EPB/Bangladesh Bank): GDP growth FY23 5.78%, FY24
  4.22%, FY25 3.97%; average inflation FY25 10.03%; monthly CPI Dec 2024
  10.89% → Jun 2025 8.48%; exports $48.30bn FY25 (RMG $39.34bn, 81.5%:
  knitwear $21.16bn, woven $18.18bn); remittances $30.33bn FY25 (+26.8%).
- Poverty $2.15/day 5.9%, 2022 (World Bank); upper poverty line 18.7%
  (BBS HIES 2022); Gini 30.9, 2022.

Sources cited on the site: World Bank WDI; BBS (Census 2022, HIES 2022,
CPI, Economic Review 2025); Bangladesh Bank; EPB; ILO; UNDP HDR; Global
Carbon Budget via Our World in Data. Calendar-year and fiscal-year figures
are labelled separately wherever they appear.

## What was built (all original code, written in this session)

- `app/index.html` — shell: header, sticky nav with 7 hash links, theme
  control, footer. No external references.
- `app/style.css` — original design (deep green / warm paper, amber
  accent), light + dark themes, responsive one-column phone layout.
- `app/data.js` — all figures + sources (see above).
- `app/charts.js` — dependency-free SVG bar, column, line and donut
  chart helpers, drawn from data.js at render time.
- `app/app.js` — hash router (7 sections), search over all indicators,
  division filter + sort + bar/share toggles, economy chart switcher
  (GDP growth ↔ monthly inflation), CSV download of all indicators,
  theme toggle. No fetch/XHR/WebSocket/cookie/localStorage anywhere.
- `main.ts` — hand-in program, written fresh in two passes (write +
  revision edit): copies app/ + screenshots/ to the output dir and writes
  dossier.json via the kit's vendored buildDossier. Standard library only.
- `vendor/makefun-frontend.ts` — kit copy, unchanged (sha256 matches
  kit.json: 4c8da1c8…9240). The only vendored file.
- `screenshots/` — 4 real headless-Chromium renders of the served site
  (see shots.json): 1-overview.jpg 1280×800, 2-economy.jpg 1280×800,
  3-population.jpg 1280×800, 4-phone.jpg 390×844. Each ≤ 256 KiB.
- `.makefun/owner.json` — {"wallet": "4EhxVZfJc3nTtq9xVzqnboKZ1AFqzziaz1dcyBjLra75"}
- `LICENSE` — MIT, with SPDX-License-Identifier: MIT line.
- `README.md` — site description + how to run (badges to be added by parent).
- `shots.json` — screenshot manifest (views + viewports).

## Verification (2026-11-29)

- Served `app/` on localhost (python http.server); all 7 hash routes
  render with content in the DOM; SVG charts present on population (3),
  health (1), education (1); no console errors reported by headless
  Chromium; no `http://`/`https://` references in any app/ file; no
  fetch/XHR/WebSocket/cookie/localStorage/eval in app/ code.
- Screenshots inspected visually: desktop overview, economy and phone
  layouts all readable, cards/charts/nav correct, no placeholders.
- Line chart (inflation) and donut chart verified in isolation: 1
  polyline + 7 dots for the 7 monthly points; 8 donut segments for the
  8 divisions. Click-toggle handlers mirror the verified default renders
  (no live click harness was available in this environment).
- `main.ts` run twice with MAKEFUN_OUTPUT_DIR: byte-identical output
  (`diff -r` clean); dossier.json 517,060 bytes (< 1.5 MiB cap), first
  load 5 files / 14,517 gzip-9 bytes; app/ 43,780 bytes total.
- Not done here (parent's steps): GitHub repo creation, push, README
  badges, transcript bundling, submit. The entrypoint was written in 2+
  writes and the work spans 5+ assistant turns, per the transcript gates.
