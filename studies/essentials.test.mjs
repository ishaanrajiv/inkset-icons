import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { additions, collection, artwork } from "./essentials.mjs";
import { icons, families } from "./family.mjs";

test("The existing drawings including both bookmark states match the approved set", () => {
  const digest = createHash("sha256").update(JSON.stringify(icons)).digest("hex");
  assert.equal(digest, "e012b6a07da1524bf914f7fb3a1e51bc5156b5dbeb048b1c2d104fbae463d3f3");
  for (const [key, value] of Object.entries(icons)) assert.equal(artwork[key], value);
});

test("Six families of twenty, with no reused concepts or duplicate drawings", () => {
  assert.deepEqual(Object.keys(collection), Object.keys(families));
  for (const [name, group] of Object.entries(collection)) {
    assert.equal(Object.keys(additions[name]).length, 14);
    assert.equal(Object.keys(group).length, 20);
  }
  assert.equal(Object.keys(artwork).length, 121);
  assert.equal(new Set(Object.values(artwork)).size, 121);
});

test("Each glyph is self-contained and uses only inherited ink", () => {
  for (const [key, svg] of Object.entries(artwork)) {
    assert.doesNotMatch(svg, /NaN|undefined|Infinity|#|url\(|href=/, key);
    for (const [, attr, value] of svg.matchAll(/ (opacity|fill|stroke)="([^"]+)"/g)) {
      if (attr === "opacity") assert.equal(Number(value), .6, key);
      else assert.ok(["none", "currentColor"].includes(value), key);
    }
  }
});
