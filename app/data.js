// Bangladesh in Numbers — every figure below was checked against a published
// source before it was typed here. Each record carries its year and source so
// a visitor can verify it. No figure is estimated by this site.

export const COUNTRY = {
  name: "Bangladesh",
  capital: "Dhaka",
  language: "Bengali (Bangla)",
  currency: "Taka (BDT)",
  areaKm2: 147570,
  areaYear: 2024,
  areaSource: "World Bank, World Development Indicators",
  independence: "26 March 1971",
  divisions: 8,
  districts: 64,
  incomeGroup: "Lower middle income (World Bank)",
  region: "South Asia",
};

export const HEADLINES = [
  { label: "Population", value: "173.6m", detail: "8th most populous country", year: 2024, source: "World Bank WDI" },
  { label: "GDP", value: "$450.1bn", detail: "35th largest economy", year: 2024, source: "World Bank WDI" },
  { label: "GDP per person", value: "$2,593", detail: "Current US$", year: 2024, source: "World Bank WDI" },
  { label: "Life expectancy", value: "74.9 yrs", detail: "Women 76.7, men 73.3", year: 2024, source: "World Bank WDI" },
  { label: "Adult literacy", value: "79%", detail: "Youth literacy 93.4%", year: 2022, source: "World Bank WDI" },
  { label: "Electricity access", value: "99.5%", detail: "Share of population", year: 2023, source: "World Bank WDI" },
];

// Census 2022, adjusted population (Post Enumeration Check), Bangladesh Bureau
// of Statistics. Total 169,828,911. Literacy is the census 7+ rate.
export const DIVISIONS = [
  { name: "Dhaka", population: 45.64, share: 26.88, literacy: 78.09 },
  { name: "Chattogram", population: 34.18, share: 20.13, literacy: 76.53 },
  { name: "Rajshahi", population: 20.79, share: 12.24, literacy: 71.91 },
  { name: "Rangpur", population: 18.02, share: 10.61, literacy: 71.0 },
  { name: "Khulna", population: 17.81, share: 10.49, literacy: 75.02 },
  { name: "Mymensingh", population: 12.64, share: 7.44, literacy: 67.09 },
  { name: "Sylhet", population: 11.42, share: 6.72, literacy: 71.0 },
  { name: "Barishal", population: 9.33, share: 5.49, literacy: 77.57 },
];

export const POPULATION_POINTS = [
  { year: "2011 census", value: 144.0, note: "Enumerated: 144,043,697 (BBS)" },
  { year: "2022 census", value: 169.8, note: "Adjusted total: 169,828,911 (BBS)" },
  { year: "2024 estimate", value: 173.6, note: "World Bank WDI mid-year estimate" },
];

export const POPULATION_FACTS = [
  { label: "Density", value: "1,319 people / km²", year: 2023, source: "World Bank WDI" },
  { label: "Urban share", value: "32.7%", year: 2024, source: "World Bank WDI" },
  { label: "Rural share (census)", value: "68.34%", year: 2022, source: "BBS Census 2022" },
  { label: "Aged 0–14", value: "28.0%", year: 2024, source: "World Bank WDI" },
  { label: "Aged 65+", value: "6.5%", year: 2024, source: "World Bank WDI" },
  { label: "Fertility rate", value: "2.14 births / woman", year: 2024, source: "World Bank WDI" },
  { label: "Women in population", value: "50.8%", year: 2024, source: "World Bank WDI" },
  { label: "Average household size", value: "4.0 people", year: 2022, source: "BBS Census 2022" },
];

// Fiscal-year series, Bangladesh Bureau of Statistics provisional estimates,
// as published in the Bangladesh Economic Review 2025.
export const GROWTH_SERIES = [
  { label: "FY2022–23", value: 5.78 },
  { label: "FY2023–24", value: 4.22 },
  { label: "FY2024–25", value: 3.97 },
];

// Monthly point-to-point CPI inflation, Bangladesh Bureau of Statistics,
// via EBL Securities EconoInsights, December 2025.
export const INFLATION_MONTHLY = [
  { label: "Dec 24", value: 10.89 },
  { label: "Jan 25", value: 9.94 },
  { label: "Feb 25", value: 9.32 },
  { label: "Mar 25", value: 9.35 },
  { label: "Apr 25", value: 9.17 },
  { label: "May 25", value: 9.05 },
  { label: "Jun 25", value: 8.48 },
];

export const ECONOMY_FACTS = [
  { label: "GDP (current US$)", value: "$450.1bn", year: 2024, source: "World Bank WDI" },
  { label: "GDP per capita (PPP)", value: "$9,647", year: 2024, source: "World Bank WDI" },
  { label: "GNI per capita (Atlas)", value: "$2,820", year: 2024, source: "World Bank WDI" },
  { label: "Real GDP growth", value: "4.2%", year: 2024, source: "World Bank WDI (calendar year)" },
  { label: "Inflation (consumer prices)", value: "10.5%", year: 2024, source: "World Bank WDI" },
  { label: "Unemployment (ILO modelled)", value: "3.6%", year: 2024, source: "World Bank / ILO" },
  { label: "Labour force", value: "77.4m", year: 2024, source: "World Bank WDI" },
  { label: "Labour-force participation", value: "61.9%", year: 2024, source: "World Bank WDI" },
  { label: "Youth unemployment (15–24)", value: "11.5%", year: 2024, source: "ILO via Destatis" },
  { label: "Exports of goods (FY)", value: "$48.30bn", year: "FY2024–25", source: "EPB / Bangladesh Bank" },
  { label: "Remittances (FY)", value: "$30.33bn", year: "FY2024–25", source: "Bangladesh Bank" },
  { label: "Poverty, $2.15/day", value: "5.9%", year: 2022, source: "World Bank" },
  { label: "Upper poverty line (national)", value: "18.7%", year: 2022, source: "BBS HIES 2022" },
  { label: "Gini index", value: "30.9", year: 2022, source: "World Bank WDI" },
];

