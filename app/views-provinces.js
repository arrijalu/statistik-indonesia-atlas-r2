/* Atlas Indonesia — province explorer.
   All 38 provinces: search, island filter, sort, and a detail panel with
   population, derived national share, and a bar comparison against the
   largest provinces. */

import { D, nf, esc, metric, sourceLine, armReveal } from "./util.js";

const ISLANDS = ["All", "Sumatera", "Jawa", "Bali & Nusa Tenggara", "Kalimantan", "Sulawesi", "Maluku", "Papua"];

export function renderProvinces(root) {
  const natPop = metric("population_total").value;
  const all = D.provinces.map((p) => ({
    ...p,
    share: (p.population / natPop) * 100
  }));

  root.innerHTML = `
    <section class="hero">
      <p class="eyebrow">Provinces · 38 units</p>
      <h1>Thirty-eight<br><em>provincial units</em></h1>
      <p class="standfirst">Choose a province to see its population, its derived share of the national total, and how it compares with the largest provinces. Population figures are BPS mid-2024 projections; the national share is computed here and labelled <em>derived</em>.</p>
    </section>

    <section class="block" aria-labelledby="exp-title">
      <div class="block-head">
        <div>
          <span class="kicker">Population explorer</span>
          <h2 id="exp-title">Find a province</h2>
        </div>
        <p>Search by name, filter by island group, or reorder the list. Selecting a province updates the panel.</p>
      </div>

      <div class="explorer">
        <div>
          <div class="exp-controls">
            <label class="search-wrap">
              <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M13 13l4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
              <input type="search" id="prov-search" placeholder="Search provinces…" aria-label="Search provinces" autocomplete="off">
            </label>
            <div class="select-wrap">
              <select id="prov-island" aria-label="Filter by island group">
                ${ISLANDS.map((i) => `<option value="${esc(i)}">${esc(i === "All" ? "All island groups" : i)}</option>`).join("")}
              </select>
            </div>
            <div class="select-wrap">
              <select id="prov-sort" aria-label="Sort provinces">
                <option value="pop-desc">Population, high to low</option>
                <option value="pop-asc">Population, low to high</option>
                <option value="name">Name, A to Z</option>
                <option value="share">GDP share, high to low</option>
              </select>
            </div>
          </div>
          <p class="table-count" id="prov-count" role="status" aria-live="polite" style="margin:0 0 10px"></p>
          <div class="prov-list" id="prov-list" role="group" aria-label="Province list"></div>
        </div>

        <div class="detail" id="prov-detail" aria-live="polite"></div>
      </div>
      ${sourceLine(["BPS-Statistics Indonesia — population by province, 2024 (SP2020-based projection). National total used for the derived share: BPS 281,603,800 (2024)."])}
    </section>

    <section class="block" aria-labelledby="grp-title">
      <div class="block-head">
        <div>
          <span class="kicker">Grouped</span>
          <h2 id="grp-title">Population by island group</h2>
        </div>
        <p>Derived sums of the published provincial figures — shown for orientation only.</p>
      </div>
      <div class="d-bars" id="island-bars" style="gap:14px"></div>
      ${sourceLine(["Derived from BPS provincial population, 2024. Sums are arithmetic totals of the published figures and may not match the national projection exactly."])}
    </section>
  `;

  const listEl = document.getElementById("prov-list");
  const countEl = document.getElementById("prov-count");
  const detailEl = document.getElementById("prov-detail");
  const searchEl = document.getElementById("prov-search");
  const islandEl = document.getElementById("prov-island");
  const sortEl = document.getElementById("prov-sort");

  const state = { q: "", island: "All", sort: "pop-desc", selected: "Jawa Barat" };
  const maxPop = Math.max(...all.map((p) => p.population));
  const topSix = [...all].sort((a, b) => b.population - a.population).slice(0, 6);
  const topSixNames = new Set(topSix.map((p) => p.name));

  function visible() {
    let list = all.filter((p) => {
      const okQ = !state.q || p.name.toLowerCase().includes(state.q);
      const okI = state.island === "All" || p.island === state.island;
      return okQ && okI;
    });
    if (state.sort === "pop-desc") list.sort((a, b) => b.population - a.population);
    else if (state.sort === "pop-asc") list.sort((a, b) => a.population - b.population);
    else if (state.sort === "name") list.sort((a, b) => a.name.localeCompare(b.name, "en"));
    else if (state.sort === "share") list.sort((a, b) => (b.gdp_share_pct_2024 ?? -1) - (a.gdp_share_pct_2024 ?? -1));
    return list;
  }

  function drawList() {
    const list = visible();
    countEl.innerHTML = `<b>${list.length}</b> of 38 provinces shown`;
    if (!list.length) {
      listEl.innerHTML = `<p class="prov-empty">No province matches “${esc(state.q)}” in this group.</p>`;
      return;
    }
    listEl.innerHTML = `<ul>${list.map((p) => `
      <li><button type="button" data-name="${esc(p.name)}" aria-pressed="${p.name === state.selected ? "true" : "false"}">
        <span class="p-name">${esc(p.name)}</span>
        <span class="p-pop">${nf(p.population / 1e6, 2)} m</span>
      </button></li>`).join("")}</ul>`;
    listEl.querySelectorAll("button").forEach((b) => {
      b.addEventListener("click", () => {
        state.selected = b.getAttribute("data-name");
        listEl.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", "false"));
        b.setAttribute("aria-pressed", "true");
        drawDetail();
      });
    });
  }

  function drawDetail() {
    const p = all.find((x) => x.name === state.selected) || all[0];
    const comparison = [...topSix];
    if (!comparison.find((c) => c.name === p.name)) comparison.push(p);
    const cmpMax = Math.max(...comparison.map((c) => c.population));
    const rank = [...all].sort((a, b) => b.population - a.population).findIndex((x) => x.name === p.name) + 1;

    detailEl.innerHTML = `
      <p class="d-eyebrow">Province ${String(rank).padStart(2, "0")} of 38 by population</p>
      <h3>${esc(p.name)}</h3>
      <p class="d-island">${esc(p.island)}</p>

      <div class="d-stats">
        <div class="d-stat">
          <div class="s-k">Population</div>
          <div class="s-v">${nf(p.population, 0)}</div>
          <div class="s-u">persons · BPS ${esc(p.year)}</div>
        </div>
        <div class="d-stat">
          <div class="s-k">Share of national total</div>
          <div class="s-v">${nf(p.share, 2)}%</div>
          <div class="s-u">derived · of 281,603,800</div>
        </div>
        <div class="d-stat">
          <div class="s-k">GDP share</div>
          <div class="s-v">${p.gdp_share_pct_2024 === null ? "—" : nf(p.gdp_share_pct_2024, 2) + "%"}</div>
          <div class="s-u">${p.gdp_share_pct_2024 === null ? "not published for this unit" : "BPS 2024"}</div>
        </div>
      </div>

      <p class="d-bar-title">Population against the largest provinces</p>
      <div class="d-bars">
        ${comparison.map((c) => `
          <div class="d-bar-row${c.name === p.name ? " is-self" : ""}">
            <span class="b-name" title="${esc(c.name)}">${esc(c.name)}</span>
            <span class="d-bar-track"><span class="d-bar-fill" style="width:${(c.population / cmpMax) * 100}%"></span></span>
            <span class="b-val">${nf(c.population / 1e6, 1)} m</span>
          </div>`).join("")}
      </div>
      <p class="d-note">Selected province shown in teal. ${topSixNames.has(p.name) ? "This province is already among the six largest." : "Added below the six largest for comparison."} Share of national total is derived from BPS's published provincial population and its 2024 national projection; it is not a BPS-published percentage.</p>
    `;
  }

  searchEl.addEventListener("input", () => { state.q = searchEl.value.trim().toLowerCase(); drawList(); });
  islandEl.addEventListener("change", () => { state.island = islandEl.value; drawList(); });
  sortEl.addEventListener("change", () => { state.sort = sortEl.value; drawList(); });

  drawList();
  drawDetail();

  // island group bars (derived)
  const groups = {};
  all.forEach((p) => { groups[p.island] = (groups[p.island] || 0) + p.population; });
  const entries = Object.entries(groups).sort((a, b) => b[1] - a[1]);
  const gMax = entries[0][1];
  document.getElementById("island-bars").innerHTML = entries.map(([name, pop]) => `
    <div class="d-bar-row" style="grid-template-columns:150px minmax(0,1fr) 96px">
      <span class="b-name">${esc(name)}</span>
      <span class="d-bar-track"><span class="d-bar-fill" style="width:${(pop / gMax) * 100}%;background:var(--bar-alt)"></span></span>
      <span class="b-val">${nf(pop / 1e6, 1)} m · ${nf((pop / natPop) * 100, 1)}%</span>
    </div>`).join("");

  armReveal(root);
}
