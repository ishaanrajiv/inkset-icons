import { circle, line, path, quiet, rect } from "./drawings.mjs";
import { cut, move, ring, slot, turn, stack } from "./geometry.mjs";
import { families, icons, speaker } from "./family.mjs";

const mirror = body => move("translate(24 0) scale(-1 1)", body);
const arrow = line("M3.3 12H20.5M13 4.5L20.5 12 13 19.5", 3.5);
const expand = line("M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15", 3.25);
const collapse = line("M3 9H9V3M15 3V9H21M21 15H15V21M9 21V15H3", 3.25);

const Navigation = {
  Forward: mirror(icons.Back),
  "Chevron up": turn(icons.Back, 90),
  "Chevron down": turn(icons.Back, -90),
  "Arrow left": mirror(arrow),
  "Arrow right": arrow,
  "Arrow up": turn(arrow, -90),
  "Arrow down": turn(arrow, 90),
  Expand: expand,
  Collapse: collapse,
  Sidebar: path("M8 3H5Q1.5 3 1.5 6.5V17.5Q1.5 21 5 21H8Z") +
    quiet(path("M10 3H19Q22.5 3 22.5 6.5V17.5Q22.5 21 19 21H10Z")),
  Tabs: quiet(path("M12 7V5Q12 3 14 3H19Q22 3 22 6V7Z")) +
    cut("M2 6Q2 3 5 3H8Q10 3 10.5 5L11.5 8.5H22V18Q22 21 19 21H5Q2 21 2 18Z" + slot(5, 12, 14, 2.5)),
  "Open externally": quiet(line("M9 5H6Q3 5 3 8V18Q3 21 6 21H16Q19 21 19 18V15", 3)) +
    line("M10 14L21 3M13.5 3H21V10.5", 3.2),
  Compass: cut(ring(12, 12, 10.5) + "M18.5 5.5L14.5 14.5 5.5 18.5 9.5 9.5Z") + circle(12, 12, 1.45),
  Location: cut("M12 1.5C3 1.5 -2 12 10.4 22Q12 23.3 13.6 22C26 12 21 1.5 12 1.5Z" + ring(12, 10, 3.35)),
};

const undo = line("M10 4L3 10 10 16M4 10H13Q21 10 21 19", 3.35);
const linkEnd = line("M12.5 6L14 4.5A4.1 4.1 0 0 1 19.8 10.3L16.5 13.6Q14 16 11.4 14.2", 3.3);
const lockBody = cut("M6 10H18Q21 10 21 13V19Q21 22 18 22H6Q3 22 3 19V13Q3 10 6 10Z" + ring(12, 16, 2.15));
const Actions = {
  Minus: line("M4 12H20", 3.5),
  Copy: quiet(path("M5 2H13Q16 2 16 5H10Q5 5 5 10V16Q2 16 2 13V5Q2 2 5 2Z")) + rect(7, 7, 15, 15, 3.4),
  Paste: quiet(rect(8, 1, 8, 5, 2)) +
    cut("M6.5 4V5Q6.5 7.5 9 7.5H15Q17.5 7.5 17.5 5V4Q21 4 21 7.5V19Q21 22.5 17.5 22.5H6.5Q3 22.5 3 19V7.5Q3 4 6.5 4Z" + slot(6.5, 11, 11) + slot(6.5, 15.5, 8)),
  Cut: cut(ring(6, 6, 4.5) + ring(6, 6, 1.65) + ring(6, 18, 4.5) + ring(6, 18, 1.65)) +
    line("M9 8.7L21 19.5M9 15.3L21 4.5", 3.1),
  Undo: undo,
  Redo: mirror(undo),
  Link: linkEnd + turn(linkEnd, 180),
  Filter: path("M3 3H21Q23.6 3 22 5.3L14.5 14V19Q14.5 20 13.5 20.5L10.7 22Q9.5 22.5 9.5 21V14L2 5.3Q.4 3 3 3Z"),
  Sort: line("M7 20V4M2.5 8.5L7 4 11.5 8.5", 3) + quiet(line("M17 4V20M12.5 15.5L17 20 21.5 15.5", 3)),
  Pin: turn(path("M7 2H17Q19 2 18 4L16 6V11L19 14Q20 16 18 16H6Q4 16 5 14L8 11V6L6 4Q5 2 7 2Z") +
    quiet(path("M10.4 16H13.6L12.8 22Q12 24 11.2 22Z")), 40),
  Lock: lockBody + quiet(line("M6.8 10V8A5.2 5.2 0 0 1 17.2 8V10", 3)),
  Unlock: lockBody + quiet(line("M13 10V7.5A4.4 4.4 0 0 1 21.8 7.5", 3)),
  Send: path("M2.7 9.5L20 2Q23 1 22 4L14.5 21.3Q13.4 23.5 12.2 21.3L9.6 15.8 17.4 6.6 8.2 14.4 2.7 11.8Q.5 10.6 2.7 9.5Z"),
  Save: cut("M5 2H7V8H14V2H16L22 8V19Q22 22 19 22H5Q2 22 2 19V5Q2 2 5 2Z M6 20V15Q6 13 8 13H16Q18 13 18 15V20Z"),
};


