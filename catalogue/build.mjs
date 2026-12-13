import { readFileSync } from "node:fs";
import { byId, entries, phases } from "../icons/index.mjs";

const read = (name, format = "utf8") => readFileSync(new URL(name, import.meta.url), format);
const glyph = id => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">${byId.get(id).svg}</svg>`;
export function cataloguePage() {
  const inserts = {
    font: read("Geist-Variable.woff2", "base64"),
    licence: read("Geist-OFL.txt").replace(/[ \t]+$/gm,""),
    search: glyph("search"), close: glyph("close"), back: glyph("back"), forward: glyph("forward"),
    css: read("style.css"), js: read("browser.js"),
    data: JSON.stringify({entries, phases: phases.map(p => p.name)}).replaceAll("<", "\\u003c"),
  };
  return read("index.html").replace(/{{(\w+)}}/g, (_, key) => {
    if (!Object.hasOwn(inserts, key)) throw new Error("Unknown catalogue insert " + key);
    return inserts[key];
  });
}
