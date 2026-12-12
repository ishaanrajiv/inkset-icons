// Optical studies on a 24-unit grid. The paths inherit the control's ink.
export const directions = ["Precise", "Soft", "Bold"];
export const path = d => `<path d="${d}"/>`;
export const quiet = body => `<g opacity=".6">${body}</g>`;
export const rect = (x,y,w,h,r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
export const circle = (x,y,r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
export const line = (d,w) => `<path d="${d}" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="${w}"/>`;

const folder = (radius, overlap = 0) => quiet(path(
  `M2 ${10+overlap}V6Q2 4 4 4H9L12 7H19Q22 7 22 10V${10+overlap}Z`
)) + rect(2,10,20,10,radius);

export function drawings(i) {
  const pick = (...values) => values[i];
  const weight = pick(2, 2.7, 3.5);
  const radius = pick(1, 2.6, 3.6);
  const bar = pick(4, 5, 6);
  const ribbon = `M6 ${4 + radius}Q6 4 ${6 + radius} 4H${18 - radius}Q18 4 18 ${4 + radius}V20L12 16.5 6 20Z`;
  const leaf = pick("M11 6L3 4V18L11 20Z",
    "M11 6Q7 4 3.4 4.7Q2 5 2 6.5V18Q2 19.4 3.5 19Q7 18 11 20Z",
    "M11.2 5Q8 3 4 3Q1.5 3 1.5 6V15Q1.5 18.5 5 18.5Q8 18.5 11.2 21Z");
  return {
    Home: path(pick("M3 10L12 2 21 10V21H14V14H10V21H3Z",
      "M3 11Q3 9.5 4.3 8.4L10 3.5Q12 1.8 14 3.5L19.7 8.4Q21 9.5 21 11V18Q21 21 18 21H14.5V16Q14.5 13.5 12 13.5Q9.5 13.5 9.5 16V21H6Q3 21 3 18Z",
      "M2 12Q2 9 5 6.5L8.5 3.8Q12 1 15.5 3.8L19 6.5Q22 9 22 12V16Q22 21.5 16 21.5H14V16Q14 14 12 14Q10 14 10 16V21.5H8Q2 21.5 2 16Z")),
    Search: line("M15.4 15.4L21 21",weight + .5) + line("M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0Z",weight),
    Add: line("M4 12H20M12 4V20",weight),
    Check: line("M3.5 12.5L9 18 20.5 6",weight + .3),
    Play: path(pick("M5 3Q5 2 6 2.6L21 11.4Q22 12 21 12.6L6 21.4Q5 22 5 21Z",
      "M5.5 5q0-2.8 2.5-1.4l12 7q2.4 1.4 0 2.8l-12 7Q5.5 21.8 5.5 19Z",
      "M4 6Q4 1 9 3.5L19.5 9Q25 12 19.5 15L9 20.5Q4 23 4 18Z")),
    Pause: rect(7-bar/2,4,bar,16,radius) + rect(17-bar/2,4,bar,16,radius),
    Book: quiet(path(leaf)) + `<g transform="translate(24 0) scale(-1 1)">${path(leaf)}</g>`,
    Bookmark: line(ribbon,2),
    Saved: line(ribbon,2) + path(ribbon),
    Download: line("M12 3V14M7.5 10L12 14.5 16.5 10",weight) +
      quiet(line(`M4 16V17Q4 20 ${4+radius} 20H${20-radius}Q20 20 20 17V16`,weight)),
    Folder: folder(radius),
    Camera: quiet(path("M8 6L9.5 3H14.5L16 6Z")) +
      `<g fill-rule="evenodd">${path(`M${2+radius} 6H${22-radius}Q22 6 22 ${6+radius}V${20-radius}Q22 20 ${22-radius} 20H${2+radius}Q2 20 2 ${20-radius}V${6+radius}Q2 6 ${2+radius} 6Z M16 13a4 4 0 1 0-8 0a4 4 0 1 0 8 0Z`)}</g>` + circle(12,13,pick(1.6,2,2.4)),
    Headphones: quiet(line("M3.5 14V11a8.5 8.5 0 0 1 17 0V14",weight)) +
      rect(2,12,bar+1,9,radius) + rect(21-bar,12,bar+1,9,radius),
  };
}

// Hold the Bold footprint, doorway and ink constant. Adjust the roof,
// shoulders and base independently of the other icons' corner radii.
export function boldCorners(amount) {
  if (amount < 0 || amount > 1 || !Number.isFinite(amount)) throw new RangeError("Expected 0 to 1");
  const icons = drawings(2);
  if (amount === 1) return icons;
  const mix = (a, b) => a + (b - a) * amount;
  const shoulder = mix(1.5, 3);
  const peak = mix(2, 3.5);
  const base = mix(3, 6);
  // Round the peak around the same apex and maintain vertical side walls.
  const roofY = 2.4 + .4 * peak;
  const eaveY = 9 - .83 * shoulder;
  const side = mix(11, 12);
  const foot = mix(18.5, 16);
  icons.Home = path(`M2 ${side}Q2 9 ${2+shoulder} ${eaveY}L${12-peak} ${roofY}
    Q12 ${4.8-roofY} ${12+peak} ${roofY}L${22-shoulder} ${eaveY}Q22 9 22 ${side}
    V${foot}Q22 21.5 ${22-base} 21.5H14V16Q14 14 12 14Q10 14 10 16V21.5H${2+base}Q2 21.5 2 ${foot}Z`);
  const corner = mix(2.6, 3.6);
  icons.Folder = folder(corner, corner);
  return icons;
}

// The first twelve concepts set the weight for future additions.
export const baseline = Object.freeze(boldCorners(.5));
