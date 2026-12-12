import { additions, artwork, collection } from "./essentials.mjs";

const aliases = {
  Back: "previous chevron left", Forward: "next chevron right", More: "ellipsis options",
  Grid: "tiles layout", "Open externally": "external link new window", Location: "map marker gps",
  Expand: "fullscreen maximize", Collapse: "exit fullscreen minimize", Menu: "hamburger",
  Search: "find magnifier", Add: "plus new create", Close: "cancel dismiss x", Check: "done tick",
  Edit: "pencil write", Delete: "trash remove bin", Minus: "subtract remove", Copy: "duplicate",
  Paste: "clipboard", Cut: "scissors", Link: "url chain", Send: "paper plane", Save: "disk",
  Subtitles: "captions cc", Queue: "playlist", Volume: "sound speaker", Mute: "silent",
  Cast: "stream display", Microphone: "mic audio", Speed: "gauge playback", Waveform: "audio levels",
  Book: "read", Bookshelf: "library books", Bookmark: "save ribbon", Chapters: "contents list",
  Highlights: "marker", Font: "typeface", "Text size": "typography", Pen: "nib write",
  "Numbered list": "ordered", Translate: "language", Settings: "gear preferences",
  "Wi-Fi": "wifi wireless network", Phone: "mobile device", Monitor: "screen desktop display",
  Processor: "cpu chip", Terminal: "shell console", Storage: "drive disk", Database: "sql data",
  Moon: "night dark", Sun: "day light brightness", Headphones: "listen", Document: "file page",
  Calendar: "date", Clock: "time", Mail: "email envelope", Message: "chat bubble",
  Bell: "notifications alert", Person: "account profile", People: "group team", Heart: "like favorite",
  Star: "favourite favorite rating", Photo: "picture image", Eye: "view visible show", Box: "package",
};
const svg = key => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${artwork[key]}</svg>`;
const groups = Object.entries(collection).map(([group, items]) =>
  `<section data-group="${group}"><h2>${group}</h2><div class="grid">${Object.keys(items).map(name =>
    `<button type="button" aria-label="${name}" data-key="${name}" data-terms="${name} ${aliases[name] ?? ""}"${Object.hasOwn(additions[group], name) ? " data-new" : ""}>${svg(name)}<small>${name}</small></button>`).join("")}</div></section>`).join("");

export const library = `<div class="filters">
<input id="query" type="search" placeholder="Search icons" aria-label="Search icons">
<select id="family" aria-label="Family"><option value="">All families</option>${Object.keys(collection).map(name => `<option>${name}</option>`).join("")}</select>
<label><input type="checkbox" id="recent">New only</label>
<output id="count"></output></div>
<article>${groups}</article>
<dialog aria-labelledby="name">
<form method="dialog"><button aria-label="Close preview">Close</button></form>
<h2 id="name"></h2>
<div class="sample"></div>
<div class="sizes"></div>
<div class="samples"><span></span><b></b></div>
<label id="save-state" hidden><input type="checkbox" id="saved">Saved</label>
<div class="step"><button id="prev">← Previous</button><button id="next">Next →</button></div>
</dialog>
<template id="saved-icon">${svg("Saved")}</template>
<script>
{
  const get = id => document.getElementById(id);
  const dialog = document.querySelector("dialog");
  const clean = text => text.toLowerCase().replace(/[^a-z0-9]/g, "");
  let matches, index;
  function filter() {
    const term = clean(get("query").value);
    matches = [];
    for (const group of document.querySelectorAll("[data-group]")) {
      const selected = !get("family").value || group.dataset.group === get("family").value;
      for (const item of group.querySelectorAll("button")) {
        item.hidden = !selected || (get("recent").checked && !item.hasAttribute("data-new")) ||
          !clean(item.dataset.terms).includes(term);
        if (!item.hidden) matches.push(item);
      }
      group.hidden = !group.querySelector("button:not([hidden])");
    }
    get("count").textContent = matches.length ? matches.length + (matches.length === 1 ? " icon" : " icons") : "No matches";
  }
  function preview() {
    const item = matches[index];
    const name = item.dataset.key;
    get("name").textContent = name;
    get("save-state").hidden = name !== "Bookmark";
    const source = name === "Bookmark" && get("saved").checked
      ? get("saved-icon").content.querySelector("svg") : item.querySelector("svg");
    for (const slot of dialog.querySelectorAll(".sample, .samples > *")) {
      slot.replaceChildren(source.cloneNode(true));
    }
    dialog.querySelector(".sizes").replaceChildren(...[12,16,20,24,32,48].map(size => {
      const cell = document.createElement("div");
      const icon = source.cloneNode(true);
      icon.style.setProperty("--size", size + "px");
      cell.append(icon, String(size));
      return cell;
    }));
    get("prev").disabled = get("next").disabled = matches.length < 2;
  }
  function step(delta) {
    index = (index + delta + matches.length) % matches.length;
    preview();
  }
  for (const id of ["query","family","recent"]) get(id).oninput = filter;
  document.querySelector("article").onclick = event => {
    const item = event.target.closest("[data-key]");
    if (!item) return;
    index = matches.indexOf(item);
    preview();
    dialog.showModal();
  };
  get("saved").onchange = preview;
  get("prev").onclick = () => step(-1);
  get("next").onclick = () => step(1);
  dialog.onkeydown = event => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  };
  get("recent").checked = location.hash === "#new";
  filter();
}
</script>`;
