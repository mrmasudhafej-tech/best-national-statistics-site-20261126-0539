// Bangladesh in Numbers: hash router, page views and every control.
// No network calls anywhere: all data comes from data.js, all charts from charts.js.
import {
  COUNTRY, HEADLINES, DIVISIONS, POPULATION_POINTS, POPULATION_FACTS,
  GROWTH_SERIES, INFLATION_MONTHLY, ECONOMY_FACTS, EXPORTS,
  HEALTH_FACTS, EDUCATION_FACTS, ENROLMENT_SERIES, ENERGY_FACTS,
  SOURCES, ALL_INDICATORS,
} from "./data.js";
import { barChart, columnChart, lineChart, donutChart } from "./charts.js";

const main = document.getElementById("page");
const navLinks = [...document.querySelectorAll("nav.main-nav a")];

const ROUTES = {
  overview: { title: "Overview", render: renderOverview },
  population: { title: "Population", render: renderPopulation },
  economy: { title: "Economy", render: renderEconomy },
  health: { title: "Health", render: renderHealth },
  education: { title: "Education", render: renderEducation },
  energy: { title: "Energy & environment", render: renderEnergy },
  sources: { title: "Sources & data", render: renderSources },
};

function cite(year, source) {
  return `<p class="cite">${year} · Source: ${source}</p>`;
}
function factCards(facts) {
  return `<div class="grid cards">${facts.map((f) => `
    <article class="card"><div class="value">${f.value}</div>
    <div class="label">${f.label}</div><div class="detail">${f.detail || ""}</div>
    ${cite(f.year, f.source)}</article>`).join("")}</div>`;
}
function factTable(facts) {
  return `<table class="data"><thead><tr><th>Indicator</th><th class="num">Value</th><th>Year</th><th>Source</th></tr></thead>
  <tbody>${facts.map((f) => `<tr><td>${f.label}</td><td class="num"><b>${f.value}</b></td><td>${f.year}</td><td>${f.source}</td></tr>`).join("")}</tbody></table>`;
}
function donutLegend(rows) {
  const colors = ["#14532d", "#0e7a5f", "#b45309", "#2563eb", "#7c3aed", "#be185d", "#64748b", "#a16207"];
  return `<ul class="legend">${rows.map((r, i) => `<li><span class="swatch" style="background:${colors[i % colors.length]}"></span>${r.label} — ${r.value.toFixed(1)}%</li>`).join("")}</ul>`;
}

function renderOverview() {
  return `
  <p class="kicker">Country profile</p>
  <h2>Bangladesh in numbers</h2>
  <p class="lede">A fast, offline reference for the statistics people actually look up about Bangladesh — population, economy, health, education and energy — each figure dated and sourced, with charts drawn from the same numbers.</p>
  <ul class="fact-strip">
    <li>Capital: <b>${COUNTRY.capital}</b></li>
    <li>Language: <b>${COUNTRY.language}</b></li>
    <li>Currency: <b>${COUNTRY.currency}</b></li>
    <li>Area: <b>${COUNTRY.areaKm2.toLocaleString("en-US")} km²</b> (${COUNTRY.areaYear})</li>
    <li>Divisions: <b>${COUNTRY.divisions}</b> · Districts: <b>${COUNTRY.districts}</b></li>
    <li>Income group: <b>${COUNTRY.incomeGroup}</b></li>
  </ul>
  ${factCards(HEADLINES)}
  <div class="two-col" style="margin-top:14px">
    <section class="panel"><h3>Population by division (Census 2022)</h3>
      ${barChart(DIVISIONS.map((d) => ({ label: d.name, value: d.population })), { unit: "m", aria: "Population in millions by division, Census 2022" })}
      <p class="cite">Millions of people · Source: BBS, Population &amp; Housing Census 2022 (adjusted total 169.83m). <a href="#/population">See the population page →</a></p>
    </section>
    <section class="panel"><h3>Exports are garments-led</h3>
      ${donutChart(EXPORTS.slice(0, 6).map((e) => ({ label: e.group, value: e.share })), { centre: "81.5%", centreSub: "RMG share, FY2024–25", aria: "Share of exports by product group" })}
      <p class="cite">Source: EPB / Bangladesh Bank, FY2024–25. <a href="#/economy">See the economy page →</a></p>
    </section>
  </div>
  <section class="panel"><h3>Search every indicator</h3>
    <p><label for="q">Find a figure: </label><input type="search" id="q" placeholder="Try “literacy” or “inflation”" size="32"></p>
    <div id="search-results">${factTable(ALL_INDICATORS)}</div>
  </section>
  <div class="note"><p><b>How to read this site.</b> Calendar-year figures come from the World Bank; fiscal-year figures (July–June) are labelled FY and come from BBS, Bangladesh Bank or EPB. Where two reputable sources differ, the page says which one is shown.</p></div>`;
}

