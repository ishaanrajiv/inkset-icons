import assert from "node:assert/strict";
import test from "node:test";
import { mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { pathToFileURL } from "node:url";
import { entries, svgFile } from "../icons/index.mjs";
import { buildPackages, drawings, webName, camel } from "./build.mjs";

test("Generated formats share all identifiers, states and vector geometry", async t => {
  const root = mkdtempSync(join(tmpdir(), "inkset-test-"));
  t.after(() => rmSync(root, {recursive: true, force: true}));
  buildPackages(root);
  const read = path => readFileSync(join(root, path), "utf8");
  assert.match(read("README.md"), /createIcon/);
  const web = await import(pathToFileURL(join(root, "web/index.mjs")));
  const types = read("web/index.d.mts");
  const apple = "Inkset/Sources/Inkset/";
  const swift = read(apple + "InksetIconName.swift");
  const files = JSON.parse(read("manifest.json"));
  assert.equal(files.length, entries.length);
  assert.equal(new Set(entries.map(e => camel(e.id))).size, entries.length);
  assert.equal(new Set(drawings.map(e => e.id)).size, drawings.length);
  assert.equal(readdirSync(join(root, "web/svg")).length, drawings.length);
  const {private: unpublished, license} = JSON.parse(read("web/package.json"));
  assert.ok(unpublished);
  assert.equal(license, "MIT");
  for (const folder of ["", "web/", "Inkset/"]) assert.match(read(folder + "LICENSE"), /^MIT License/);
  assert.equal(typeof web.createIcon, "function");
  for (const [i, e] of entries.entries()) {
    const {id, constant, swift: name, compact, saved} = files[i];
    assert.equal(id, e.id);
    assert.equal(constant, webName(id));
    assert.equal(name, camel(id));
    assert.ok(types.includes("export const " + constant + ": "), id);
    assert.ok(swift.includes('case `' + name + '` = "' + id + '"'), id);
    assert.equal(compact, e.small && id + "-compact");
    assert.equal(saved, e.saved && id + "-saved");
    assert.equal(web[constant].body, e.svg);
    assert.equal(web[constant].compact, e.small);
    assert.equal(web[constant].saved, e.saved);
  }
  const symbols = new Set(read("web/sprite.svg").match(/<symbol .*?<\/symbol>/gs));
  assert.equal(symbols.size, drawings.length);
  for (const {id, svg} of drawings) {
    assert.equal(read("web/svg/" + id + ".svg").trim(), svgFile(svg), id);
    assert.ok(symbols.has('<symbol id="inkset-' + id + '" viewBox="0 0 24 24" fill="currentColor">' + svg + "</symbol>"), id);
    const dir = apple + "Resources/Inkset.xcassets/inkset-" + id + ".imageset/";
    const {images, properties} = JSON.parse(read(dir + "Contents.json"));
    assert.deepEqual(images, [{filename: id + ".svg", idiom: "universal"}]);
    assert.equal(properties["preserves-vector-representation"], true);
    assert.equal(properties["template-rendering-intent"], "template");
    const body = read(dir + images[0].filename).trim()
      .replace(' width="24" height="24"', "").replaceAll("#000000", "currentColor");
    assert.equal(body, svgFile(svg), id);
  }
});
