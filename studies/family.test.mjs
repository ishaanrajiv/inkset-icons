import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { baseline } from "./drawings.mjs";
import { families, icons } from "./family.mjs";

test("Each family has the six concepts listed in the calibration brief", () => {
  const brief = readFileSync(new URL("../calibration.md", import.meta.url), "utf8");
  const rows = [...brief.matchAll(/^\| (\w+) \| (.+) \|$/gm)].slice(1);
  assert.equal(rows.length, 6);
  for (const [, family, list] of rows) {
    const names = list.replaceAll("**", "").split(", ");
    assert.equal(names.length, 6);
    assert.deepEqual(Object.keys(families[family]), names);
  }
  assert.equal(Object.keys(icons).length, 37);
  assert.equal(new Set(Object.values(icons)).size, 37);
});

test("The original twelve and saved state retain their approved geometry", () => {
  for (const [name, svg] of Object.entries(baseline)) assert.equal(icons[name], svg, name);
});

test("Artwork inherits ink and uses a single supporting strength", () => {
  for (const [name, svg] of Object.entries(icons)) {
    assert.doesNotMatch(svg, /undefined|NaN|Infinity|#|url\(/, name);
    for (const [, ink] of svg.matchAll(/(?:fill|stroke)="([^"]+)"/g)) {
      assert.ok(["currentColor", "none"].includes(ink), name);
    }
    for (const [, opacity] of svg.matchAll(/opacity="([^"]+)"/g)) assert.equal(Number(opacity), .6, name);
  }
});