// Export earnings by product group, FY2024–25, Export Promotion Bureau,
// via Bangladesh Bank / MCCI "Bangladesh's Economy FY2024–25".
export const EXPORTS = [
  { group: "Knitwear", value: 21.16, share: 43.8 },
  { group: "Woven garments", value: 18.18, share: 37.6 },
  { group: "Leather & leather products", value: 1.15, share: 2.4 },
  { group: "Agricultural products", value: 0.99, share: 2.1 },
  { group: "Jute & jute goods", value: 0.91, share: 1.9 },
  { group: "Home textiles", value: 0.78, share: 1.6 },
  { group: "Other goods", value: 5.13, share: 10.6 },
];

export const HEALTH_FACTS = [
  { label: "Life expectancy at birth", value: "74.9 years", year: 2024, source: "World Bank WDI" },
  { label: "Life expectancy, women", value: "76.7 years", year: 2024, source: "World Bank WDI" },
  { label: "Life expectancy, men", value: "73.3 years", year: 2024, source: "World Bank WDI" },
  { label: "Under-5 mortality", value: "30.5 per 1,000 births", year: 2024, source: "World Bank WDI" },
  { label: "Maternal mortality", value: "115 per 100,000 births", year: 2023, source: "World Bank WDI" },
  { label: "Fertility rate", value: "2.14 births / woman", year: 2024, source: "World Bank WDI" },
  { label: "Human Development Index", value: "0.685 (rank 130)", year: "2023/24", source: "UNDP Human Development Report" },
];

export const EDUCATION_FACTS = [
  { label: "Adult literacy (15+)", value: "79%", year: 2022, source: "World Bank WDI" },
  { label: "Youth literacy (15–24)", value: "93.4%", year: 2022, source: "World Bank WDI" },
  { label: "Primary enrolment (gross)", value: "106.5%", year: 2024, source: "World Bank WDI" },
  { label: "Secondary enrolment (gross)", value: "64.3%", year: 2024, source: "World Bank WDI" },
  { label: "Tertiary enrolment (gross)", value: "23.7%", year: 2024, source: "World Bank WDI" },
  { label: "Public spending on education", value: "2.0% of GDP", year: 2024, source: "World Bank WDI" },
  { label: "Census literacy (7+)", value: "74.66%", year: 2022, source: "BBS Census 2022" },
  { label: "Pupil–teacher ratio, primary", value: "42 : 1", year: 2023, source: "World Bank WDI via Destatis" },
];

export const ENROLMENT_SERIES = [
  { label: "Primary", value: 106.5 },
  { label: "Secondary", value: 64.3 },
  { label: "Tertiary", value: 23.7 },
];

export const ENERGY_FACTS = [
  { label: "Access to electricity", value: "99.5%", year: 2023, source: "World Bank WDI" },
  { label: "Electricity use per person", value: "603 kWh", year: 2022, source: "World Bank WDI" },
  { label: "Energy use per person", value: "297 kg oil eq.", year: 2022, source: "World Bank WDI" },
  { label: "Renewable share of total energy", value: "25.0%", year: 2021, source: "World Bank WDI (incl. biomass)" },
  { label: "Renewable share of electricity", value: "≈2.1%", year: 2025, source: "Global Carbon Budget via Our World in Data" },
  { label: "CO₂ emissions per person", value: "0.73 tonnes", year: 2023, source: "World Bank" },
  { label: "Total CO₂ emissions", value: "125 Mt CO₂ eq.", year: 2023, source: "World Bank" },
];

export const SOURCES = [
  { name: "World Bank — World Development Indicators", note: "Population, GDP, life expectancy, literacy, enrolment, energy and emissions. CC BY 4.0.", cite: "data.worldbank.org" },
  { name: "Bangladesh Bureau of Statistics (BBS)", note: "Population & Housing Census 2022 (adjusted total 169,828,911), HIES 2022 poverty, monthly CPI inflation, provisional GDP growth.", cite: "bbs.gov.bd" },
  { name: "Bangladesh Bank", note: "Remittance inflows FY2024–25 ($30.33bn), export receipts, monetary data.", cite: "bb.org.bd" },
  { name: "Export Promotion Bureau (EPB)", note: "Merchandise export earnings by product group, FY2024–25 ($48.30bn total).", cite: "epb.gov.bd" },
  { name: "International Labour Organization (ILO)", note: "Modelled unemployment estimates published through the World Bank.", cite: "ilo.org" },
  { name: "UNDP Human Development Report", note: "Human Development Index 0.685, rank 130 (2023/24).", cite: "hdr.undp.org" },
  { name: "Global Carbon Budget / Our World in Data", note: "Renewable share of electricity, ≈2.1% (2025).", cite: "ourworldindata.org" },
];

export const ALL_INDICATORS = [
  ...HEADLINES.map((h) => ({ ...h, category: "Overview" })),
  ...POPULATION_FACTS.map((f) => ({ ...f, category: "Population" })),
  ...ECONOMY_FACTS.map((f) => ({ ...f, category: "Economy" })),
  ...HEALTH_FACTS.map((f) => ({ ...f, category: "Health" })),
  ...EDUCATION_FACTS.map((f) => ({ ...f, category: "Education" })),
  ...ENERGY_FACTS.map((f) => ({ ...f, category: "Energy & environment" })),
];