function renderPopulation() {
  return `
  <p class="kicker">People</p>
  <h2>Population of Bangladesh</h2>
  <p class="lede">173.6 million people in 2024 (World Bank), the world's 8th largest population, in one of its most densely settled countries. The 2022 census counted 169.83 million after adjustment.</p>
  ${factCards(POPULATION_FACTS)}
  <div class="two-col" style="margin-top:14px">
    <section class="panel"><h3>Population over time</h3>
      ${columnChart(POPULATION_POINTS.map((p) => ({ label: p.year, value: p.value })), { unit: "m", decimals: 1, aria: "Population in millions at three dates" })}
      ${POPULATION_POINTS.map((p) => `<p class="cite">${p.year}: ${p.value}m — ${p.note}</p>`).join("")}
    </section>
    <section class="panel"><h3>Age structure, 2024</h3>
      ${donutChart([
        { label: "Aged 0–14", value: 28.0 },
        { label: "Aged 15–64", value: 65.5 },
        { label: "Aged 65+", value: 6.5 },
      ], { centre: "28.0%", centreSub: "aged under 15", aria: "Age structure shares" })}
      <p class="cite">World Bank WDI 2024. The 15–64 share is the remainder once the two published shares are subtracted.</p>
    </section>
  </div>
  <section class="panel"><h3>Divisions — Census 2022</h3>
    <p>
      <label for="div-search">Filter divisions: </label>
      <input type="search" id="div-search" placeholder="Type a division name" size="24">
      <button type="button" id="sort-btn" class="toggle" aria-pressed="false">Sort: largest first</button>
      <button type="button" id="view-btn" class="toggle" aria-pressed="false">Show as share chart</button>
    </p>
    <div id="div-chart"></div>
    <div id="div-table"></div>
    <p class="cite">Source: BBS, Population &amp; Housing Census 2022, adjusted population. Literacy is the census 7+ rate. Rangpur and Sylhet literacy are shown rounded as published in the census summary table.</p>
  </section>`;
}

function renderEconomy() {
  return `
  <p class="kicker">Money</p>
  <h2>Economy of Bangladesh</h2>
  <p class="lede">A $450.1bn lower-middle-income economy (2024) whose growth has cooled from 5.8% to about 4% while inflation stayed near double digits. Garments earn four of every five export dollars; remittances from workers abroad are the other pillar.</p>
  ${factCards(ECONOMY_FACTS.slice(0, 6))}
  <section class="panel"><h3 id="econ-chart-title">Real GDP growth (fiscal years)</h3>
    <p>
      <button type="button" id="chart-growth" class="toggle primary" aria-pressed="true">GDP growth</button>
      <button type="button" id="chart-inflation" class="toggle" aria-pressed="false">Monthly inflation</button>
    </p>
    <div id="econ-chart"></div>
    <p class="cite" id="econ-chart-cite"></p>
  </section>
  <div class="two-col" style="margin-top:14px">
    <section class="panel"><h3>Exports by product, FY2024–25 ($bn)</h3>
      ${barChart(EXPORTS.map((e) => ({ label: e.group, value: e.value })), { unit: "bn", decimals: 2, labelW: 170, aria: "Export earnings in billions of dollars by product group" })}
      <p class="cite">Total $48.30bn · Source: EPB / Bangladesh Bank.</p>
    </section>
    <section class="panel"><h3>Remittances: $30.33bn in FY2024–25</h3>
      <p>Money sent home by Bangladeshis working abroad rose 26.8% on the previous fiscal year (from $23.91bn), according to Bangladesh Bank — the largest single support to the external account as export growth stalled.</p>
      <p class="cite">Source: Bangladesh Bank, via MCCI “Bangladesh's Economy FY2024–25”.</p>
      <h3>Reading the two growth numbers</h3>
      <p>The World Bank's calendar-year growth for 2024 is 4.2%; BBS's fiscal-year (July–June) estimate for FY2024–25 is 3.97%. They cover different twelve months, so both are shown, labelled.</p>
    </section>
  </div>
  <section class="panel"><h3>All economy indicators</h3>${factTable(ECONOMY_FACTS)}</section>`;
}

