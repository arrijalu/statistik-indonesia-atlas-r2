/* Atlas Indonesia — hand-built SVG charts. No library.
   Each chart measures its host and renders at real pixel widths, so 10px labels
   stay 10px on a 390px phone instead of shrinking with a viewBox. */

import { nf, showTip, moveTip, hideTip } from "./util.js";

const NS = "http://www.w3.org/2000/svg";
const el = (name, attrs = {}) => {
  const n = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
};
const txt = (s, attrs = {}) => {
  const n = el("text", attrs);
  n.textContent = s;
  return n;
};

function niceTicks(min, max, count = 4) {
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  const raw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = (norm >= 7.5 ? 10 : norm >= 3.5 ? 5 : norm >= 1.5 ? 2 : 1) * mag;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const out = [];
  for (let v = lo; v <= hi + step * 0.001; v += step) out.push(Number(v.toFixed(10)));
  return out;
}

function tooltipWire(node, kicker, value) {
  node.setAttribute("data-tip-k", kicker);
  node.setAttribute("data-tip-v", value);
  node.setAttribute("tabindex", "0");
  node.setAttribute("role", "img");
  node.setAttribute("aria-label", `${kicker}: ${value}`);
  node.addEventListener("pointerenter", (e) => showTip(e, kicker, value));
  node.addEventListener("pointermove", moveTip);
  node.addEventListener("pointerleave", hideTip);
  node.addEventListener("focus", (e) => {
    const r = node.getBoundingClientRect();
    showTip({ clientX: r.left + r.width / 2, clientY: r.top, currentTarget: node }, kicker, value);
  });
  node.addEventListener("blur", hideTip);
}

/* ---------------------------------------------------------------- bar chart */
export function barChart(host, opts) {
  const { data, unit, fmtVal, kicker = "", height = 250, highlightLast = true } = opts;
  const W = Math.max(240, host.clientWidth);
  const narrow = W < 420;
  const m = { t: 26, r: narrow ? 8 : 14, b: 34, l: narrow ? 34 : 46 };
  const H = height;
  const iw = W - m.l - m.r;
  const ih = H - m.t - m.b;

  const values = data.map((d) => d.value);
  const min = Math.min(0, ...values);
  const max = Math.max(...values);
  const ticks = niceTicks(min, max, narrow ? 3 : 4);
  const lo = ticks[0], hi = ticks[ticks.length - 1];
  const y = (v) => m.t + ih - ((v - lo) / (hi - lo)) * ih;
  const band = iw / data.length;
  const bw = Math.min(narrow ? 34 : 56, band * 0.58);

  host.innerHTML = "";
  const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "group" });
  svg.setAttribute("aria-label", opts.ariaLabel || "Bar chart");

  ticks.forEach((t) => {
    svg.appendChild(el("line", { class: t === 0 ? "zero-line" : "grid-line", x1: m.l, x2: W - m.r, y1: y(t), y2: y(t) }));
    svg.appendChild(txt(fmtVal ? fmtVal(t) : nf(t), { class: "tick-label", x: m.l - 7, y: y(t) + 3.5, "text-anchor": "end" }));
  });

  data.forEach((d, i) => {
    const cx = m.l + band * i + band / 2;
    const top = Math.min(y(d.value), y(0));
    const h = Math.max(1.5, Math.abs(y(d.value) - y(0)));
    const bar = el("rect", {
      class: "bar" + (d.value < 0 ? " is-neg" : ""),
      x: cx - bw / 2, y: top, width: bw, height: h, rx: 0
    });
    if (highlightLast && i === data.length - 1 && d.value >= 0) bar.style.fill = "var(--ochre)";
    tooltipWire(bar, `${kicker}${d.label}`, `${fmtVal ? fmtVal(d.value) : nf(d.value)} ${unit}`);
    svg.appendChild(bar);
    // value on top of the bar, only if it fits
    if (!narrow || data.length <= 5) {
      svg.appendChild(txt(fmtVal ? fmtVal(d.value) : nf(d.value), {
        class: "val-label", x: cx, y: d.value < 0 ? top + h + 12 : top - 6, "text-anchor": "middle"
      }));
    }
    const showLabel = !narrow || data.length <= 6 || i % 2 === 0;
    if (showLabel) {
      svg.appendChild(txt(d.label, {
        class: "x-label", x: cx, y: H - 14, "text-anchor": "middle"
      }));
    }
  });

  svg.appendChild(el("line", { class: "axis-line", x1: m.l, x2: W - m.r, y1: y(lo), y2: y(lo) }));
  host.appendChild(svg);
  return svg;
}

