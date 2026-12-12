import { families, icons } from "./family.mjs";

const icon = key => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${icons[key]}</svg>`;
const groups = Object.entries(families).map(([name, group]) =>
  `<section><h2>${name}</h2><div class="grid">${Object.keys(group).map(key =>
    `<div role="img" aria-label="${key}">${icon(key)}<small>${key}</small></div>`).join("")}</div></section>`).join("");

export const catalogue = `<article>${groups}</article>
<section><h2>In context</h2>
<div class="examples">
  <div aria-label="Library toolbar">${icon("Back")}${icon("Grid")}${icon("Search")}${icon("More")}</div>
  <div>${icon("Chapters")} Chapter 4
    <button aria-label="Bookmark" aria-pressed="false" id="bookmark">${icon("Bookmark")}${icon("Saved")}</button>
  </div>
  <div>${icon("Rewind")}<b>${icon("Play")} Play</b>${icon("Next")}</div>
</div></section>
<script>
const bookmark = document.querySelector("#bookmark");
bookmark.onclick = () => bookmark.setAttribute("aria-pressed", String(bookmark.getAttribute("aria-pressed") !== "true"));
</script>`;
