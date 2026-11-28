/* Atlas Indonesia — the data layer.
   Every value below is copied exactly from the compiled source file
   (BPS-Statistics Indonesia, World Bank WDI, compiled 25 Nov 2026).
   Nothing here is estimated, rounded or interpolated. Derived values are
   computed in the UI and labelled "derived". */
window.DATA = {
  meta: {
    country: "Indonesia",
    iso3: "IDN",
    compiled: "2026-11-25",
    rule: "Every value is a figure published by the named publisher for the stated period. No estimates, no interpolation. Derived values are labelled 'derived'."
  },

  metrics: [
    { key: "population_total", label: "Total population", value: 281603800, unit: "persons", year: "2024", publisher: "BPS-Statistics Indonesia", note: "BPS projection (SP2020), mid-year June 2024. Table row 'Indonesia': 281,603.8 thousand." },
    { key: "population_growth_rate", label: "Annual population growth rate", value: 1.11, unit: "% per year", year: "2024", publisher: "BPS-Statistics Indonesia" },
    { key: "sex_ratio", label: "Population sex ratio", value: 102.0, unit: "males per 100 females", year: "2024", publisher: "BPS-Statistics Indonesia" },
    { key: "female_share", label: "Female share of population", value: 49.77, unit: "%", year: "2024", publisher: "World Bank (WDI SP.POP.TOTL.FE.ZS)" },
    { key: "urban_share", label: "Urban share of population", value: 58.75, unit: "%", year: "2024", publisher: "World Bank (WDI SP.URB.TOTL.IN.ZS)" },
    { key: "age_0_14", label: "Population aged 0-14", value: 24.6, unit: "% of total", year: "2024", publisher: "World Bank (WDI SP.POP.0014.TO.ZS)" },
    { key: "age_15_64", label: "Population aged 15-64", value: 68.11, unit: "% of total", year: "2024", publisher: "World Bank (WDI SP.POP.1564.TO.ZS)" },
    { key: "age_65_plus", label: "Population aged 65+", value: 7.29, unit: "% of total", year: "2024", publisher: "World Bank (WDI SP.POP.65UP.TO.ZS)" },
    { key: "life_expectancy", label: "Life expectancy at birth", value: 71.29, unit: "years", year: "2024", publisher: "World Bank (WDI SP.DYN.LE00.IN)" },
    { key: "fertility_rate", label: "Total fertility rate", value: 2.115, unit: "births per woman", year: "2024", publisher: "World Bank (WDI SP.DYN.TFRT.IN)" },
    { key: "gdp_nominal_idr", label: "GDP at current prices", value: 23821.1, unit: "trillion IDR", year: "2025", publisher: "BPS-Statistics Indonesia", note: "Press release: 'PDB atas dasar harga berlaku mencapai Rp23.821,1 triliun'." },
    { key: "gdp_nominal_usd", label: "GDP at current prices", value: 1396301788461.69, unit: "USD", year: "2024", publisher: "World Bank (WDI NY.GDP.MKTP.CD)" },
    { key: "gdp_growth", label: "Real GDP growth", value: 5.11, unit: "% y-o-y", year: "2025", publisher: "BPS-Statistics Indonesia" },
    { key: "gdp_growth_2024", label: "Real GDP growth", value: 5.03, unit: "% y-o-y", year: "2024", publisher: "World Bank (WDI NY.GDP.MKTP.KD.ZG)" },
    { key: "gdp_per_capita_idr", label: "GDP per capita", value: 83700000, unit: "IDR", year: "2025", publisher: "BPS-Statistics Indonesia", note: "Press release: 'PDB per kapita mencapai Rp83,7 juta'." },
    { key: "gdp_per_capita_usd", label: "GDP per capita", value: 5083.4, unit: "USD", year: "2025", publisher: "BPS-Statistics Indonesia" },
    { key: "inflation_2025", label: "Headline CPI inflation (Dec 2025 y-on-y = calendar-year 2025)", value: 2.92, unit: "%", year: "2025", publisher: "BPS-Statistics Indonesia" },
    { key: "unemployment_rate", label: "Open unemployment rate (TPT)", value: 4.68, unit: "% of labour force", year: "Feb 2026", publisher: "BPS-Statistics Indonesia (SAKERNAS)" },
    { key: "labour_force_participation", label: "Labour force participation rate (TPAK)", value: 70.56, unit: "%", year: "Feb 2026", publisher: "BPS-Statistics Indonesia (SAKERNAS)" },
    { key: "labour_force", label: "Labour force", value: 154.91, unit: "million persons", year: "Feb 2026", publisher: "BPS-Statistics Indonesia (SAKERNAS)" },
    { key: "employed", label: "Employed persons", value: 147.67, unit: "million persons", year: "Feb 2026", publisher: "BPS-Statistics Indonesia (SAKERNAS)" },
    { key: "poverty_rate", label: "Poverty rate (national poverty line)", value: 8.25, unit: "% of population", year: "Sept 2025", publisher: "BPS-Statistics Indonesia" },
    { key: "poor_population", label: "Number of poor people", value: 23.36, unit: "million persons", year: "Sept 2025", publisher: "BPS-Statistics Indonesia" },
    { key: "gini_ratio", label: "Gini ratio (expenditure)", value: 0.363, unit: "index 0-1", year: "Sept 2025", publisher: "BPS-Statistics Indonesia" },
    { key: "exports_total", label: "Total exports (goods)", value: 282.91, unit: "billion USD", year: "2025", publisher: "BPS-Statistics Indonesia", note: "Jan-Dec 2025, +6.15% vs 2024." },
    { key: "imports_total", label: "Total imports (goods)", value: 241.86, unit: "billion USD", year: "2025", publisher: "BPS-Statistics Indonesia", note: "Jan-Dec 2025, +2.83% vs 2024." },
    { key: "trade_balance", label: "Trade balance (goods)", value: 41.05, unit: "billion USD surplus", year: "2025", publisher: "BPS-Statistics Indonesia", note: "Non-oil/gas surplus US$60.75bn, oil/gas deficit US$19.70bn." },
    { key: "exports_processing", label: "Manufacturing-sector exports", value: 205.93, unit: "billion USD", year: "Jan-Nov 2025", publisher: "BPS-Statistics Indonesia", note: "+14.00% y-o-y." },
    { key: "hdi", label: "Human Development Index (IPM)", value: 75.9, unit: "index 0-100", year: "2025", publisher: "BPS-Statistics Indonesia", note: "2024 value 75.02 stated in same release." },
    { key: "literacy_rate", label: "Adult literacy rate (15+)", value: 96.0, unit: "%", year: "2020", publisher: "World Bank (WDI SE.ADT.LITR.ZS)" },
    { key: "internet_users", label: "Individuals using the internet", value: 72.78, unit: "% of population", year: "2024", publisher: "World Bank (WDI IT.NET.USER.ZS, ITU data)" },
    { key: "java_gdp_share", label: "Java's share of national GDP", value: 56.93, unit: "%", year: "2025", publisher: "BPS-Statistics Indonesia", note: "Stated in GDP 2025 release: 'kelompok provinsi di Pulau Jawa ... kontribusi mencapai 56,93 persen'." },
    { key: "manufacturing_share_gdp", label: "Manufacturing share of GDP", value: 18.98, unit: "%", year: "2024", publisher: "World Bank (WDI NV.IND.MANF.ZS)" },
    { key: "agriculture_share_gdp", label: "Agriculture share of GDP", value: 12.61, unit: "%", year: "2024", publisher: "World Bank (WDI NV.AGR.TOTL.ZS)" }
  ],

  provinces: [
    { name: "Aceh", population: 5554800, year: "2024", gdp_share_pct_2024: 1.1, island: "Sumatera" },
    { name: "Sumatera Utara", population: 15588500, year: "2024", gdp_share_pct_2024: 5.21, island: "Sumatera" },
    { name: "Sumatera Barat", population: 5836200, year: "2024", gdp_share_pct_2024: 1.51, island: "Sumatera" },
    { name: "Riau", population: 6728100, year: "2024", gdp_share_pct_2024: 5.05, island: "Sumatera" },
    { name: "Jambi", population: 3724300, year: "2024", gdp_share_pct_2024: 1.47, island: "Sumatera" },
    { name: "Sumatera Selatan", population: 8837300, year: "2024", gdp_share_pct_2024: 3.01, island: "Sumatera" },
    { name: "Bengkulu", population: 2112200, year: "2024", gdp_share_pct_2024: null, island: "Sumatera" },
    { name: "Lampung", population: 9419600, year: "2024", gdp_share_pct_2024: 2.2, island: "Sumatera" },
    { name: "Kepulauan Bangka Belitung", population: 1531500, year: "2024", gdp_share_pct_2024: null, island: "Sumatera" },
    { name: "Kepulauan Riau", population: 2183300, year: "2024", gdp_share_pct_2024: 1.6, island: "Sumatera" },
    { name: "DKI Jakarta", population: 10684900, year: "2024", gdp_share_pct_2024: 16.71, island: "Jawa" },
    { name: "Jawa Barat", population: 50345200, year: "2024", gdp_share_pct_2024: 12.82, island: "Jawa" },
    { name: "Jawa Tengah", population: 37892300, year: "2024", gdp_share_pct_2024: 8.25, island: "Jawa" },
    { name: "DI Yogyakarta", population: 3759500, year: "2024", gdp_share_pct_2024: 0.88, island: "Jawa" },
    { name: "Jawa Timur", population: 41814500, year: "2024", gdp_share_pct_2024: 14.39, island: "Jawa" },
    { name: "Banten", population: 12431400, year: "2024", gdp_share_pct_2024: 3.97, island: "Jawa" },
    { name: "Bali", population: 4433300, year: "2024", gdp_share_pct_2024: 1.36, island: "Bali & Nusa Tenggara" },
    { name: "Nusa Tenggara Barat", population: 5646000, year: "2024", gdp_share_pct_2024: 0.83, island: "Bali & Nusa Tenggara" },
    { name: "Nusa Tenggara Timur", population: 5656000, year: "2024", gdp_share_pct_2024: null, island: "Bali & Nusa Tenggara" },
    { name: "Kalimantan Barat", population: 5695500, year: "2024", gdp_share_pct_2024: null, island: "Kalimantan" },
    { name: "Kalimantan Tengah", population: 2809700, year: "2024", gdp_share_pct_2024: null, island: "Kalimantan" },
    { name: "Kalimantan Selatan", population: 4273400, year: "2024", gdp_share_pct_2024: null, island: "Kalimantan" },
    { name: "Kalimantan Timur", population: 4045900, year: "2024", gdp_share_pct_2024: null, island: "Kalimantan" },
    { name: "Kalimantan Utara", population: 739800, year: "2024", gdp_share_pct_2024: null, island: "Kalimantan" },
    { name: "Sulawesi Utara", population: 2701800, year: "2024", gdp_share_pct_2024: null, island: "Sulawesi" },
    { name: "Sulawesi Tengah", population: 3121800, year: "2024", gdp_share_pct_2024: null, island: "Sulawesi" },
    { name: "Sulawesi Selatan", population: 9463400, year: "2024", gdp_share_pct_2024: null, island: "Sulawesi" },
    { name: "Sulawesi Tenggara", population: 2793100, year: "2024", gdp_share_pct_2024: null, island: "Sulawesi" },
    { name: "Gorontalo", population: 1227800, year: "2024", gdp_share_pct_2024: null, island: "Sulawesi" },
    { name: "Sulawesi Barat", population: 1503200, year: "2024", gdp_share_pct_2024: null, island: "Sulawesi" },
    { name: "Maluku", population: 1945600, year: "2024", gdp_share_pct_2024: null, island: "Maluku" },
    { name: "Maluku Utara", population: 1355600, year: "2024", gdp_share_pct_2024: null, island: "Maluku" },
    { name: "Papua Barat", population: 578700, year: "2024", gdp_share_pct_2024: null, island: "Papua" },
    { name: "Papua Barat Daya", population: 627100, year: "2024", gdp_share_pct_2024: null, island: "Papua" },
    { name: "Papua", population: 1060600, year: "2024", gdp_share_pct_2024: null, island: "Papua" },
    { name: "Papua Selatan", population: 542100, year: "2024", gdp_share_pct_2024: null, island: "Papua" },
    { name: "Papua Tengah", population: 1472900, year: "2024", gdp_share_pct_2024: null, island: "Papua" },
    { name: "Papua Pegunungan", population: 1467000, year: "2024", gdp_share_pct_2024: null, island: "Papua" }
  ],

  series: {
    gdp_growth: [
      { year: 2020, value: -2.07 }, { year: 2021, value: 3.7 }, { year: 2022, value: 5.31 },
      { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 }, { year: 2025, value: 5.11 }
    ],
    inflation: [
      { year: 2020, value: 1.92 }, { year: 2021, value: 1.56 }, { year: 2022, value: 4.21 },
      { year: 2023, value: 3.67 }, { year: 2024, value: 2.18 }, { year: 2025, value: 1.91 }
    ],
    poverty: [
      { period: "Sep 2024", value: 8.57 }, { period: "Mar 2025", value: 8.47 },
      { period: "Sep 2025", value: 8.25 }, { period: "Mar 2026", value: 8.07 }
    ],
    population: [
      { year: 2020, value: 274814866 }, { year: 2021, value: 276758053 }, { year: 2022, value: 278830529 },
      { year: 2023, value: 281190067 }, { year: 2024, value: 283487931 }, { year: 2025, value: 285721236 }
    ],
    hdi: [ { year: 2024, value: 75.02 }, { year: 2025, value: 75.9 } ]
  },

  seriesNotes: {
    gdp_growth: "Annual real GDP growth, percent. BPS releases for 2020-2023 and 2025; the 2024 figure is the World Bank WDI value (NY.GDP.MKTP.KD.ZG) and matches BPS's 5.03%.",
    inflation: "Calendar-year CPI inflation, percent, as published in BPS annual inflation releases (World Bank WDI FP.CPI.TOTL.ZG for 2025 is 1.91%, an annual-average measure — see the conflict note).",
    poverty: "Share of population below the national poverty line, percent, BPS Susenas rounds (September and March).",
    population: "Total population, persons, World Bank WDI SP.POP.TOTL series. BPS's own 2024 projection differs — see the conflict note.",
    hdi: "Human Development Index (IPM), 0-100 scale, BPS."
  },

  conflicts: [
    {
      topic: "Total population 2024",
      values: ["281,603,800 (BPS projection, mid-2024)", "283,487,931 (World Bank WDI, 2024)", "284,670,000 (BPS SUPAS 2025 results, for 2025 — secondary reports only, BPS release page not opened)"],
      explanation: "BPS's official 2024 figure comes from the SP2020-based projection; the World Bank series is a different vintage/estimate. Not reconcilable, both published."
    },
    {
      topic: "Population growth rate",
      values: ["1.11% per year (BPS, 2024 projection)", "1.08% (BPS SUPAS 2025, secondary reports)", "0.81% (World Bank, 2024)"],
      explanation: "BPS 1.11% is a 2020-2024 geometric growth rate; World Bank 0.81% is a year-on-year estimate; SUPAS 2025 reports 1.08% for 2020-2025. Different reference windows."
    },
    {
      topic: "Poverty rate",
      values: ["8.25% (BPS, Sept 2025)", "8.5% (World Bank WDI SI.POV.NAHC, 2025)", "9.0% (World Bank, 2024)"],
      explanation: "Same national poverty line concept but different survey timing/vintage; World Bank rounds to one decimal and lags BPS releases."
    },
    {
      topic: "Unemployment rate",
      values: ["4.68% (BPS SAKERNAS, Feb 2026)", "3.24% (World Bank/ILO modelled estimate, 2025)"],
      explanation: "BPS measures open unemployment (TPT) from its own labour survey twice a year; the World Bank reports an ILO modelled estimate. Definitions and reference periods differ."
    },
    {
      topic: "Inflation 2025",
      values: ["2.92% (BPS, Dec 2025 y-on-y = calendar-year 2025)", "1.91% (World Bank WDI FP.CPI.TOTL.ZG, 2025)"],
      explanation: "BPS headline figure is December-on-December; the World Bank indicator is the annual average CPI change. Both are published; the difference is methodological, not an error."
    },
    {
      topic: "GDP per capita 2025",
      values: ["Rp83.7 million / US$5,083.4 (BPS, 2025)", "US$5,059.6 (World Bank WDI NY.GDP.PCAP.CD, 2025)"],
      explanation: "Different exchange-rate conversion (BPS uses its own annual average; World Bank uses a different conversion factor)."
    }
  ],

  unverified: [
    { key: "median_age", label: "Median age", reason: "No BPS or World Bank page with a median-age figure was opened in this pass; deliberately left blank rather than approximated." },
    { key: "supas2025_population", label: "Population 2025 (SUPAS 2025)", reason: "Secondary sources (Kemenkes, Antara) report 284.67 million and 1.08% growth, but the BPS release page itself could not be opened; treat as UNVERIFIED." }
  ],

  sources: {
    bps: {
      name: "BPS-Statistics Indonesia",
      abbr: "Badan Pusat Statistik",
      role: "National statistical office of Indonesia. Publisher of the population projection, national accounts, CPI, Susenas poverty and Sakernas labour figures.",
      cite: "BPS-Statistics Indonesia. (2026). Statistical releases and tables, as cited on each figure. Jakarta: BPS."
    },
    wb: {
      name: "World Bank",
      abbr: "World Development Indicators",
      role: "Publisher of the international series used for age structure, life expectancy, fertility, GDP in US dollars and a handful of social indicators. WDI codes are given in each publisher label.",
      cite: "World Bank. (2026). World Development Indicators [Data set]. Washington, DC: The World Bank."
    }
  }
};