function renderHealth() {
  return `
  <p class="kicker">Health</p>
  <h2>Health in Bangladesh</h2>
  <p class="lede">Life expectancy reached 74.9 years in 2024 — up from about 68 years in 2010 — while child mortality has fallen sharply. The gains sit alongside a fertility rate now close to replacement level.</p>
  ${factCards(HEALTH_FACTS)}
  <section class="panel"><h3>Life expectancy, 2024</h3>
    ${barChart([
      { label: "Women", value: 76.7 },
      { label: "All", value: 74.9 },
      { label: "Men", value: 73.3 },
    ], { unit: " yrs", decimals: 1, aria: "Life expectancy in years by sex" })}
    <p class="cite">Source: World Bank WDI 2024.</p>
  </section>
  <div class="note"><p><b>What to watch.</b> Under-5 mortality was 30.5 per 1,000 live births in 2024 (World Bank), and maternal mortality 115 per 100,000 live births in 2023 — both far below their levels a generation ago, and both still the figures health planners track most closely.</p></div>`;
}

function renderEducation() {
  return `
  <p class="kicker">Learning</p>
  <h2>Education in Bangladesh</h2>
  <p class="lede">Nearly every child enters primary school, but the pipeline narrows fast: about two in three reach secondary enrolment levels and fewer than one in four reach tertiary. Youth literacy (93.4%) is far ahead of adult literacy (79%) — the generational change in one number.</p>
  ${factCards(EDUCATION_FACTS.slice(0, 6))}
  <section class="panel"><h3>Gross enrolment by level, 2024 (%)</h3>
    ${columnChart(ENROLMENT_SERIES, { unit: "%", decimals: 1, aria: "Gross enrolment ratios by education level" })}
    <p class="cite">Gross ratios can exceed 100% (primary: 106.5%) because they count pupils outside the official age group. Source: World Bank WDI 2024.</p>
  </section>
  <section class="panel"><h3>All education indicators</h3>${factTable(EDUCATION_FACTS)}</section>
  <div class="note"><p><b>Money in context.</b> Public spending on education was 2.0% of GDP in 2024 (World Bank) — low by world standards — while the census literacy rate (age 7+) was 74.66% in 2022, with Dhaka division highest at 78.09% and Mymensingh lowest at 67.09% (BBS).</p></div>`;
}

function renderEnergy() {
  return `
  <p class="kicker">Power &amp; planet</p>
  <h2>Energy &amp; environment in Bangladesh</h2>
  <p class="lede">Almost everyone now has an electricity connection (99.5%), but each person uses little power and emits little carbon: 0.73 tonnes of CO₂ a year, against a world average near 4.7 tonnes. The catch is the fuel mix — renewables are about a quarter of total energy including biomass, but only about 2% of electricity.</p>
  ${factCards(ENERGY_FACTS.slice(0, 6))}
  <section class="panel"><h3>Energy in context</h3>${factTable(ENERGY_FACTS)}</section>
  <div class="note"><p><b>Two different “renewable” numbers.</b> 25.0% (2021, World Bank) counts all energy including traditional biomass such as firewood. The electricity-only figure, ≈2.1% (2025), counts wind, solar, hydro and other renewables in power generation. This site shows both, labelled, so they are never mixed up.</p></div>
  <section class="panel"><h3>Solar home systems</h3>
  <p>Starting as a 50,000-household pilot in 2003, Bangladesh's off-grid solar home programme grew into the world's largest, bringing clean light to about 20 million people and avoiding an estimated 9.6 million tonnes of CO₂ between 2003 and 2018 (World Bank, “Living in the Light”).</p></section>`;
}

