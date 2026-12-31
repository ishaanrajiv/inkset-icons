import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { entries, svgFile } from "../icons/index.mjs";

const read = file => readFileSync(new URL(file, import.meta.url), "utf8");
const json = data => JSON.stringify(data, null, 2) + "\n";
export const camel = id => id.replace(/-(.)/g, (_, char) => char.toUpperCase());
export const webName = id => "icon" + id[0].toUpperCase() + camel(id).slice(1);

// Every drawing is addressable as an SVG file, a symbol and an Apple
// template. Only concepts receive a public constant or Swift enum case.
export const drawings = entries.flatMap(({id, svg, small, saved}) => [
  {id, svg},
  ...(small ? [{id: id + "-compact", svg: small}] : []),
  ...(saved ? [{id: id + "-saved", svg: saved}] : []),
]);

function buildWeb(write) {
  const symbols = [];
  for (const {id, svg} of drawings) {
    write("web/svg/" + id + ".svg", svgFile(svg) + "\n");
    symbols.push('<symbol id="inkset-' + id + '" viewBox="0 0 24 24" fill="currentColor">' + svg + "</symbol>");
  }
  write("web/sprite.svg", '<svg xmlns="http://www.w3.org/2000/svg">\n' + symbols.join("\n") + "\n</svg>\n");
  const js = [read("web/runtime.mjs")];
  const types = [read("web/runtime.d.mts")];
  for (const {id, svg, small, saved} of entries) {
    const name = webName(id);
    const data = JSON.stringify({id, body: svg, compact: small, saved});
    js.push("export const " + name + " = " + data + ";");
    const type = saved ? "InksetBookmark" : 'InksetDrawing<"' + id + '">';
    types.push("export const " + name + ": " + type);
  }
  write("web/index.mjs", js.join("\n") + "\n");
  write("web/index.d.mts", types.join("\n") + "\n");
  write("web/package.json", json({
    name: "inkset-icons", license: "MIT", private: true, type: "module", sideEffects: false,
    exports: {".": {types: "./index.d.mts", import: "./index.mjs"}, "./svg/*": "./svg/*", "./sprite.svg": "./sprite.svg"},
  }));
}

function buildApple(write) {
  const root = "Inkset/Sources/Inkset/";
  const catalogue = root + "Resources/Inkset.xcassets/";
  const info = {author: "xcode", version: 1};
  write("Inkset/Package.swift", read("apple/Package.swift.in"));
  write(root + "InksetIcon.swift", read("apple/InksetIcon.swift"));
  write("Inkset/Tests/InksetTests/InksetTests.swift", read("apple/InksetTests.swift"));
  const cases = entries.map(({id}) => '    case `' + camel(id) + '` = "' + id + '"');
  const compact = entries.filter(e => e.small).map(e => "." + camel(e.id));
  write(root + "InksetIconName.swift", [
    "public enum InksetIconName: String, CaseIterable, Sendable {",
    ...cases, "", "    var hasCompactDrawing: Bool {", "        switch self {",
    "        case " + compact.join(", ") + ": return true",
    "        default: return false", "        }", "    }", "}", "",
  ].join("\n"));
  write(catalogue + "Contents.json", json({info}));
  for (const {id, svg} of drawings) {
    const set = catalogue + "inkset-" + id + ".imageset/";
    const filename = id + ".svg";
    write(set + "Contents.json", json({
      images: [{filename, idiom: "universal"}], info,
      properties: {"preserves-vector-representation": true, "template-rendering-intent": "template"},
    }));
    // Xcode gets a fixed RGB ink. The template uses its alpha for tinting.
    const asset = svgFile(svg).replaceAll("currentColor", "#000000")
      .replace('viewBox=', 'width="24" height="24" viewBox=');
    write(set + filename, asset + "\n");
  }
}

export function buildPackages(directory) {
  const write = (name, contents) => {
    const file = join(directory, name);
    mkdirSync(join(file, ".."), {recursive: true});
    writeFileSync(file, contents, {flag: "wx"});
  };
  write("README.md", read("README.md"));
  // The web and Swift folders can be copied separately, so each has the notice.
  for (const folder of ["", "web/", "Inkset/"]) write(folder + "LICENSE", read("../LICENSE"));
  buildWeb(write);
  buildApple(write);
  write("manifest.json", json(entries.map(({id,name,family,phase,small,saved})=>({
    id, name, family, phase, constant: webName(id), swift: camel(id),
    ...(small ? {compact: id+"-compact"} : {}), ...(saved ? {saved: id+"-saved"} : {}),
  }))));
}
