// The same 24-unit coordinate system as the calibration drawings. Curves can
// overshoot the nominal 2–22 box. Leave room for the round caps of strokes.
import { circle, line, path, quiet, rect } from "../studies/drawings.mjs";
import { cut, move, ring, slot, turn, stack } from "../studies/geometry.mjs";
export { circle, line, path, quiet, rect, cut, move, ring, slot, turn, stack };

// Closed subpaths to combine in a single even-odd fill. Counters stay clear
// over arbitrary art, in both appearances, at every ink strength.
export function box(x, y, w, h, radius = 2) {
  const r = Math.min(w / 2, h / 2, radius);
  const right = x + w, bottom = y + h;
  if (r === 0) return `M${x} ${y}H${right}V${bottom}H${x}Z`;
  return `M${x+r} ${y}H${right-r}Q${right} ${y} ${right} ${y+r}V${bottom-r}Q${right} ${bottom} ${right-r} ${bottom}H${x+r}Q${x} ${bottom} ${x} ${bottom-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`;
}

export const at = (x, y, svg, scale = 1) => move(`translate(${x} ${y}) scale(${scale})`, svg);
export const flip = svg => move("translate(24 0) scale(-1 1)", svg);
export const pivot = (x, y, degrees, svg) => move(`rotate(${degrees} ${x} ${y})`, svg);
export const rays = (count, draw) => Array.from({length: count}, (_, i) => turn(draw, i * 360 / count)).join("");
export const dot = (x, y, r = 1.6) => circle(x, y, r);
export const plus = (x, y, r = 4, width = 2.8) => at(x, y, line(`M-${r} 0H${r}M0 -${r}V${r}`, width));
export const cross = (x, y, r = 3, width = 2.8) => at(x, y, line(`M-${r} -${r}L${r} ${r}M-${r} ${r}L${r} -${r}`, width));
export const lens = (x, y, r = 4, width = 2.6) => at(x, y,
  line(ring(0, 0, r) + `M${r*.75} ${r*.75}L${r+2.6} ${r+2.6}`, width));

// Coordinates describe the visible run, including the caps.
export const bars = (x, y, widths, pitch = 5, h = 2.8) =>
  widths.map((w, i) => rect(x, y + pitch*i, w, h, h/2)).join("");
export const slats = (x, y, heights, pitch = 5, w = 2.8) =>
  heights.map((h, i) => rect(x + pitch*i, y-h, w, h, w/2)).join("");
export const play = path("M7 5Q7 3 9 4L20 11Q21.5 12 20 13L9 20Q7 21 7 19Z");
