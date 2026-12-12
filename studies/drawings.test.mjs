import test from "node:test";
import assert from "node:assert/strict";
import { baseline, boldCorners, drawings, directions } from "./drawings.mjs";

for (const [index, name] of directions.entries()) {
  test(name, () => {
    const icons = drawings(index);
    assert.equal(Object.keys(icons).length, 13);
    assert.deepEqual(Object.keys(icons), Object.keys(drawings(0)));
    assert.equal(new Set(Object.values(icons)).size, 13);
    for (const [key, svg] of Object.entries(icons)) {
      assert.doesNotMatch(svg, /undefined|NaN|Infinity|#|url\(/);
      const layered = ["Book", "Download", "Camera", "Folder", "Headphones"].includes(key);
      assert.equal(svg.includes('opacity=".6"'), layered, key);
    }
    assert.ok(icons.Saved.startsWith(icons.Bookmark));
    assert.equal(icons.Saved.match(/ d="([^"]+)"/g)[1], icons.Bookmark.match(/ d="([^"]+)"/)[0]);
  });
}

test("Only Home and Folder change in the corner study", () => {
  const bold = drawings(2);
  assert.deepEqual(boldCorners(1), bold);
  for (const amount of [0, .5]) {
    const study = boldCorners(amount);
    assert.deepEqual(Object.keys(study).filter(key => study[key] !== bold[key]), ["Home", "Folder"]);
    assert.doesNotMatch(study.Home, /NaN|undefined/);
  }
  assert.match(boldCorners(0).Folder, /rx="2.6"/);
  assert.match(boldCorners(.5).Folder, /rx="3.1"/);
  assert.notEqual(boldCorners(.5).Home, boldCorners(0).Home);
  assert.throws(() => boldCorners(NaN), RangeError);
});

test("The baseline uses midpoint Home and Folder with the rest at Bold", () => {
  const { Home, Folder, ...others } = baseline;
  const midpoint = boldCorners(.5);
  assert.equal(Home, midpoint.Home);
  assert.equal(Folder, midpoint.Folder);
  assert.equal(Object.keys(others).length, 11); // Includes both Bookmark states.
  const bold = drawings(2);
  for (const [key, svg] of Object.entries(others)) assert.equal(svg, bold[key]);
});
