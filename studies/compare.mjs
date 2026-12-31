import { cataloguePage } from "../catalogue/build.mjs";
import { library } from "./library.mjs";
import { catalogue } from "./catalogue.mjs";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { baseline, boldCorners, directions, drawings } from "./drawings.mjs";

const page = readFileSync(new URL("comparison.html", import.meta.url), "utf8");
function row(icons, heading) {
  const icon = key => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${icons[key]}</svg>`;
  const grid = Object.keys(icons).map(key =>
    `<div role="img" aria-label="${key}">${icon(key)}<small>${key}</small></div>`).join("");
  return `<section><h2>${heading}</h2>
    <div class="grid">${grid}</div>
    <div class="examples">
      <div aria-label="Toolbar">${icon("Home")}${icon("Search")}${icon("Add")}</div>
      <div>${icon("Book")} Chapter 4 ${icon("Bookmark")}</div>
      <div>${icon("Headphones")}<b>${icon("Play")} Play</b>${icon("Download")}</div>
    </div></section>`;
}
const rows = directions.map((name, i) => row(drawings(i), `${"ABC"[i]} <span>${name}</span>`)).join("");
const out = new URL("../out/", import.meta.url);
mkdirSync(out, { recursive: true });
writeFileSync(new URL("directions.html", out), page.replace("<!-- drawings -->", rows));
const current = page.replace("Icon studies · 01", "Icons · Calibration")
  .replace("Icon studies", "Icons")
  .replace("<!-- drawings -->", row(baseline, "Inkset <span>Calibration set</span>"));
writeFileSync(new URL("baseline.html", out), current);
const family = page.replace("Icon studies · 01", "Icons · Inkset")
  .replace("Icon studies", "Inkset · 36 icons")
  .replace("<!-- drawings -->", catalogue)
  .replace("</style>", readFileSync(new URL("catalogue.css", import.meta.url), "utf8") + "</style>");
writeFileSync(new URL("calibration.html", out), family);
const review = page.replace("Icon studies · 01", "Icons · Essentials")
  .replace("Icon studies", "Inkset · Essentials")
  .replace("<!-- drawings -->", library)
  .replace("</style>", readFileSync(new URL("library.css", import.meta.url), "utf8") + "</style>");
writeFileSync(new URL("essentials.html", out), review);
writeFileSync(new URL("index.html", out), cataloguePage());

const columns = ["Original Bold", "Midpoint", "Soft corners"].map((label, i) => {
  const icons = boldCorners(1 - i / 2);
  const icon = key => `<svg aria-label="${key}" role="img" viewBox="0 0 24 24" fill="currentColor">${icons[key]}</svg>`;
  return `<section><h2>${i + 1} <span>${label}</span></h2>
    <div class="pair">${icon("Home")}${icon("Folder")}</div>
    <div class="strip">${icon("Home")}${icon("Search")}${icon("Folder")}${icon("Add")}</div>
    <div class="strip inverse">${icon("Home")}${icon("Search")}${icon("Folder")}${icon("Add")}</div>
    </section>`;
}).join("");
const corners = page.replace("Icon studies · 01", "Inkset · Home and Folder")
  .replace("Icon studies", "Inkset · Home and Folder")
  .replace("<!-- drawings -->", `<article>${columns}</article>`)
  .replace("</style>", readFileSync(new URL("corners.css", import.meta.url), "utf8") + "</style>");
writeFileSync(new URL("corners.html", out), corners);
