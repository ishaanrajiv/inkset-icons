// Optional optical audit. Flag outliers for visual review. Only empty,
// clipped, malformed or duplicate artwork should stop the build.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { entries } from "../icons/index.mjs";

const { chromium } = createRequire(import.meta.url)(process.env.INKSET_PLAYWRIGHT || "playwright");
const browser = await chromium.launch({args:["--renderer-process-limit=2"]});
const page = await browser.newPage({offline:true});
const sizes = [12,16,20,24,32,48,96];
const rows = [];
const errors = [];
page.on("console", msg => { if (msg.type() === "error") errors.push(msg.text()); });
const drawings = entries.flatMap(e => [
  {id:e.id, phase:e.phase, svg:e.svg},
  ...(e.small ? [{id:e.id+"-compact",phase:e.phase,svg:e.small}] : []),
  ...(e.saved ? [{id:e.id+"-saved",phase:e.phase,svg:e.saved}] : []),
]);
try {
  for (let first=0; first<drawings.length; first+=40) {
    const batch = await page.evaluate(async ({batch,sizes}) => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d", {willReadFrequently:true});
      const result = [];
      for (const {id, phase, svg} of batch) {
        const img = new Image();
        const source = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="-4 -4 32 32" fill="currentColor">'+svg+'</svg>';
        img.src = "data:image/svg+xml," + encodeURIComponent(source);
        await img.decode();
        const row = {id, phase, issues:[]};
        for (const size of sizes) {
          const audit = size===96;
          const padding = audit ? 16 : 0;
          const n = size + padding*2;
          canvas.width = canvas.height = n;
          // Native scale for the six UI sizes, then a padded 4× render for bounds.
          ctx.drawImage(img,padding-size/6,padding-size/6,size*4/3,size*4/3);
          const data = ctx.getImageData(0,0,n,n).data;
          let ink=0, cx=0, cy=0, outside=0, x0=n, y0=n, x1=0, y1=0;
          const mask = [];
          for (let i=0; i<n*n; i++) {
            const a = data[4*i+3];
            if (size===24) mask.push(a);
            if (!a) continue;
            const x=i%n, y=Math.floor(i/n);
            ink+=a;
            if (!audit) continue;
            cx+=(x+.5)*a;
            cy+=(y+.5)*a;
            if (x<padding || y<padding || x>=n-padding || y>=n-padding) outside+=a;
            x0=Math.min(x,x0); x1=Math.max(x+1,x1);
            y0=Math.min(y,y0); y1=Math.max(y+1,y1);
          }
          if (ink < 255*size*size*.03) row.issues.push("empty at "+size);
          if (size===24) row.mask = mask;
          if (audit) {
            if (outside>0) row.issues.push("outside "+(outside/4080).toFixed(3));
            row.ink = Math.round(ink/4080);
            row.bounds = [x0,y0,x1,y1].map(v=>(v-padding)/4);
            row.center = [cx,cy].map(v=>Math.round((v/ink-padding)*2.5)/10);
          }
        }
        result.push(row);
      }
      return result;
    }, {batch:drawings.slice(first,first+40),sizes});
    rows.push(...batch);
  }
} finally {
  await browser.close();
}
const masks = new Map();
const neighbours = [];
for (const [i, row] of rows.entries()) {
  if (row.issues.length) errors.push(row.id + ": " + row.issues.join(", "));
  const key = createHash("sha256").update(Buffer.from(row.mask)).digest("hex");
  if (masks.has(key)) errors.push(row.id + " renders like " + masks.get(key));
  masks.set(key,row.id);
  if (row.id.endsWith("-compact")) continue;
  for (let j=0;j<i;j++) {
    const other=rows[j];
    if (other.id.endsWith("-compact")) continue;
    const limit=(row.ink+other.ink)*255*.12;
    let diff=0;
    for (let k=0;k<row.mask.length && diff<limit;k++) diff+=Math.abs(row.mask[k]-other.mask[k]);
    if (diff < limit) neighbours.push([row.id,other.id,+(diff*0.12/limit).toFixed(3)]);
  }
}
const outliers = rows.filter(r=>r.ink<90 || r.ink>305 || r.center.some(c=>Math.abs(c-12)>2));
const report = {icons:entries.length,drawings:rows.length,renders:sizes.length*rows.length,errors,
  neighbours, outliers:outliers.map(r=>r.id), rows:rows.map(({mask,...row})=>row)};
writeFileSync(new URL("../out/optical-audit.json",import.meta.url),JSON.stringify(report,null,2)+"\n");
console.log(report.renders+" renders. Review "+neighbours.length+" close pairs and "+outliers.length+" optical outliers in out/optical-audit.json.");
if (errors.length) { console.error(errors); process.exitCode=1; }