const loop = line("M15 2.7L19.5 6.7 15 10.7M19 6.7H8Q3 6.7 3 12", 3.15);
const Media = {
  Previous: mirror(icons.Next),
  "Fast forward": mirror(icons.Rewind),
  Stop: rect(3, 3, 18, 18, 4),
  Record: circle(12, 12, 9.5),
  Mute: speaker + quiet(line("M15.5 9L21.5 15M21.5 9L15.5 15", 2.9)),
  Shuffle: quiet(line("M3 18Q7 18 9 15M15 9Q17 6 21 6M18 3L21 6 18 9", 3)) +
    line("M3 6C11 6 13 18 21 18M18 15L21 18 18 21", 3),
  Repeat: loop + turn(loop, 180),
  Queue: quiet(line("M3 5H21M3 12H10M3 19H10", 3.1)) + path("M14 11Q14 9 16 10L22 14Q24 15.5 22 17L16 21Q14 22 14 20Z"),
  Microphone: rect(8, 1, 8, 14, 4) + quiet(line("M4 11A8 8 0 0 0 20 11M12 19V22", 2.8)),
  Music: path("M7 6Q7 4 9 3.7L19 1.8Q21 1.5 21 3.4V16Q21 20 16.5 20Q13 20 13 17Q13 13.2 18 13.2V7L10 8.6V18Q10 22 5.5 22Q2 22 2 19Q2 15 7 15Z"),
  Video: rect(1.5, 5, 14, 14, 3.6) + quiet(path("M17 10L21 7Q22.5 6 22.5 8V16Q22.5 18 21 17L17 14Z")),
  Cast: quiet(line("M3 7V6Q3 4 5 4H19Q21 4 21 6V17Q21 19 19 19H16", 3)) +
    line("M3 11A9 9 0 0 1 12 20M3 15.5A4.5 4.5 0 0 1 7.5 20", 2.6) + circle(3, 20, 1.6),
  Speed: quiet(path("M2 18A10.8 10.8 0 1 1 22 18L18.5 17A7.3 7.3 0 1 0 5.5 17Z")) +
    path("M9.6 15L17 9Q18 8.3 17.7 9.6L14.7 18A3 3 0 1 1 9.6 15Z"),
  Waveform: stack([5, 12, 20, 10, 16, 6], (h, i) => rect(1 + 3.9*i, 12-h/2, 2.9, h, 1.45)),
};

