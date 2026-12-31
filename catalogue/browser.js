const get = id => document.getElementById(id);
const root = document.documentElement;
const { entries, phases } = JSON.parse(get("data").textContent);
const keys = new Map(entries.map(e => [e.id, e]));
const article = document.querySelector("article");
const dialog = document.querySelector("dialog");
const groups = new Map();
const phase = get("phase"), family = get("family"), query = get("query");
const size = get("size");
const storage = "inkset.shortlist.1";
let picks = new Set();
try {
  const list = JSON.parse(localStorage.getItem(storage) ?? "[]");
  picks = new Set(list.filter(id => keys.has(id)));
} catch { /* Browsing without storage keeps a session-only list. */ }

const normal = text => text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const terms = e => normal(e.name + " " + e.keywords);
const button = (name, value) => new Option(name, value);
const drawing = (e, pixels, saved = false) => saved && e.saved ? e.saved :
  pixels <= 16 && e.small ? e.small : e.svg;
const svg = body => '<svg class="drawing" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + body + "</svg>";
const icon = (e, pixels) => svg(drawing(e, pixels, get("saved").checked));
let index = 0, matches = [], shortlisted = false;

for (const [n, name] of phases.entries()) phase.add(button(n + " · " + name, String(n)));
for (const entry of entries) {
  if (!groups.has(entry.family)) {
    const section = document.createElement("section");
    const title = document.createElement("h2");
    title.textContent = entry.family;
    const grid = document.createElement("div");
    grid.className = "grid";
    section.append(title, grid);
    article.append(section);
    groups.set(entry.family, {section, grid, items: []});
  }
  const cell = document.createElement("button");
  cell.dataset.key = entry.id;
  cell.setAttribute("aria-label", entry.name);
  cell.setAttribute("aria-haspopup", "dialog");
  cell.toggleAttribute("data-picked", picks.has(entry.id));
  const label = document.createElement("small");
  label.textContent = entry.name;
  cell.innerHTML = svg(drawing(entry, +size.value));
  cell.append(label);
  const group = groups.get(entry.family);
  group.grid.append(cell);
  group.items.push({ entry, cell, terms: terms(entry) });
}
for (const name of [...groups.keys()].sort()) family.add(button(name, name));

