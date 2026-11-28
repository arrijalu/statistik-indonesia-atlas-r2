/* Atlas Indonesia — figures page: the sortable, searchable table of all 34
   published metrics, plus the documented conflicts. */

import { D, fmt, nf, esc, sourceLine, armReveal } from "./util.js";

const COLS = [
  { id: "label", label: "Indicator", type: "text" },
  { id: "value", label: "Value", type: "num" },
  { id: "unit", label: "Unit", type: "text" },
  { id: "year", label: "Period", type: "text" },
  { id: "publisher", label: "Publisher", type: "text" }
];

export function renderFigures(root) {
  root.innerHTML = `
    <section class="hero">
      <p class="eyebrow">Figures &amp; data · 34 indicators</p>
      <h1>The whole table,<br><em>every published figure</em></h1>
      <p class="standfirst">All thirty-four metrics in one sortable, searchable table. Click a column heading to sort; type to filter. Each row keeps the year and the publisher that back it. Values are reproduced exactly as published — never rounded or interpolated here.</p>
    </section>

    <section class="block" aria-labelledby="tbl-title">
      <div class="block-head">
        <div>
          <span class="kicker">Indicator register</span>
          <h2 id="tbl-title">All metrics</h2>
        </div>
        <p>Sort and filter live. Notes appear under each indicator where the source release carries one.</p>
      </div>

      <div class="table-tools">
        <label class="search-wrap">
          <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M13 13l4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
          <input type="search" id="metric-search" placeholder="Search indicators, units, publishers…" aria-label="Search the metrics table" autocomplete="off">
        </label>
        <span class="table-count" id="table-count" role="status" aria-live="polite"></span>
      </div>

      <div class="table-scroll">
        <table class="metrics" id="metrics-table">
          <caption>All 34 published metrics, with value, unit, period and publisher</caption>
          <thead>
            <tr>
              ${COLS.map((c) => `<th scope="col" data-col="${c.id}" aria-sort="none"><button type="button" data-sort="${c.id}">${esc(c.label)}<span class="sort-arrow" aria-hidden="true">↕</span></button></th>`).join("")}
            </tr>
          </thead>
          <tbody id="metrics-body"></tbody>
        </table>
      </div>
      ${sourceLine(["BPS-Statistics Indonesia and World Bank World Development Indicators — see the SOURCES page for each publisher's exact backing metric."])}
    </section>

    <section class="block" aria-labelledby="conf-title">
      <div class="block-head">
        <div>
          <span class="kicker">Where publishers disagree</span>
          <h2 id="conf-title">Documented conflicts</h2>
        </div>
        <p>The BPS figure is the headline on this site. Where another publisher gives a different number, it is shown here rather than hidden.</p>
      </div>
      <div class="conflict-list">
        ${D.conflicts.map((c) => `
          <article class="conflict">
            <div>
              <span class="c-tag">Conflict</span>
              <h3>${esc(c.topic)}</h3>
            </div>
            <div>
              <ul>${c.values.map((v) => `<li>${esc(v)}</li>`).join("")}</ul>
              <p class="explain">${esc(c.explanation)}</p>
            </div>
          </article>`).join("")}
      </div>
      ${sourceLine(["Conflicts list compiled 25 Nov 2026 from the BPS releases and World Bank indicators named in each entry."])}
    </section>

    <section class="block" aria-labelledby="unv-title">
      <div class="block-head">
        <div>
          <span class="kicker">Deliberately blank</span>
          <h2 id="unv-title">Left unverified</h2>
        </div>
        <p>Rather than approximate, these two figures are omitted from the table.</p>
      </div>
      <div class="note-box">
        <b>Not shown anywhere as a number:</b>
        <ul>${D.unverified.map((u) => `<li><b>${esc(u.label)}</b> — ${esc(u.reason)}</li>`).join("")}</ul>
      </div>
    </section>
  `;

  const state = { sort: "label", dir: "asc", q: "" };
  const body = document.getElementById("metrics-body");
  const countEl = document.getElementById("table-count");
  const search = document.getElementById("metric-search");

  const rows = D.metrics.map((m) => ({
    ...m,
    hay: [m.label, m.unit, m.year, m.publisher, m.note || "", m.key].join(" ").toLowerCase()
  }));

  function sortVal(row, col) {
    if (col === "value") return row.value;
    if (col === "label") return row.label.toLowerCase();
    if (col === "unit") return row.unit.toLowerCase();
    if (col === "year") return row.year;
    return row.publisher.toLowerCase();
  }

  function render() {
    let list = rows.filter((r) => !state.q || r.hay.includes(state.q));
    const dir = state.dir === "asc" ? 1 : -1;
    list.sort((a, b) => {
      const va = sortVal(a, state.sort), vb = sortVal(b, state.sort);
      if (typeof va === "number" && typeof vb === "number") return (va - vb) * dir;
      return String(va).localeCompare(String(vb), "en") * dir;
    });

    countEl.innerHTML = `<b>${list.length}</b> of ${rows.length} metrics${state.q ? ` matching “${esc(state.q)}”` : ""}`;

    if (!list.length) {
      body.innerHTML = `<tr class="empty-row"><td colspan="5">No indicator matches “${esc(state.q)}”. Try a publisher name or a unit.</td></tr>`;
      return;
    }

    body.innerHTML = list.map((m) => `
      <tr>
        <td class="metric-label">${esc(m.label)}${m.note ? `<span class="m-note">${esc(m.note)}</span>` : ""}</td>
        <td class="num">${esc(fmt(m.value, m.unit))}</td>
        <td>${esc(m.unit)}<span class="unit-tag">${esc(m.key)}</span></td>
        <td class="yr">${esc(m.year)}</td>
        <td class="pub">${esc(m.publisher)}</td>
      </tr>`).join("");
  }

  document.querySelectorAll("th[data-col]").forEach((th) => {
    const btn = th.querySelector("button");
    btn.addEventListener("click", () => {
      const col = th.getAttribute("data-col");
      if (state.sort === col) state.dir = state.dir === "asc" ? "desc" : "asc";
      else { state.sort = col; state.dir = col === "value" ? "desc" : "asc"; }
      document.querySelectorAll("th[data-col]").forEach((t) => t.setAttribute("aria-sort", "none"));
      th.setAttribute("aria-sort", state.dir === "asc" ? "ascending" : "descending");
      const arrow = th.querySelector(".sort-arrow");
      if (arrow) arrow.textContent = state.dir === "asc" ? "↑" : "↓";
      document.querySelectorAll(".sort-arrow").forEach((a) => {
        if (a !== arrow && a.textContent !== "↕") a.textContent = "↕";
      });
      render();
    });
  });

  search.addEventListener("input", () => {
    state.q = search.value.trim().toLowerCase();
    render();
  });

  // initial sort indicator
  const first = document.querySelector('th[data-col="label"]');
  if (first) {
    first.setAttribute("aria-sort", "ascending");
    first.querySelector(".sort-arrow").textContent = "↑";
  }
  render();
  armReveal(root);
}