function align(side) {
  return stack([18, 12, 18, 9], (w, i) => {
    const width = side === "justify" ? 18 : w;
    const x = side === "right" ? 21-width : side === "center" ? 12-width/2 : 3;
    return rect(x, 2.9 + i*5.1, width, 2.9, 1.45);
  });
}
const quote = path("M10.5 5C10.5 9 6.5 8 6.5 12H9Q11 12 11 14V18Q11 20 9 20H4Q2 20 2 18V13C2 8 5 5 9 4Q10.5 3.5 10.5 5Z");
const Reading = {
  Bold: cut("M5 4Q5 2 7 2H13C20 2 21 9 17 11.5C22.6 14 21 22 14 22H7Q5 22 5 20Z M9.5 6V10H13C16.3 10 16.3 6 13 6Z M9.5 13.5V18H14C17 18 17 13.5 14 13.5Z"),
  Italic: line("M10 4H20M15 4L9 20M4 20H14", 3.7),
  Underline: line("M5.5 3V9A6.5 6.5 0 0 0 18.5 9V3", 3.45) + quiet(rect(3, 19.2, 18, 3, 1.5)),
  Strikethrough: path("M5 9C3 1 15 -1 19 5L16 7C14 4 8 4 9 7.5L12 9Z M18.5 15C21 23 8 25 4 19L7 16.8C9 20 16 20 14.7 16.8L11 15Z") + quiet(rect(1.5, 10.5, 21, 3, 1.5)),
  "Align left": align("left"),
  Center: align("center"),
  "Align right": align("right"),
  Justify: align("justify"),
  Quote: quote + move("translate(11 0)", quote),
  "Numbered list": quiet(line("M2.5 4L4.5 3V9M2 15C3 12 8 14 5 17L2 20H6", 2.25)) +
    line("M11 6H21M11 17H21", 3.5),
  Translate: quiet(line("M2 5H15M8.5 2.5V5M12 5Q11 13 3 16M5 9L10 14", 2.85)) +
    line("M11.5 21L16.5 9 21.5 21M13.5 17.5H19.5", 2.75),
  Font: line("M4 7V4H20V7M12 4V20M8 20H16", 3.6),
  Notes: cut("M5 2H19Q22 2 22 5V13H16Q13 13 13 16V22H5Q2 22 2 19V5Q2 2 5 2Z" +
    slot(5.5, 6, 13, 2.3) + slot(5.5, 11, 6, 2.3)) + quiet(path("M15 22V16Q15 15 16 15H22Z")),
  Pen: turn(cut("M6 8H18L20 14 12 23 4 14Z" + ring(12, 13, 2.2) + "M11 15.2H13V21.5H11Z") + quiet(rect(5, 2, 14, 4.5, 1.5)), 45),
};

const sync = line("M3 10A9 9 0 0 1 18.5 6L21 9M21 3.5V9H15.5", 3);
const System = {
  "Wi-Fi": quiet(line("M2.5 8Q12 -.5 21.5 8M6 12Q12 6.5 18 12", 3.1)) +
    path("M8.5 16Q12 13 15.5 16L13 19.5Q12 21 11 19.5Z"),
  Bluetooth: line("M6 6.5L18 16.5 11.5 21.5V2.5L18 7.5 6 17.5", 2.9),
  Cloud: path("M7 20C-.7 20 -.7 10 5 9C6 1 18 1 19 10C25 11 24 20 18 20Z"),
  Sync: sync + turn(sync, 180),
  Battery: cut("M5 5H16Q20 5 20 9V15Q20 19 16 19H5Q1 19 1 15V9Q1 5 5 5Z M4 8H17V16H4Z") +
    quiet(rect(5.4, 9.3, 7.5, 5.4, 1) + rect(21, 9, 2.5, 6, 1.2)),
  Power: line("M6.5 5.7A9 9 0 1 0 17.5 5.7M12 2.5V11", 3.4),
  Sun: circle(12, 12, 5.25) + quiet(stack([0,45,90,135,180,225,270,315], a => turn(line("M12 2V4", 2.7), a))),
  Moon: path("M20 15C12 17 7 10 10 3Q10.5 1 8.5 2C-2 6 1 22 12 22Q18 22 21.5 16Q22 14.5 20 15Z"),
  Monitor: rect(1.5, 3, 21, 14, 3.3) + quiet(path("M9 17H15L16 20H18Q20 22.5 17 22.5H7Q4 22.5 6 20H8Z")),
  Phone: cut("M8 1H16Q20 1 20 5V19Q20 23 16 23H8Q4 23 4 19V5Q4 1 8 1Z" + slot(9, 18.5, 6)),
  Keyboard: cut("M5 4H19Q23 4 23 8V16Q23 20 19 20H5Q1 20 1 16V8Q1 4 5 4Z" +
    stack([5, 9.7, 14.3, 19], x => ring(x, 8.3, 1.2) + ring(x, 12, 1.2)) + slot(6, 15, 12)),
  Terminal: cut("M5 3H19Q23 3 23 7V17Q23 21 19 21H5Q1 21 1 17V7Q1 3 5 3Z M4 8L6 6 12 12 6 18 4 16 8 12Z" + slot(12, 15.3, 7, 2.4)),
  Database: path("M2.5 6C2.5 .2 21.5 .2 21.5 6S2.5 11.8 2.5 6Z M2.5 15.8C6 19 18 19 21.5 15.8V18C21.5 24 2.5 24 2.5 18Z") +
    quiet(path("M2.5 9.6C6 12.8 18 12.8 21.5 9.6V12C21.5 18 2.5 18 2.5 12Z")),
  Processor: cut("M7 4H17Q20 4 20 7V17Q20 20 17 20H7Q4 20 4 17V7Q4 4 7 4Z M9 9H15V15H9Z") +
    quiet(stack([0,90,180,270], a => turn(stack([7,12,17], x => rect(x-1.25, 1, 2.5, 4, 1.2)), a))),
};