/* --------------------------------------------------------------- line chart */
export function lineChart(host, opts) {
  const { data, unit, fmtVal, kicker = "", height = 250, color = "var(--teal)", area = true } = opts;
  const W = Math.max(240, host.clientWidth);
  const narrow = W < 420;
  const m = { t: 28, r: narrow ? 12 : 18, b: 34, l: narrow ? 34 : 46 };
  const H = height;
  const iw = W - m.l - m.r;
  const ih = H - m.t - m.b;

  const values = data.map((d) => d.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const pad = (max - min) * 0.28 || 0.5;
  const ticks = niceTicks(min - pad, max + pad, narrow ? 3 : 4);
  const lo = ticks[0], hi = ticks[ticks.length - 1];
  const y = (v) => m.t + ih - ((v - lo) / (hi - lo)) * ih;
  const x = (i) => m.l + (data.length === 1 ? iw / 2 : (iw / (data.length - 1)) * i);

  host.innerHTML = "";
  const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "group" });
  svg.setAttribute("aria-label", opts.ariaLabel || "Line chart");

  ticks.forEach((t) => {
    svg.appendChild(el("line", { class: "grid-line", x1: m.l, x2: W - m.r, y1: y(t), y2: y(t) }));
    svg.appendChild(txt(fmtVal ? fmtVal(t) : nf(t), { class: "tick-label", x: m.l - 7, y: y(t) + 3.5, "text-anchor": "end" }));
  });

  const pts = data.map((d, i) => [x(i), y(d.value)]);
  if (area) {
    const ap = `M ${pts[0][0]} ${y(lo)} L ` + pts.map((p) => `${p[0]} ${p[1]}`).join(" L ") + ` L ${pts[pts.length - 1][0]} ${y(lo)} Z`;
    svg.appendChild(el("path", { class: "line-area", d: ap }));
  }
  const dstr = "M " + pts.map((p) => `${p[0]} ${p[1]}`).join(" L ");
  svg.appendChild(el("path", { class: "line-path", d: dstr, stroke: color }));

  data.forEach((d, i) => {
    const [px, py] = pts[i];
    const dot = el("circle", { class: "dot", cx: px, cy: py, r: 4.2, stroke: color });
    tooltipWire(dot, `${kicker}${d.label}`, `${fmtVal ? fmtVal(d.value) : nf(d.value)} ${unit}`);
    svg.appendChild(dot);
    svg.appendChild(txt(fmtVal ? fmtVal(d.value) : nf(d.value), {
      class: "val-label", x: px, y: py - 12, "text-anchor": "middle"
    }));
    const showLabel = !narrow || data.length <= 4 || i % 2 === 0;
    if (showLabel) {
      svg.appendChild(txt(d.label, { class: "x-label", x: px, y: H - 14, "text-anchor": "middle" }));
    }
  });

  host.appendChild(svg);
  return svg;
}

/* -------------------------------------------------------------------- donut */
export function donutChart(host, opts) {
  const { segments, centerTop, centerBottom, unit = "%", height = 250 } = opts;
  const W = Math.max(240, host.clientWidth);
  const narrow = W < 420;
  const H = height;
  const R = Math.min((H - 30) / 2, narrow ? 78 : 92);
  const cx = narrow ? W / 2 : R + 18;
  const cy = H / 2;
  const r0 = R * 0.6;

  host.innerHTML = "";
  const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "group" });
  svg.setAttribute("aria-label", opts.ariaLabel || "Donut chart");

  const total = segments.reduce((s, x) => s + x.value, 0);
  let a0 = -Math.PI / 2;
  segments.forEach((seg) => {
    const frac = seg.value / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const p = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    const [x0, y0] = p(R, a0);
    const [x1, y1] = p(R, a1);
    const [x2, y2] = p(r0, a1);
    const [x3, y3] = p(r0, a0);
    const d = `M ${x0} ${y0} A ${R} ${R} 0 ${large} 1 ${x1} ${y1} L ${x2} ${y2} A ${r0} ${r0} 0 ${large} 0 ${x3} ${y3} Z`;
    const path = el("path", { class: "donut-seg", d, fill: seg.color });
    tooltipWire(path, seg.label, `${nf(seg.value, 2)}${unit}`);
    svg.appendChild(path);
    a0 = a1;
  });

  svg.appendChild(txt(centerTop, { class: "donut-center", x: cx, y: cy + 2, "text-anchor": "middle", "font-size": narrow ? 22 : 26 }));
  svg.appendChild(txt(centerBottom, { class: "donut-center-sub", x: cx, y: cy + 18, "text-anchor": "middle" }));

  // legend
  const lx = narrow ? W / 2 : R * 2 + 44;
  let ly = narrow ? H - 2 : cy - (segments.length * 26) / 2 + 8;
  segments.forEach((seg) => {
    if (narrow) {
      // horizontal legend under the donut is handled by the caller's flex legend
      return;
    }
    svg.appendChild(el("rect", { x: lx, y: ly - 9, width: 9, height: 9, fill: seg.color }));
    svg.appendChild(txt(seg.label, { class: "donut-label", x: lx + 15, y: ly - 1 }));
    svg.appendChild(txt(`${nf(seg.value, 2)}%`, { class: "donut-val", x: W - 8, y: ly - 1, "text-anchor": "end" }));
    ly += 26;
  });

  host.appendChild(svg);
  return svg;
}

/** Re-render every chart in a page when the width actually changes. */
export function responsiveCharts(renderAll) {
  let last = window.innerWidth;
  let t;
  const onResize = () => {
    clearTimeout(t);
    t = setTimeout(() => {
      if (Math.abs(window.innerWidth - last) < 24) return;
      last = window.innerWidth;
      hideTip();
      renderAll();
    }, 180);
  };
  window.addEventListener("resize", onResize);
  return () => window.removeEventListener("resize", onResize);
}
