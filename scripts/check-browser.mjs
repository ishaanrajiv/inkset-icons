// Optional release check. Playwright is a development dependency only.
import { createRequire } from "node:module";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { entries, phases } from "../icons/index.mjs";

const { chromium } = createRequire(import.meta.url)(process.env.INKSET_PLAYWRIGHT || "playwright");
const browser = await chromium.launch({args:["--renderer-process-limit=2"]});
const url = new URL("../out/index.html", import.meta.url);
const page = await browser.newPage({offline:true, reducedMotion:"reduce"});
const errors = [];
page.on("pageerror", error => errors.push(error.message));
page.on("requestfailed", req => errors.push(req.url()));
page.on("console", msg => { if (msg.type() === "error") errors.push(msg.text()); });
page.setDefaultTimeout(5000);
const count = async n => assert.equal(await page.locator(".grid button:visible").count(), n);
try {
  await page.goto(url.href);
  await page.evaluate(() => document.fonts.ready);
  await count(entries.length);
  for (const width of [320,390,728,960,1120]) {
    await page.setViewportSize({width,height:920});
    for (const mode of [false,true]) {
      await page.locator("#dark").setChecked(mode);
      await page.locator("#mono").setChecked(mode);
      for (const size of [12,16,20,24,32,48]) {
        await page.selectOption("#size", String(size));
        const issues = await page.evaluate(size => {
          const problems = [];
          if (document.documentElement.scrollWidth > innerWidth) problems.push("page overflow");
          for (const cell of document.querySelectorAll(".grid button")) {
            if (cell.scrollWidth > cell.clientWidth+1 || cell.querySelector("svg").getBoundingClientRect().width !== size) {
              problems.push(cell.dataset.key);
            }
          }
          return problems;
        }, size);
        assert.deepEqual(issues, [], "layout at "+width+" / "+size+" px: "+issues);
      }
    }
    await page.locator("[data-key=bookmark]").click();
    await page.check("#saved");
    assert.equal(await page.locator(".sample path").count(),2);
    assert.ok(await page.locator("dialog").evaluate(el => el.scrollWidth <= el.clientWidth));
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.textContent("#name"), "Chapters");
    await page.keyboard.press("Escape");
  }
  await page.uncheck("#mono");
  for (const i of phases.keys()) {
    await page.selectOption("#phase", String(i));
    await count(entries.filter(e=>e.phase===i).length);
    await page.reload();
    await count(entries.filter(e=>e.phase===i).length);
  }
  await page.click("#reset");
  await page.selectOption("#family", "Media");
  await page.fill("#query", "playlist");
  await count(1);
  await page.click("[data-key=queue]");
  assert.ok(await page.isDisabled("#next"));
  await page.click("#mark");
  const [download] = await Promise.all([page.waitForEvent("download"),page.click("#download")]);
  assert.equal(download.suggestedFilename(), "queue.svg");
  assert.ok(readFileSync(await download.path(), "utf8").includes(entries.find(e=>e.name==="Queue").svg));
  await page.keyboard.press("Escape");
  await page.fill("#query","nosuchthing");
  await count(0);
  await page.click("#reset");
  await page.reload();
  await page.click("#show-picks");
  await count(1);
  await page.click("[data-key=queue]");
  await page.click("#mark");
  await page.keyboard.press("Escape");
  await page.waitForFunction(()=>!document.querySelector(".grid button:not([hidden])"));
  await count(0);
  await page.click("#reset");
  await page.selectOption("#size","16");
  await page.click("[data-key=keyboard]");
  assert.equal(await page.getAttribute("#download","download"), "keyboard-compact.svg");
  await page.keyboard.press("Escape");
  await page.goto(url.href + "#new");
  await count(entries.filter(e=>e.phase===phases.length-1).length);
  assert.deepEqual(errors, []);
  console.log("Offline gallery passed · 60 layouts, all phases, saved state, download, shortlist, search, keyboard navigation.");
} finally {
  await browser.close();
}