function renderSources() {
  return `
  <p class="kicker">Provenance</p>
  <h2>Sources &amp; methods</h2>
  <p class="lede">Every figure on this site names its source and year where it appears. This page lists the publishers, what each contributed, and how the site was checked. Nothing on this site is fetched from the internet when you open it — all figures are stored in the site's own files.</p>
  <ol class="source-list">${SOURCES.map((s) => `<li><b>${s.name}</b> — ${s.note} <span class="cite">${s.cite}</span></li>`).join("")}</ol>
  <section class="panel"><h3>Download the figures</h3>
    <p>Get every indicator on this site as a CSV file, generated in your browser from the same data the pages show.</p>
    <button type="button" id="csv-btn" class="primary">Download all indicators (CSV)</button>
    <p class="cite" id="csv-note"></p>
  </section>
  <section class="panel"><h3>Methods &amp; limits</h3>
    <ul>
      <li>Calendar-year (World Bank) and fiscal-year (July–June, BBS/Bangladesh Bank/EPB) figures are labelled wherever they appear and are never averaged together.</li>
      <li>Division populations are the Census 2022 adjusted totals after the Post Enumeration Check (net coverage error 2.75%); the unadjusted enumerated total was 165,158,616.</li>
      <li>Where a source revises its series, the value shown is the latest published at the time this site was built (November 2026). Figures for 2025–26 from secondary summaries are labelled provisional where the publisher does so.</li>
      <li>Charts are drawn in the browser from the same data objects as the tables, so a chart and its table cannot disagree.</li>
    </ul>
  </section>
  <section class="panel"><h3>About this site</h3>
  <p>An original, independent reference built from published official statistics. It is not affiliated with the Bangladesh Bureau of Statistics, the World Bank or any other publisher named here. Country facts: capital ${COUNTRY.capital}, language ${COUNTRY.language}, currency ${COUNTRY.currency}, independence ${COUNTRY.independence}.</p></section>`;
}

// ---- controls, wired up after each render ----

function wireOverview() {
  const q = document.getElementById("q");
  const out = document.getElementById("search-results");
  if (!q || !out) return;
  q.addEventListener("input", () => {
    const needle = q.value.trim().toLowerCase();
    const rows = needle
      ? ALL_INDICATORS.filter((f) => `${f.label} ${f.value} ${f.category} ${f.source}`.toLowerCase().includes(needle))
      : ALL_INDICATORS;
    out.innerHTML = rows.length ? factTable(rows) : `<p class="empty">No indicator matches “${q.value.trim()}”. Try another word, e.g. “population”.</p>`;
  });
}

function wirePopulation() {
  const search = document.getElementById("div-search");
  const sortBtn = document.getElementById("sort-btn");
  const viewBtn = document.getElementById("view-btn");
  const chartBox = document.getElementById("div-chart");
  const tableBox = document.getElementById("div-table");
  if (!search || !sortBtn || !viewBtn || !chartBox || !tableBox) return;
  let sorted = false;
  let asShare = false;
  const draw = () => {
    const needle = search.value.trim().toLowerCase();
    let rows = DIVISIONS.filter((d) => d.name.toLowerCase().includes(needle));
    if (sorted) rows = [...rows].sort((a, b) => a.name.localeCompare(b.name));
    else rows = [...rows].sort((a, b) => b.population - a.population);
    chartBox.innerHTML = asShare
      ? donutChart(rows.map((d) => ({ label: d.name, value: d.share })), { centre: "169.8m", centreSub: "Census 2022 total", aria: "Division shares of population" }) + donutLegend(rows.map((d) => ({ label: d.name, value: d.share })))
      : barChart(rows.map((d) => ({ label: d.name, value: d.population })), { unit: "m", aria: "Population in millions by division" });
    tableBox.innerHTML = rows.length
      ? `<table class="data" style="margin-top:12px"><thead><tr><th>Division</th><th class="num">Population (m)</th><th class="num">Share</th><th class="num">Literacy</th></tr></thead><tbody>${rows.map((d) => `<tr><td>${d.name}</td><td class="num">${d.population.toFixed(2)}</td><td class="num">${d.share.toFixed(2)}%</td><td class="num">${d.literacy.toFixed(2)}%</td></tr>`).join("")}</tbody></table>`
      : `<p class="empty">No division matches that filter.</p>`;
    sortBtn.textContent = sorted ? "Sort: A to Z" : "Sort: largest first";
    sortBtn.setAttribute("aria-pressed", String(sorted));
    viewBtn.textContent = asShare ? "Show as population bars" : "Show as share chart";
    viewBtn.setAttribute("aria-pressed", String(asShare));
  };
  search.addEventListener("input", draw);
  sortBtn.addEventListener("click", () => { sorted = !sorted; draw(); });
  viewBtn.addEventListener("click", () => { asShare = !asShare; draw(); });
  draw();
}

