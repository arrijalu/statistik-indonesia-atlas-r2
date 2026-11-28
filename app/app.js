/* Atlas Indonesia — entry point and hash router. */

import "./data.js";
import { initTheme } from "./util.js";
import { renderHome } from "./views-home.js";
import { renderFigures } from "./views-figures.js";
import { renderProvinces } from "./views-provinces.js";
import { renderSources } from "./views-sources.js";

const routes = {
  "/": { render: renderHome, title: "Indonesia in 2025" },
  "/figures": { render: renderFigures, title: "Figures & data" },
  "/provinces": { render: renderProvinces, title: "Provinces" },
  "/sources": { render: renderSources, title: "Sources & notes" }
};

const view = document.getElementById("view");

function currentPath() {
  const h = location.hash.replace(/^#/, "");
  if (!h || h === "/") return "/";
  return h.split("?")[0].replace(/\/$/, "") || "/";
}

function setActive(path) {
  document.querySelectorAll("[data-route]").forEach((a) => {
    if (a.getAttribute("data-route") === path) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

function render() {
  const path = currentPath();
  const route = routes[path] || routes["/"];
  setActive(routes[path] ? path : "/");
  document.title = `${route.title} — Atlas Indonesia`;
  view.innerHTML = "";
  route.render(view);
  setActive(routes[path] ? path : "/");
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

initTheme();
window.addEventListener("hashchange", render);
if (!location.hash) location.replace("#/");
render();

// Expose a tiny hook for the screenshot pass / debugging.
window.ATLAS_ROUTES = Object.keys(routes);
