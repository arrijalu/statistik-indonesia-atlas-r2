/* Atlas Indonesia — sources, citation and notes. */

import { D, esc, sourceLine, armReveal } from "./util.js";

const BPS_KEYS = [
  ["population_total", "Total population, 2024"],
  ["population_growth_rate", "Annual population growth rate, 2024"],
  ["sex_ratio", "Population sex ratio, 2024"],
  ["gdp_nominal_idr", "GDP at current prices, 2025"],
  ["gdp_growth", "Real GDP growth, 2025"],
  ["gdp_per_capita_idr", "GDP per capita, 2025"],
  ["gdp_per_capita_usd", "GDP per capita in USD, 2025"],
  ["inflation_2025", "Headline CPI inflation, 2025"],
  ["unemployment_rate", "Open unemployment rate, Feb 2026"],
  ["labour_force_participation", "Labour force participation rate, Feb 2026"],
  ["labour_force", "Labour force, Feb 2026"],
  ["employed", "Employed persons, Feb 2026"],
  ["poverty_rate", "Poverty rate, Sept 2025"],
  ["poor_population", "Number of poor people, Sept 2025"],
  ["gini_ratio", "Gini ratio, Sept 2025"],
  ["exports_total", "Total goods exports, 2025"],
  ["imports_total", "Total goods imports, 2025"],
  ["trade_balance", "Trade balance, 2025"],
  ["exports_processing", "Manufacturing-sector exports, Jan–Nov 2025"],
  ["hdi", "Human Development Index, 2025"],
  ["java_gdp_share", "Java's share of national GDP, 2025"],
  ["__provinces", "Population of all 38 provinces, 2024"]
];

const WB_KEYS = [
  ["female_share", "Female share of population (SP.POP.TOTL.FE.ZS), 2024"],
  ["urban_share", "Urban share of population (SP.URB.TOTL.IN.ZS), 2024"],
  ["age_0_14", "Population aged 0–14 (SP.POP.0014.TO.ZS), 2024"],
  ["age_15_64", "Population aged 15–64 (SP.POP.1564.TO.ZS), 2024"],
  ["age_65_plus", "Population aged 65+ (SP.POP.65UP.TO.ZS), 2024"],
  ["life_expectancy", "Life expectancy at birth (SP.DYN.LE00.IN), 2024"],
  ["fertility_rate", "Total fertility rate (SP.DYN.TFRT.IN), 2024"],
  ["gdp_nominal_usd", "GDP at current prices, USD (NY.GDP.MKTP.CD), 2024"],
  ["gdp_growth_2024", "Real GDP growth (NY.GDP.MKTP.KD.ZG), 2024"],
  ["literacy_rate", "Adult literacy rate (SE.ADT.LITR.ZS), 2020"],
  ["internet_users", "Individuals using the internet (IT.NET.USER.ZS), 2024"],
  ["manufacturing_share_gdp", "Manufacturing share of GDP (NV.IND.MANF.ZS), 2024"],
  ["agriculture_share_gdp", "Agriculture share of GDP (NV.AGR.TOTL.ZS), 2024"]
];

