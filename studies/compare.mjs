import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { directions, drawings } from "./drawings.mjs";

const page = readFileSync(new URL("comparison.html", import.meta.url), "utf8");
const rows = directions.map((name, index) => {
  const icons = drawings(index);
  const icon = key => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${icons[key]}</svg>`;
  const grid = Object.keys(icons).map(key =>
    `<div role="img" aria-label="${key}">${icon(key)}<small>${key}</small></div>`).join("");
  return `<section><h2>${"ABC"[index]} <span>${name}</span></h2>
    <div class="grid">${grid}</div>
    <div class="examples">
      <div aria-label="Toolbar">${icon("Home")}${icon("Search")}${icon("Add")}</div>
      <div>${icon("Book")} Chapter 4 ${icon("Bookmark")}</div>
      <div>${icon("Headphones")}<b>${icon("Play")} Play</b>${icon("Download")}</div>
    </div></section>`;
}).join("");
const out = new URL("../out/", import.meta.url);
mkdirSync(out, { recursive: true });
writeFileSync(new URL("index.html", out), page.replace("<!-- drawings -->", rows));