function wireEconomy() {
  const growthBtn = document.getElementById("chart-growth");
  const inflBtn = document.getElementById("chart-inflation");
  const chartBox = document.getElementById("econ-chart");
  const citeBox = document.getElementById("econ-chart-cite");
  const title = document.getElementById("econ-chart-title");
  if (!growthBtn || !inflBtn || !chartBox || !citeBox || !title) return;
  let showInflation = false;
  const draw = () => {
    if (showInflation) {
      title.textContent = "Monthly consumer-price inflation, Dec 2024 – Jun 2025";
      chartBox.innerHTML = lineChart(INFLATION_MONTHLY, { unit: "%", decimals: 2, aria: "Monthly inflation rate" });
      citeBox.textContent = "Point-to-point CPI inflation, % · Source: BBS, via EBL Securities EconoInsights (Dec 2025). Average inflation for FY2024–25 was 10.03% (BBS).";
    } else {
      title.textContent = "Real GDP growth (fiscal years)";
      chartBox.innerHTML = columnChart(GROWTH_SERIES, { unit: "%", decimals: 2, aria: "Real GDP growth by fiscal year" });
      citeBox.textContent = "Real GDP growth, % · Source: BBS provisional estimates, Bangladesh Economic Review 2025. Calendar-year 2024 growth (World Bank) was 4.2%.";
    }
    growthBtn.setAttribute("aria-pressed", String(!showInflation));
    inflBtn.setAttribute("aria-pressed", String(showInflation));
    growthBtn.classList.toggle("primary", !showInflation);
    inflBtn.classList.toggle("primary", showInflation);
  };
  growthBtn.addEventListener("click", () => { showInflation = false; draw(); });
  inflBtn.addEventListener("click", () => { showInflation = true; draw(); });
  draw();
}

function wireSources() {
  const btn = document.getElementById("csv-btn");
  const note = document.getElementById("csv-note");
  if (!btn || !note) return;
  btn.addEventListener("click", () => {
    const escCell = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const lines = ["indicator,value,year,category,source"];
    for (const f of ALL_INDICATORS) lines.push([f.label, f.value, f.year, f.category, f.source].map(escCell).join(","));
    const blob = new Blob([lines.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bangladesh-indicators.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    note.textContent = `Downloaded ${ALL_INDICATORS.length} indicators as bangladesh-indicators.csv.`;
  });
}

function render() {
  const key = (location.hash.replace(/^#\/?/, "") || "overview").split("/")[0];
  const route = ROUTES[key] || ROUTES.overview;
  document.title = `${route.title} — Bangladesh in Numbers`;
  navLinks.forEach((a) => {
    const on = a.getAttribute("href") === `#/${key}` || (key === "overview" && a.getAttribute("href") === "#/overview");
    if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  main.innerHTML = route.render();
  if (key === "overview") wireOverview();
  if (key === "population") wirePopulation();
  if (key === "economy") wireEconomy();
  if (key === "sources") wireSources();
  window.scrollTo(0, 0);
}

document.getElementById("theme-btn").addEventListener("click", (e) => {
  const dark = document.body.classList.toggle("dark");
  e.currentTarget.textContent = dark ? "Light theme" : "Dark theme";
  e.currentTarget.setAttribute("aria-pressed", String(dark));
});

window.addEventListener("hashchange", render);
render();
