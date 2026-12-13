import assert from "node:assert/strict";
import test from "node:test";
import { entries, byId, phases, slug, svgFile } from "./index.mjs";
import { compact } from "./compact.mjs";
import { aliases } from "./aliases.mjs";
import { artwork as approved } from "../studies/essentials.mjs";
import { cataloguePage } from "../catalogue/build.mjs";

test("Phases have distinct concepts and stable identifiers", () => {
  assert.deepEqual(phases.map((p, i) => entries.filter(e => e.phase === i).length), [36, 84, 130, 150, 200, 360]);
  assert.equal(byId.size, entries.length);
  for (const e of entries) {
    assert.match(e.id, /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/);
    assert.equal(byId.get(e.id), e);
    assert.ok(e.keywords.trim().length, e.name + " needs a search term");
  }
  for (const key of [...Object.keys(compact), ...Object.keys(aliases)]) {
    assert.equal(byId.get(slug(key))?.name, key);
  }
});

test("The 120 approved masters are still present and unchanged", () => {
  for (const [name, svg] of Object.entries(approved)) {
    if (name !== "Saved") assert.equal(byId.get(slug(name)).svg, svg, name);
  }
  assert.deepEqual(entries.filter(e => e.saved).map(e => e.id), ["bookmark"]);
  assert.equal(byId.get("bookmark").saved, approved.Saved);
});

test("Pure vector ink, no external references, no duplicate masters", () => {
  const seen = new Map();
  for (const e of entries) {
    for (const body of [e.svg, e.small, e.saved].filter(Boolean)) {
      assert.doesNotMatch(body, /NaN|undefined|Infinity|#|url\(|href=|style=|<text|<image|<script/i, e.id);
      assert.doesNotMatch(body, /<(?!\/?(?:path|rect|circle|g)\b)/, e.id);
      for (const [, attr, value] of body.matchAll(/ (opacity|fill|stroke)="([^"]+)"/g)) {
        if (attr === "opacity") assert.equal(Number(value), .6, e.id);
        else assert.ok(["none", "currentColor"].includes(value), e.id);
      }
      const key = body.replace(/\s+/g, "");
      assert.ok(!seen.has(key), e.id + " duplicates " + seen.get(key));
      seen.set(key, e.id);
      assert.match(svgFile(body), /^<svg .*viewBox="0 0 24 24"/);
    }
  }
});

test("Catalogue contains the complete dataset and works without a server", () => {
  const page = cataloguePage();
  const data = JSON.parse(page.match(/<script id="data"[^>]*>(.*)<\/script>/)[1]);
  assert.equal(data.entries.length, entries.length);
  assert.deepEqual(data.phases, phases.map(p => p.name));
  assert.doesNotMatch(page, /<(?:link|script|img) [^>]*(?:src|href)=/);
  assert.match(page, /data:font\/woff2;base64,/);
});
