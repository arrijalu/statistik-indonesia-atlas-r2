/* Atlas Indonesia — small shared utilities.
   Formatting, tooltips, the animated counters, and the scroll reveal. */

export const D = window.DATA;

/* ---------- formatting ---------- */
export const nf = (n, d = 0) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

/** Format a raw value for display, honouring its unit. Never changes the number. */
export function fmt(value, unit = "", opts = {}) {
  if (value === null || value === undefined) return "—";
  const u = unit.toLowerCase();
  if (u.includes("usd") && value > 1e6) {
    // USD magnitudes: keep the published precision.
    return "$" + nf(value / 1e9, 2) + " bn";
  }
  if (u.includes("trillion idr")) return nf(value, 1) + " tn";
  if (u.includes("million persons")) return nf(value, 2) + " m";
  if (u.includes("billion usd")) return nf(value, 2);
  if (unit === "persons") return nf(value, 0);
  if (unit === "IDR") return "Rp" + nf(value / 1e6, 1) + " m";
  if (unit === "USD") return "$" + nf(value, 1);
  if (u === "index 0-1") return nf(value, 3);
  if (u === "index 0-100") return nf(value, 1);
  if (u.includes("births per woman")) return nf(value, 3);
  if (u.includes("males per 100")) return nf(value, 1);
  if (u === "years") return nf(value, 2);
  // percent-ish and everything else: as many decimals as the source gives.
  const dec = String(value).split(".")[1];
  return nf(value, dec ? dec.length : 0);
}

export function shortNum(n) {
  if (n >= 1e9) return nf(n / 1e9, 2) + " bn";
  if (n >= 1e6) return nf(n / 1e6, 1) + " m";
  if (n >= 1e3) return nf(n / 1e3, 0) + " k";
  return nf(n, 0);
}

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

export function metric(key) {
  return D.metrics.find((m) => m.key === key);
}

/* ---------- tooltips ---------- */
const tip = () => document.getElementById("chart-tooltip");
let tipOwner = null;

export function showTip(evt, kicker, value) {
  const t = tip();
  if (!t) return;
  t.innerHTML = `<span class="tt-k">${esc(kicker)}</span><span class="tt-v">${esc(value)}</span>`;
  t.hidden = false;
  tipOwner = evt.currentTarget || evt.target;
  moveTip(evt);
}

export function moveTip(evt) {
  const t = tip();
  if (!t || t.hidden) return;
  const cx = evt.clientX;
  const cy = evt.clientY;
  if (cx === undefined || cx === 0) return;
  t.style.left = cx + "px";
  t.style.top = cy + "px";
}

export function hideTip() {
  const t = tip();
  if (t) t.hidden = true;
  tipOwner = null;
}

/** Wire hover + keyboard focus tooltips on any SVG nodes carrying data-tip attributes. */
export function wireTips(root, getTip) {
  const nodes = root.querySelectorAll("[data-tip-k]");
  nodes.forEach((node) => {
    node.setAttribute("tabindex", "0");
    const show = (e) => {
      const k = node.getAttribute("data-tip-k");
      const v = node.getAttribute("data-tip-v");
      const r = node.getBoundingClientRect();
      const synth = { clientX: r.left + r.width / 2, clientY: r.top, currentTarget: node };
      showTip(e.type === "focus" ? synth : e, k, v);
    };
    node.addEventListener("pointerenter", show);
    node.addEventListener("pointermove", (e) => moveTip(e));
    node.addEventListener("pointerleave", hideTip);
    node.addEventListener("focus", show);
    node.addEventListener("blur", hideTip);
  });
  void getTip;
}

/* ---------- animated counters ---------- */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

export function animateCounter(el, target, render, duration = 1500) {
  if (reduceMotion.matches) {
    el.textContent = render(target);
    el.dataset.done = "1";
    return;
  }
  const start = performance.now();
  const from = 0;
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  function frame(now) {
    const p = Math.min(1, (now - start) / duration);
    const v = from + (target - from) * ease(p);
    el.textContent = render(p === 1 ? target : v);
    if (p < 1) requestAnimationFrame(frame);
    else { el.textContent = render(target); el.dataset.done = "1"; }
  }
  requestAnimationFrame(frame);
  // Belt and braces: if rAF is throttled or suspended, settle on the exact value.
  setTimeout(() => {
    if (el.dataset.done) return;
    el.textContent = render(target);
    el.dataset.done = "1";
  }, duration + 900);
}

/** Observe counters and run them once when they scroll into view. */
export function armCounters(root = document) {
  const els = [...root.querySelectorAll("[data-count]")];
  if (!els.length) return;

  const renderFor = (el) => {
    const unit = el.getAttribute("data-unit") || "";
    const decimals = Number(el.getAttribute("data-decimals") || 0);
    const prefix = el.getAttribute("data-prefix") || "";
    const suffix = el.getAttribute("data-suffix") || "";
    return (v) => {
      const s = unit === "persons" || unit === "int" ? nf(v, 0) : nf(v, decimals);
      return prefix + s + suffix;
    };
  };

  const run = (el) => {
    if (el.dataset.started) return;   // never restart a counter mid-flight
    el.dataset.started = "1";
    animateCounter(el, Number(el.getAttribute("data-count")), renderFor(el));
  };

  // Force the exact published value, used if the frame loop never finishes.
  const settle = (el) => {
    if (el.dataset.done) return;
    el.dataset.started = "1";
    el.textContent = renderFor(el)(Number(el.getAttribute("data-count")));
    el.dataset.done = "1";
  };

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    els.forEach(settle);
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
    });
  }, { threshold: 0.2 });
  els.forEach((el) => io.observe(el));

  // Safety net: anything still in flight or never visible settles on its exact value.
  setTimeout(() => els.forEach(settle), 4200);
}

/* ---------- reveal ---------- */
export function armReveal(root = document) {
  const els = [...root.querySelectorAll(".reveal")];
  if (!els.length) return;
  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  els.forEach((el) => io.observe(el));
}

/* ---------- theme ---------- */
export function initTheme() {
  const KEY = "atlas-theme";
  const saved = localStorage.getItem(KEY);
  if (saved === "night") document.documentElement.setAttribute("data-theme", "night");
  const sync = () => {
    const night = document.documentElement.getAttribute("data-theme") === "night";
    document.querySelectorAll(".theme-toggle").forEach((b) => {
      b.setAttribute("aria-pressed", night ? "true" : "false");
      const label = b.querySelector(".theme-label");
      if (label) label.textContent = night ? "Day edition" : "Night edition";
      b.setAttribute("aria-label", night ? "Switch to day edition" : "Switch to night edition");
    });
  };
  const toggle = () => {
    const night = document.documentElement.getAttribute("data-theme") === "night";
    document.documentElement.setAttribute("data-theme", night ? "day" : "night");
    localStorage.setItem(KEY, night ? "day" : "night");
    sync();
    document.dispatchEvent(new CustomEvent("atlas:theme"));
  };
  document.querySelectorAll(".theme-toggle").forEach((b) => b.addEventListener("click", toggle));
  sync();
}

/* ---------- page furniture ---------- */
export function sourceLine(parts) {
  return `<p class="source-line"><b>Source:</b> ${parts.map(esc).join(" · ")}</p>`;
}

export const PAGES = [
  { route: "/", title: "Indonesia in 2025" },
  { route: "/figures", title: "Figures & data" },
  { route: "/provinces", title: "Provinces" },
  { route: "/sources", title: "Sources & notes" }
];
