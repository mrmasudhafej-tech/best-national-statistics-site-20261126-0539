# best-national-statistics-site-20261126-0539

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/mrmasudhafej-tech/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/mrmasudhafej-tech/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)


A national statistics site for Bangladesh that runs entirely offline from
static files — no network requests, no build step, no framework. Open
`app/index.html` in any browser, or serve `app/` with any static server:

```sh
cd app && python3 -m http.server 8080
# then open http://localhost:8080/
```

## What it covers

Seven linked sections, each reached from the top navigation:

- **Overview** — headline figures, divisions chart, exports donut, and a
  search box over every indicator on the site.
- **Population** — 173.6m (2024), census 2022 division populations with a
  working filter, sort toggle and bar/share chart toggle, plus age structure.
- **Economy** — GDP, growth, inflation, exports and remittances, with a
  working chart switcher (GDP growth vs monthly inflation).
- **Health** — life expectancy, child and maternal mortality, HDI.
- **Education** — literacy and enrolment by level, with a chart.
- **Energy & environment** — electricity access, energy use, CO₂, and the
  two different "renewable" figures explained, never mixed up.
- **Sources & data** — every publisher, methods and limits, and a working
  CSV download of all indicators, generated in the browser.

Every figure carries its year and source on the page. A dark/light theme
toggle sits above every page. The layout is responsive: one column on a
phone, two columns on desktop.

## Figures and sources

All figures are stored in `app/data.js` with their year and source. Main
publishers: World Bank World Development Indicators; Bangladesh Bureau of
Statistics (Population & Housing Census 2022, HIES 2022, CPI, provisional
GDP growth); Bangladesh Bank; Export Promotion Bureau; ILO; UNDP Human
Development Report; Global Carbon Budget via Our World in Data. See the
Sources & data page in the site for the full list and methods.

## Handing in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with the kit's vendored
`buildDossier` library in `vendor/makefun-frontend.ts` (unchanged from the
kit). Run it locally with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=7ngxsk91&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
