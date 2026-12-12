// Openings stay transparent even when the two ink strengths are combined.
export const cut = d => `<path fill-rule="evenodd" d="${d}"/>`;
export const move = (transform, body) => `<g transform="${transform}">${body}</g>`;
export const ring = (cx, cy, r) => `M${cx-r} ${cy}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
export const slot = (x, y, length, h = 2) =>
  `M${x+h/2} ${y}h${length-h}a${h/2} ${h/2} 0 0 1 0 ${h}h-${length-h}a${h/2} ${h/2} 0 0 1 0 -${h}Z`;
export const turn = (body, degrees) => move(`rotate(${degrees} 12 12)`, body);
export const stack = (positions, make) => positions.map(make).join("");
