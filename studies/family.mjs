import { baseline, circle, line, path, quiet, rect } from "./drawings.mjs";

// Openings stay transparent even when the two ink strengths are combined.
const cut = d => `<path fill-rule="evenodd" d="${d}"/>`;
const move = (transform, body) => `<g transform="${transform}">${body}</g>`;
const ring = (cx, cy, r) => `M${cx-r} ${cy}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
const slot = (x, y, length, h = 2) =>
  `M${x+h/2} ${y}h${length-h}a${h/2} ${h/2} 0 0 1 0 ${h}h-${length-h}a${h/2} ${h/2} 0 0 1 0 -${h}Z`;
const turn = (body, degrees) => move(`rotate(${degrees} 12 12)`, body);
const stack = (positions, make) => positions.map(make).join("");
const bullet = (x, y) => circle(x, y, 2.25);

const navigation = {
  Home: baseline.Home,
  Search: baseline.Search,
  Menu: stack([5.5, 12, 18.5], y => line(`M3.5 ${y}H20.5`, 3.4)),
  Back: line("M15.75 4L7.75 12L15.75 20", 3.8),
  Grid: stack([2, 13.2], x => stack([2, 13.2], y => rect(x, y, 8.8, 8.8, 2.6))),
  More: stack([4, 12, 20], x => bullet(x, 12)),
};

const tray = line("M4 11V17Q4 20.5 7.5 20.5H16.5Q20 20.5 20 17V11", 3.2);
const actions = {
  Add: baseline.Add,
  Close: turn(line("M3 12H21M12 3V21", 3.5), 45),
  Check: baseline.Check,
  Edit: turn(path("M8.5 7H15.5V18L13 23Q12 24.5 11 23L8.5 18Z") +
    quiet(path("M8.5 5V3Q8.5 .3 11.2 .3H12.8Q15.5 .3 15.5 3V5Z")), 45),
  Share: line("M12 14V3M7.5 7.5L12 3L16.5 7.5", 3.4) + quiet(tray),
  Delete: quiet(rect(2, 4.5, 20, 3, 1.5) + rect(8, 2, 8, 4, 2)) +
    cut("M4.5 9H19.5L18.6 19Q18.3 22 15.3 22H8.7Q5.7 22 5.4 19Z" +
      "M9 11.5q1 0 1 1v6a1 1 0 0 1-2 0v-6q0-1 1-1Z M15 11.5q1 0 1 1v6a1 1 0 0 1-2 0v-6q0-1 1-1Z"),
};

const reverse = path("M11 6Q11 3.5 9 5L1.8 10.4Q0 12 1.8 13.6L9 19Q11 20.5 11 18Z");
const media = {
  Play: baseline.Play,
  Pause: baseline.Pause,
  Next: path("M3 6Q3 2.4 6 4.3L15 10Q18 12 15 14L6 19.7Q3 21.6 3 18Z") +
    rect(17.8, 4, 4.2, 16, 2.1),
  Rewind: reverse + move("translate(11 0)", reverse),
  Volume: path("M2 10Q2 8 4 8H6L10 4.5Q12 3 12 5.5V18.5Q12 21 10 19.5L6 16H4Q2 16 2 14Z") +
    quiet(line("M15.5 8.7Q18 12 15.5 15.3M19.2 5Q25 12 19.2 19", 2.55)),
  Subtitles: cut("M6 4H18Q22.5 4 22.5 8.5V15.5Q22.5 20 18 20H6Q1.5 20 1.5 15.5V8.5Q1.5 4 6 4Z" +
    slot(4, 10, 5) + slot(11, 10, 9) + slot(4, 14, 10) + slot(16, 14, 4)),
};

const reading = {
  Book: baseline.Book,
  Bookshelf: rect(1.6, 3, 4.6, 18, 1.6) + rect(7.8, 6, 4.6, 15, 1.5) +
    quiet(move("rotate(-13 19.5 20)", rect(17.4, 4, 4.5, 17, 1.6))),
  Bookmark: baseline.Bookmark,
  Chapters: quiet(stack([5, 12, 19], y => circle(4, y, 1.95))) +
    stack([5, 12, 19], y => line(`M10 ${y}H${y === 19 ? 17 : 21}`, 3.1)),
  "Text size": line("M11.7 19L16.4 5Q17 3.4 17.6 5L22 19M13.8 14H20.2", 3) +
    quiet(line("M1.7 19L5.25 8.8L8.8 19M2.8 16.2H7.7", 2.15)),
  Highlights: turn(path("M8 3Q8 1 10 1H14Q16 1 16 3V12H8Z") +
    path("M8 13.5H16L14 16V18L10 19V16Z"), 42) + quiet(rect(2, 19.5, 19, 3, 1.5)),
};

// Eight rounded teeth share a continuous cut-out hub.
const teeth = stack([0, 45, 90, 135, 180, 225, 270, 315], a =>
  turn(rect(9.65, 1, 4.7, 5.2, 1.45), a));
const serverUnit = cut("M5 2H19Q22 2 22 5V8Q22 11 19 11H5Q2 11 2 8V5Q2 2 5 2Z" +
  ring(6.5, 6.5, 1.5) + slot(12, 5.4, 7, 2.2));
const system = {
  Settings: teeth + cut(ring(12, 12, 8.65) + ring(12, 12, 3.6)),
  Download: baseline.Download,
  Upload: turn(baseline.Download, 180),
  Refresh: line("M20 9A8.5 8.5 0 1 0 20 15.2", 3.3) +
    path("M20 3Q22 1.5 22 4V10Q22 11 21 11H14Q12 11 13.5 9.5Z"),
  Storage: quiet(path("M2 13L5 5Q5.7 3 8 3H16Q18.3 3 19 5L22 13Z")) +
    cut("M5 12H19Q22 12 22 15V18Q22 21 19 21H5Q2 21 2 18V15Q2 12 5 12Z" + ring(17.5, 16.5, 1.6)),
  Server: serverUnit + quiet(move("translate(0 11)", serverUnit)),
};

const objects = {
  Folder: baseline.Folder,
  Document: cut("M6 2H13V8Q13 10 15 10H20V19Q20 22 17 22H6Q3 22 3 19V5Q3 2 6 2Z" +
    slot(6, 12, 11) + slot(6, 16, 8)) + quiet(path("M14.5 2L21 8.5H15.5Q14.5 8.5 14.5 7.5Z")),
  Calendar: quiet(path("M2 9V7Q2 4 5 4H19Q22 4 22 7V9Z") +
    rect(6, 1.5, 3, 5, 1.5) + rect(15, 1.5, 3, 5, 1.5)) +
    cut("M2 10.5H22V18Q22 22 18 22H6Q2 22 2 18Z" +
      stack([7, 12, 17], x => ring(x, 14, 1.3)) + ring(7, 18.2, 1.3) + ring(12, 18.2, 1.3)),
  Camera: baseline.Camera,
  Clock: cut(ring(12, 12, 10.25) + "M10.6 6a1.4 1.4 0 0 1 2.8 0V11.2L17 13.3a1.4 1.4 0 0 1-1.4 2.4L11.3 13.2Q10.6 12.8 10.6 12Z"),
  Headphones: baseline.Headphones,
};

export const families = { Navigation: navigation, Actions: actions, Media: media, Reading: reading, System: system, Objects: objects };
export const icons = Object.freeze(Object.assign({}, ...Object.values(families), { Saved: baseline.Saved }));
