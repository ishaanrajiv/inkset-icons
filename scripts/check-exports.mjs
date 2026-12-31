// Test the actual emitted web module and sprite without serving any files.
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { entries } from "../icons/index.mjs";
import { drawings, webName } from "../exports/build.mjs";

const { chromium } = createRequire(import.meta.url)(process.env.INKSET_PLAYWRIGHT || "playwright");
const read = file => readFileSync(new URL("../out/packages/web/" + file, import.meta.url), "utf8");
const browser = await chromium.launch({args: ["--renderer-process-limit=2"]});
try {
  const page = await browser.newPage({offline:true});
  const failures = [];
  page.on("pageerror", error => failures.push(error.message));
  page.on("console", m => { if (m.type() === "error") failures.push(m.text()); });
  const results = await page.evaluate(async ({module, sprite, names}) => {
    const assert = (condition, message) => { if (!condition) throw new Error(message); };
    const api = await import("data:text/javascript;base64," + module);
    const {createIcon, iconBookmark, iconPlay} = api;
    const holder = document.createElement("div");
    holder.innerHTML = sprite;
    holder.firstElementChild.setAttribute("width","0");
    holder.firstElementChild.setAttribute("height","0");
    holder.style.color = "#120afb";
    document.body.append(holder);
    let count = 0;
    for (const name of names) {
      const icon = api[name];
      const choices = [[24, false, ""], ...(icon.compact ? [[16, false, "-compact"]] : []),
        ...(icon.saved ? [[24, true, "-saved"]] : [])];
      for (const [size, saved, suffix] of choices) {
        const id = "inkset-" + icon.id + suffix;
        const node = createIcon(icon, {size, saved});
        const symbol = document.getElementById(id);
        assert(node instanceof SVGSVGElement && symbol instanceof SVGSymbolElement, id);
        assert(node.innerHTML === symbol.innerHTML, "Wrong drawing for " + id);
        assert(node.width.baseVal.value === size && node.height.baseVal.value === size, id);
        assert(node.getAttribute("aria-hidden") === "true", id);
        node.dataset.id = id;
        holder.append(node);
        count++;
      }
    }
    for (const el of [...holder.children].slice(1)) {
      // getBBox() omits stroke width. A horizontal line has no geometric height.
      const {width, height} = el.getBBox();
      const stroked = el.querySelector('path[stroke="currentColor"]');
      const visible = width > 0 && height > 0 ||
        (width + height > 0 && stroked && parseFloat(getComputedStyle(stroked).strokeWidth) > 0);
      assert(visible, "Empty drawing for " + el.dataset.id);
      assert(getComputedStyle(el).fill === "rgb(18, 10, 251)", "Wrong ink for " + el.dataset.id);
    }
    const status = createIcon(iconBookmark,{label:"Saved <b>item</b>", saved:true});
    assert(status.getAttribute("role") === "img" && status.getAttribute("aria-label") === "Saved <b>item</b>" &&
      !status.hasAttribute("aria-hidden") && !status.querySelector("b"), "Label is text");
    let errors = 0;
    for (const options of [{size:-1}, {size:0}, {size:Infinity}, {saved:true}]) {
      try { createIcon(iconPlay, options); } catch { errors++; }
    }
    assert(errors === 4, "Invalid size or variant was accepted");
    return count;
  }, {module: Buffer.from(read("index.mjs")).toString("base64"), sprite: read("sprite.svg"),
    names: entries.map(e => webName(e.id))});
  if (results !== drawings.length || failures.length) throw new Error(JSON.stringify({results, failures}));
  console.log("Checked " + results + " web drawings, inherited colour, labels, dimensions and variants offline.");
} finally {
  await browser.close();
}