export function renderSources(root) {
  const bps = D.sources.bps, wb = D.sources.wb;

  root.innerHTML = `
    <section class="hero">
      <p class="eyebrow">Sources &amp; notes</p>
      <h1>Who publishes<br><em>these figures</em></h1>
      <p class="standfirst">Every number on this site comes from one of two publishers. Each is listed below with the exact metric it backs. The atlas itself is an independent presentation — it is not a BPS product, and it is not endorsed by either institution.</p>
    </section>

    <section class="block" aria-labelledby="pub-title">
      <div class="block-head">
        <div>
          <span class="kicker">Publishers</span>
          <h2 id="pub-title">The two sources</h2>
        </div>
        <p>Figures are reproduced as published; only the national-share percentages in the province explorer are derived here.</p>
      </div>
      <div class="source-cards">
        <article class="source-card">
          <span class="sc-k">Publisher 01</span>
          <h3>${esc(bps.name)}</h3>
          <p class="sc-abbr">${esc(bps.abbr)} · the national statistical office</p>
          <p>${esc(bps.role)}</p>
          <ul class="sc-list">
            ${BPS_KEYS.map(([k, label]) => `<li><span>${k === "__provinces" ? "38" : "·"}</span>${esc(label)}</li>`).join("")}
          </ul>
          <p class="sc-cite">${esc(bps.cite)}</p>
        </article>
        <article class="source-card">
          <span class="sc-k">Publisher 02</span>
          <h3>${esc(wb.name)}</h3>
          <p class="sc-abbr">${esc(wb.abbr)} · international series</p>
          <p>${esc(wb.role)}</p>
          <ul class="sc-list">
            ${WB_KEYS.map(([k, label]) => `<li><span>·</span>${esc(label)}</li>`).join("")}
          </ul>
          <p class="sc-cite">${esc(wb.cite)}</p>
        </article>
      </div>
    </section>

    <section class="block" aria-labelledby="cite-title">
      <div class="block-head">
        <div>
          <span class="kicker">How to cite</span>
          <h2 id="cite-title">Citing a figure</h2>
        </div>
      </div>
      <div class="two-col">
        <div class="prose">
          <p>Cite the original publisher, not this atlas. Each metric table row carries the publisher and the period; the two templates below cover the common cases.</p>
          <p>If you are citing the atlas's presentation itself — the derived national shares, the charts, the table — cite the atlas and note that the underlying figures are BPS and World Bank.</p>
        </div>
        <div>
          <div class="cite-block"><span class="cb-k">For a BPS figure</span>BPS-Statistics Indonesia. (2026). <em>[Release or table title]</em>. Jakarta: BPS. Retrieved from the BPS release page listed for the metric.</div>
          <div class="cite-block"><span class="cb-k">For a World Bank figure</span>World Bank. (2026). <em>World Development Indicators</em> [Data set], indicator [WDI code], Indonesia. Washington, DC: The World Bank.</div>
          <div class="cite-block"><span class="cb-k">For this atlas</span>Atlas Indonesia. (2026). <em>Indonesia: a statistical portrait</em> [Independent presentation]. Figures from BPS-Statistics Indonesia and the World Bank.</div>
        </div>
      </div>
    </section>

    <section class="block" aria-labelledby="notes-title">
      <div class="block-head">
        <div>
          <span class="kicker">Method &amp; caveats</span>
          <h2 id="notes-title">Notes on the numbers</h2>
        </div>
      </div>
      <div class="prose">
        <p>The rule followed throughout: every value is a figure published by the named publisher for the stated period. No estimates, no interpolation. Where the source file records a disagreement between publishers, the BPS figure is shown as the headline and the other value is recorded as a footnote on the figures page.</p>
        <h3>Derived values</h3>
        <p>The only computed numbers on the site are the national population shares in the province explorer and the island-group totals. Both are arithmetic from published BPS provincial populations and the BPS 2024 national projection, and both are labelled <em>derived</em> where they appear.</p>
        <h3>Two figures deliberately omitted</h3>
        <p>Median age and the SUPAS 2025 population total are not shown anywhere as numbers. No BPS or World Bank page carrying them was opened during compilation, so they are left blank rather than approximated. The reasons are recorded on the figures page.</p>
        <h3>An independent presentation</h3>
        <p>This site is not a BPS product and is not endorsed by BPS-Statistics Indonesia or the World Bank. It reproduces their published figures for public understanding. Any error in transcription is the atlas's, not the publishers'.</p>
      </div>
      <div class="note-box">
        <b>Independence notice.</b> Atlas Indonesia is an independent editorial presentation. BPS-Statistics Indonesia and the World Bank publish the figures; they did not produce, review or endorse this site.
      </div>
      ${sourceLine(["Compiled 25 November 2026. Publishers: BPS-Statistics Indonesia; World Bank World Development Indicators."])}
    </section>
  `;
  armReveal(root);
}