function applyFilters() {
  const words = normal(query.value).split(" ");
  matches = [];
  for (const [name, group] of groups) {
    const selected = !family.value || name === family.value;
    let count = 0;
    for (const item of group.items) {
      const {entry: e, cell, terms} = item;
      const visible = selected && (!shortlisted || picks.has(e.id)) &&
        (!phase.value || +phase.value === e.phase) &&
        words.every(word => terms.includes(word));
      cell.hidden = !visible;
      if (visible) { matches.push(item); count++; }
    }
    group.section.hidden = !count;
  }
  get("count").textContent = matches.length + (matches.length === 1 ? " icon" : " icons");
  get("empty").hidden = !!matches.length;
  get("empty").textContent = shortlisted && !picks.size ? "Open an icon and choose Shortlist to keep it here." :
    "No matches. Try a different term or clear the filters.";
  get("reset").hidden = !phase.value && !family.value && !query.value && !shortlisted;
  get("show-picks").setAttribute("aria-pressed", String(shortlisted));
  get("pick-count").textContent = picks.size;
  get("save-picks").hidden = !picks.size;
}
function appearance() {
  root.style.setProperty("--size", size.value + "px");
  for (const el of document.querySelectorAll("nav input")) root.classList.toggle(el.id, el.checked);
}
function resize() {
  appearance();
  for (const {items} of groups.values()) for (const {entry, cell} of items) {
    if (entry.small) cell.firstElementChild.innerHTML = drawing(entry, +size.value);
  }
}
function download(link, name, type, text) {
  link.download = name;
  link.href = "data:" + type + ";charset=utf-8," + encodeURIComponent(text);
}
function file(e) {
  const body = drawing(e, +size.value, get("saved").checked);
  const suffix = body === e.saved ? "-saved" : body === e.small ? "-compact" : "";
  // One ink is a preview only. Downloads always contain the original layers.
  return {name: e.id + suffix + ".svg", text:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">' + body + "</svg>"};
}
function preview() {
  const {entry: e} = matches[index];
  get("name").textContent = e.name;
  get("details").textContent = e.family + " · " + e.id;
  get("save-state").hidden = !e.saved;
  get("optical").hidden = !e.small;
  get("notice").textContent = get("mono").checked ? "One ink is a preview. SVGs retain their layers." : "";
  document.querySelector("textarea").hidden = true;
  document.querySelector(".sample").innerHTML = icon(e, +size.value);
  for (const slot of document.querySelectorAll(".samples > *")) slot.innerHTML = icon(e, +size.value);
  document.querySelector(".sizes").replaceChildren(...[12,16,20,24,32,48].map(pixels => {
    const cell = document.createElement("div");
    cell.style.setProperty("--size", pixels+"px");
    cell.innerHTML = icon(e, pixels);
    cell.append(String(pixels));
    return cell;
  }));
  get("mark").setAttribute("aria-pressed", String(picks.has(e.id)));
  get("mark").textContent = picks.has(e.id) ? "Remove" : "Shortlist";
  get("prev").disabled = get("next").disabled = matches.length < 2;
  get("position").textContent = (index + 1) + " of " + matches.length;
  const {name, text} = file(e);
  download(get("download"), name, "image/svg+xml", text);
}
function step(delta) {
  index = (index + delta + matches.length) % matches.length;
  preview();
}
function clear() {
  query.value = family.value = phase.value = "";
  shortlisted = false;
  history.replaceState(null, "", location.href.split("#")[0]);
  applyFilters();
}
function openHash() {
  const hash = location.hash.slice(1);
  const n = hash === "new" ? phases.length-1 : Number(hash.match(/^phase-(\d+)$/)?.[1]);
  phase.value = phases[n] ? String(n) : "";
  applyFilters();
}
phase.onchange = () => {
  history.replaceState(null, "", location.href.split("#")[0] + (phase.value ? "#phase-" + phase.value : ""));
  applyFilters();
};
query.oninput = family.onchange = applyFilters;
window.onhashchange = openHash;
size.onchange = resize;
document.querySelector("nav").onchange = appearance;
get("reset").onclick = clear;
get("show-picks").onclick = () => { shortlisted = !shortlisted; applyFilters(); };
get("save-picks").onclick = () => {
  const list = [...picks].map(id => keys.get(id).name + " (" + id + ")").join("\n");
  const link = document.createElement("a");
  download(link, "inkset-shortlist.txt", "text/plain", list + "\n");
  link.click();
};
get("mark").onclick = () => {
  const {entry, cell} = matches[index];
  if (picks.has(entry.id)) picks.delete(entry.id); else picks.add(entry.id);
  cell.toggleAttribute("data-picked", picks.has(entry.id));
  preview();
  try { localStorage.setItem(storage, JSON.stringify([...picks])); }
  catch { get("notice").textContent = "Session only. Save the list before closing."; }
};
get("copy").onclick = async () => {
  const {text} = file(matches[index].entry);
  try {
    await navigator.clipboard.writeText(text);
    get("notice").textContent = "SVG copied";
  } catch {
    const area = document.querySelector("textarea");
    area.value = text;
    area.hidden = false;
    area.select();
    get("notice").textContent = "Copy the selected SVG.";
  }
};
article.onclick = event => {
  const item = event.target.closest("[data-key]");
  if (!item) return;
  index = matches.findIndex(m => m.cell === item);
  preview();
  dialog.showModal();
};
dialog.onclose = () => {
  const item = matches[index]?.cell;
  applyFilters();
  if (item && !item.hidden) item.focus(); else query.focus();
};
get("saved").onchange = preview;
get("prev").onclick = () => step(-1);
get("next").onclick = () => step(1);
document.onkeydown = event => {
  if (event.ctrlKey || event.metaKey || event.altKey || event.target.tagName === "TEXTAREA") return;
  if (dialog.open) {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  } else if (event.key === "/" && event.target !== query) {
    event.preventDefault();
    query.focus();
    query.select();
  }
};
appearance();
openHash();
