import { existsSync, mkdirSync, mkdtempSync, renameSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { entries } from "../icons/index.mjs";
import { buildPackages, drawings } from "../exports/build.mjs";

const out = fileURLToPath(new URL("../out/", import.meta.url));
mkdirSync(out, {recursive: true});
const target = out + "packages";
const temp = mkdtempSync(out + ".packages-");
const staged = temp + "/new";
const previous = temp + "/previous";
try {
  buildPackages(staged);
  if (existsSync(target)) {
    if (!existsSync(target + "/manifest.json")) throw new Error("Unrecognised out/packages directory");
    renameSync(target, previous);
  }
  try {
    renameSync(staged, target);
  } catch (error) {
    if (existsSync(previous)) renameSync(previous, target);
    throw error;
  }
  rmSync(previous, {recursive: true, force: true});
} finally {
  // Leave the previous output available if restoring it also failed.
  if (!existsSync(previous)) rmSync(temp, {recursive: true, force: true});
}
console.log("Built " + entries.length + " concepts and " + drawings.length + " drawings in out/packages");
