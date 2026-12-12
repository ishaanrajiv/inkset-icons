import test from "node:test";
import assert from "node:assert/strict";
import { drawings, directions } from "./drawings.mjs";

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
