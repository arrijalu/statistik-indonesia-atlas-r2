/* Atlas Indonesia — home: "Indonesia in 2025".
   Six counters, then the charts, then a province teaser. */

import { D, fmt, nf, esc, metric, sourceLine, armCounters, armReveal, shortNum } from "./util.js";
import { barChart, lineChart, donutChart, responsiveCharts } from "./charts.js";

const COUNTERS = [
  { key: "population_total", label: "Total population", decimals: 0, unitLabel: "persons", render: (v) => nf(v, 0) },
  { key: "gdp_nominal_idr", label: "GDP at current prices", decimals: 1, unitLabel: "trillion IDR", render: (v) => nf(v, 1) },
  { key: "gdp_growth", label: "Real GDP growth", decimals: 2, unitLabel: "% y-o-y", render: (v) => nf(v, 2) },
  { key: "poverty_rate", label: "Poverty rate", decimals: 2, unitLabel: "% of population", render: (v) => nf(v, 2) },
  { key: "inflation_2025", label: "CPI inflation", decimals: 2, unitLabel: "% calendar 2025", render: (v) => nf(v, 2) },
  { key: "hdi", label: "Human Development Index", decimals: 1, unitLabel: "index 0-100", render: (v) => nf(v, 1) }
];

export function renderHome(root) {
  const top = [...D.provinces].sort((a, b) => b.population - a.population).slice(0, 6);
  const maxPop = top[0].population;
  const natPop = metric("population_total").value;

  root.innerHTML = `
    <section class="hero">
      <p class="eyebrow">National statistical portrait · 2020–2026</p>
      <h1>Indonesia, measured<br><em>at the national scale</em></h1>
      <p class="standfirst">Thirty-four published figures and thirty-eight provinces, drawn only from BPS-Statistics Indonesia and the World Bank. Every number carries its year and its publisher; nothing here is estimated.</p>
      <div class="hero-meta">
        <span>34 indicators</span>
        <span>38 provinces</span>
        <span>5 time series</span>
        <span>Compiled 25 Nov 2026</span>
      </div>
    </section>

    <section class="band" aria-labelledby="band-title">
      <div class="band-head">
        <h2 id="band-title">Indonesia in 2025</h2>
        <span>Scroll to animate · final values exact</span>
      </div>
      <div class="counters">
        ${COUNTERS.map((c) => {
          const m = metric(c.key);
          return `<div class="counter">
            <span class="c-label">${esc(c.label)}</span>
            <span class="c-value" data-count="${m.value}" data-decimals="${c.decimals}" aria-label="${esc(fmt(m.value, m.unit))} ${esc(m.unit)}">0</span>
            <span class="c-unit">${esc(c.unitLabel)}</span>
            <span class="c-meta">${esc(m.year)} · ${esc(shortPublisher(m.publisher))}</span>
          </div>`;
        }).join("")}
      </div>
      ${sourceLine([
        "BPS-Statistics Indonesia — population projection (SP2020), mid-2024; GDP 2025 release; poverty Sept 2025; CPI Dec 2025; IPM 2025."
      ])}
    </section>

    <section class="block" aria-labelledby="charts-title">
      <div class="block-head">
        <div>
          <span class="kicker">The record, 2020–2026</span>
          <h2 id="charts-title">Five years in three charts</h2>
        </div>
        <a class="text-link" href="#/figures">All figures &amp; the data table</a>
      </div>

      <div class="chart-grid wide-left">
        <figure class="figure reveal">
          <div class="figure-head">
            <div>
              <h3>Real GDP growth</h3>
              <p class="f-sub">Annual percent change, 2020–2025. The 2020 contraction is the pandemic year.</p>
            </div>
            <span class="f-unit">% y-o-y</span>
          </div>
          <div class="chart-host" id="chart-gdp" role="img" aria-label="Bar chart of real GDP growth by year"></div>
          <div class="chart-legend"><span><i class="sw teal"></i>Annual growth</span><span><i class="sw ochre"></i>Latest year</span><span><i class="sw neg"></i>Contraction</span></div>
        </figure>

        <figure class="figure reveal">
          <div class="figure-head">
            <div>
              <h3>Age structure</h3>
              <p class="f-sub">Share of total population by broad age band, 2024.</p>
            </div>
            <span class="f-unit">% of total</span>
          </div>
          <div class="chart-host" id="chart-age" role="img" aria-label="Donut chart of age structure"></div>
          <div class="chart-legend" id="age-legend"></div>
        </figure>
      </div>

      <div class="chart-grid" style="margin-top: clamp(18px,2.6vw,34px)">
        <figure class="figure reveal">
          <div class="figure-head">
            <div>
              <h3>Poverty rate</h3>
              <p class="f-sub">Share of population below the national poverty line, Susenas rounds.</p>
            </div>
            <span class="f-unit">% of population</span>
          </div>
          <div class="chart-host" id="chart-poverty" role="img" aria-label="Line chart of poverty rate"></div>
        </figure>

        <figure class="figure reveal">
          <div class="figure-head">
            <div>
              <h3>Inflation</h3>
              <p class="f-sub">Calendar-year CPI inflation, 2020–2025.</p>
            </div>
            <span class="f-unit">% per year</span>
          </div>
          <div class="chart-host" id="chart-inflation" role="img" aria-label="Line chart of inflation"></div>
        </figure>
      </div>

      ${sourceLine([
        "BPS-Statistics Indonesia — GDP growth 2020–2023 & 2025, poverty Susenas, CPI annual releases; World Bank WDI NY.GDP.MKTP.KD.ZG for 2024 growth, SP.POP.0014/1564/65UP for age structure."
      ])}
    </section>

    <section class="block" aria-labelledby="prov-title">
      <div class="block-head">
        <div>
          <span class="kicker">Population geography</span>
          <h2 id="prov-title">Where 281.6 million people live</h2>
        </div>
        <a class="text-link" href="#/provinces">Open the province explorer</a>
      </div>
      <div class="two-col">
        <div class="prose">
          <p>Indonesia's population is not spread evenly. Six provinces hold a large share of the national total, and the island of Java alone accounts for 56.93% of GDP. The explorer lets you pick any of the 38 provinces to see its population, its derived share of the national total, and how it compares with the largest.</p>
          <p>The bars opposite are the six most populous provinces as published by BPS for 2024. Shares shown in the explorer are derived from BPS's national projection and are labelled as such.</p>
        </div>
        <div>
          <div class="d-bars" style="gap:12px">
            ${top.map((p) => `
              <div class="d-bar-row">
                <span class="b-name" title="${esc(p.name)}">${esc(p.name)}</span>
                <span class="d-bar-track"><span class="d-bar-fill" style="width:${(p.population / maxPop) * 100}%;background:${p.name === "Jawa Barat" ? "var(--teal)" : "var(--bar-alt)"}"></span></span>
                <span class="b-val">${nf(p.population / 1e6, 1)} m</span>
              </div>`).join("")}
          </div>
          <p class="d-note">Bars scaled to Jawa Barat, the largest province. Figures are BPS mid-2024 population. National total for comparison: ${nf(natPop, 0)}.</p>
        </div>
      </div>
      ${sourceLine(["BPS-Statistics Indonesia — population by province, 2024 (SP2020 projection)."])}
    </section>
  `;

  armCounters(root);
  armReveal(root);

  const draw = () => {
    const gdp = D.series.gdp_growth.map((d) => ({ label: String(d.year), value: d.value }));
    barChart(document.getElementById("chart-gdp"), {
      data: gdp, unit: "% y-o-y", height: 258,
      fmtVal: (v) => nf(v, 1),
      kicker: "Real GDP growth, ",
      ariaLabel: "Real GDP growth by year, 2020 to 2025"
    });

    const pov = D.series.poverty.map((d) => ({ label: d.period, value: d.value }));
    lineChart(document.getElementById("chart-poverty"), {
      data: pov, unit: "% of population", height: 246,
      fmtVal: (v) => nf(v, 2),
      kicker: "Poverty rate, ",
      ariaLabel: "Poverty rate, September 2024 to March 2026"
    });

    const inf = D.series.inflation.map((d) => ({ label: String(d.year), value: d.value }));
    lineChart(document.getElementById("chart-inflation"), {
      data: inf, unit: "% per year", height: 246,
      fmtVal: (v) => nf(v, 1),
      kicker: "Inflation, ",
      color: "var(--ochre)",
      ariaLabel: "CPI inflation by year, 2020 to 2025"
    });

    const segs = [
      { label: "Aged 0–14", value: metric("age_0_14").value, color: "var(--teal)" },
      { label: "Aged 15–64", value: metric("age_15_64").value, color: "var(--ochre)" },
      { label: "Aged 65+", value: metric("age_65_plus").value, color: "var(--bar-alt)" }
    ];
    donutChart(document.getElementById("chart-age"), {
      segments: segs,
      centerTop: "68.11%",
      centerBottom: "AGED 15–64",
      height: 250,
      ariaLabel: "Age structure donut: 24.6% aged 0-14, 68.11% aged 15-64, 7.29% aged 65 and over"
    });
    const legend = document.getElementById("age-legend");
    if (legend) {
      legend.innerHTML = segs.map((s) => `<span><i class="sw" style="background:${s.color}"></i>${esc(s.label)} · ${nf(s.value, 2)}%</span>`).join("");
    }
  };
  draw();
  responsiveCharts(draw);
}

function shortPublisher(p) {
  if (p.startsWith("BPS")) return "BPS";
  if (p.startsWith("World Bank")) return "World Bank";
  return p;
}