const person = circle(12, 7, 5.1) + path("M3 19C3 10.5 21 10.5 21 19Q21 22 18 22H6Q3 22 3 19Z");
const Objects = {
  Mail: path("M2 7L10 13Q12 14.6 14 13L22 7V17Q22 20 19 20H5Q2 20 2 17Z") +
    quiet(path("M2.5 5Q3 3.7 5 3.7H19Q21 3.7 21.5 5L13 11Q12 11.8 11 11Z")),
  Message: path("M2 11C2 -1 22 -1 22 11Q22 20 11 20L5 22Q3 22.6 4 20L5 17Q2 15 2 11Z"),
  Bell: path("M4.5 10Q4.5 4 10 3V2.5Q12 0 14 2.5V3Q19.5 4 19.5 10V12L22 16Q23 18 20 18H4Q1 18 2 16L4.5 12Z") +
    quiet(path("M8.5 19.5H15.5C15 24 9 24 8.5 19.5Z")),
  Person: person,
  People: move("translate(-2 3) scale(.84)", person) +
    quiet(path("M12.5 4C21 -1 24 12 15.5 11Q16 7 12.5 4Z M15 12C20 11 23 14 23 18Q23 20 21 20H17Q18 15 15 12Z")),
  Heart: path("M12 6C6 -2 -3 7 4 15L10 21Q12 23 14 21L20 15C27 7 18 -2 12 6Z"),
  Star: path("M10.4 2.8Q12 -.5 13.6 2.8L16 7.4 21 8Q24 8.5 22 11L18.3 14.5 19.2 19.7Q19.7 23 16.8 21.4L12 19 7.2 21.4Q4.3 23 4.8 19.7L5.7 14.5 2 11Q0 8.5 3 8L8 7.4Z"),
  Globe: line("M2.5 12A9.5 9.5 0 1 0 21.5 12A9.5 9.5 0 1 0 2.5 12M2.5 12H21.5M12 2.5C6 6 6 18 12 21.5C18 18 18 6 12 2.5Z", 2.6),
  Photo: quiet(cut("M2 15V7Q2 3 6 3H18Q22 3 22 7V13L17 8Q16 7 15 8L10 14 7 11Q6 10 5 11Z" + ring(10.5, 7.5, 2))) +
    path("M2 18L6 13 10 17 16 10 22 16V17Q22 21 18 21H6Q2 21 2 18Z"),
  Cart: path("M4 6H21Q23 6 22 9L20 15Q19.5 16.5 18 16.5H8Q6.5 16.5 6 15Z") + line("M2 3H4.5L6.5 10", 2.8) +
    quiet(circle(9, 20.5, 2.1) + circle(18, 20.5, 2.1)),
  Tag: cut("M2 5Q2 2 5 2H12L21.5 11.5Q23 13 21.5 14.5L14.5 21.5Q13 23 11.5 21.5L2 12Z" + ring(7.4, 7.4, 2.1)),
  Eye: cut("M1 12Q12 -5 23 12Q12 29 1 12Z" + ring(12, 12, 5)) + circle(12, 12, 2.8),
  Key: cut("M2 17L10 9A6.2 6.2 0 1 1 15 14L13 16H10V19H7V22H2Z" + ring(16.7, 7.3, 2.15)),
  Box: quiet(path("M2 6L11 1.6Q12 1.1 13 1.6L22 6 12 10.6Z")) +
    path("M2 8L11 12.5V22.5L3 18.5Q2 18 2 17Z M22 8L13 12.5V22.5L21 18.5Q22 18 22 17Z"),
};

export const additions = { Navigation, Actions, Media, Reading, System, Objects };
export const collection = Object.fromEntries(Object.entries(families).map(([name, group]) =>
  [name, { ...group, ...additions[name] }]));
export const artwork = Object.freeze(Object.assign({}, ...Object.values(collection), { Saved: icons.Saved }));
