import { box, cut, dot, line, path, quiet, rect, ring, slot, turn } from "./ink.mjs";

const screw = path("M10.4 2H13.6V11H10.4Z M9 1H15V4H9Z");
const handle = cut(box(7.7,10,8.6,12.5,3.8)+slot(10,13,4,2.45));
const jaws = path("M6 2L10 8H14L18 2C21 10 17 13 12 13C7 13 3 10 6 2Z");
const frame = box(2,2,20,20,3);

export const Tools = {
  Wrench: turn(cut("M7 2L8 8H16L17 2Q23 10 15 13V19A3 3 0 0 1 9 19V13Q1 10 7 2Z" + ring(12,18.7,1.45)),42),
  Screwdriver: turn(handle + quiet(screw),36),
  Pliers: jaws + quiet(line("M11 11L5 21M13 11L19 21",3.9)),
  "Tape measure": cut(box(1,3,17,17,5)+ring(9.5,11.5,4.6)) +
    quiet(path("M8 17H20V13H23V20H8Z")) + dot(9.5,11.5,2.35),
  Level: cut(box(1,7,22,10,1.9)+box(7,9.5,10,5,1)) + dot(12,12,1.65) +
    quiet(line("M3 4H21M3 20H21",2.25)),
  Clamp: path("M6 2H20V7H8V17H20V22H6Q3 22 3 19V5Q3 2 6 2Z") +
    quiet(line("M16 10V17M13 10H19",2.65)),
  Toolbox: path("M2 2L5 5 8 4.4 8.8 1C12.4 4 11.6 7.9 9.5 9.2L10.5 11H6L5.6 9.5Q.5 8 2 2Z M13.5 11L16 5.5 17 2 21 3.6 18.7 7 17.3 11Z") +
    quiet(cut("M1 11H23L21.5 20Q21.2 22 19 22H5Q2.8 22 2.5 20Z" + slot(7.5,14.5,9,3))),
  Ladder: line("M5 2V22M19 2V22M5 6H19M5 12H19M5 18H19",3.05),
  Gloves: path("M2 11V6Q2 2 5 2Q9 2 9 6V9Q12 7 11 13L8 17H3Z M13 13Q12 7 15 9V6Q15 2 19 2Q22 2 22 6V13L20 17H15Z") +
    quiet(rect(3,18,6,4,1)+rect(15,18,6,4,1)),
  Helmet: path("M2 15Q2 4 10 4V11H14V4Q22 5 22 15Z") +
    rect(10.5,2,3,9,1.4) + quiet(rect(1,17,22,4,1.8)),
  Brush: turn(path("M6 11L9 3Q12 0 15 3L18 11Z M3 14H21V20H17V17H15V20H9V17H7V20H3Z") + quiet(rect(3,10,18,3,1)),16),
  Bucket: path("M1 7H23V10H1Z M3 12H21L18 22H6Z") + quiet(line("M6 7Q8 1 12 2Q16 1 18 7",2.6)),
  Flashlight: turn(cut("M6 5H18L15.5 11V20Q15.5 22 13 22H11Q8.5 22 8.5 20V11Z" + slot(10.5,12,3,2)) +
    quiet(rect(5,2.5,14,2.6,1.3)),34),
  "Light switch": cut(frame + box(6,5,12,14,1.5)) + rect(7,6,10,6,.65) + quiet(rect(7,14,10,4,1)),
  "Measuring cup": cut("M2 3H17V19Q17 22 14 22H5Q2 22 2 19Z" +
    slot(4,6,9)+slot(4,10,6)+slot(4,14,9)) + quiet(line("M17 7H21V16H17",3)),
  "Safety vest": cut("M6 2H9L11 9V22H2V10L5 9Z M15 2H18L19 9 22 10V22H13V9Z" +
    slot(4,13,5,2.65)+slot(15,13,5,2.65)),
  "Floor plan": path("M2 2H22V22H16V19H19V11H15V8H19V5H11V11H8V5H5V19H10V22H2Z") +
    quiet(path("M10 20V14Q16 14 16 20Z")),
};

const axis = line("M2 21H22M3 21V3",2.8);
const oval = line("M2 12A10 4 0 1 0 22 12A10 4 0 1 0 2 12Z",2.05);
const tripod = quiet(line("M7 22L12 13 17 22M12 13V21",2.7));

export const Science = {
  Atom: oval + turn(oval,60) + turn(oval,120) + dot(12,12,1.85),
  Orbit: turn(cut("M.5 12C.5 3 23.5 3 23.5 12S.5 21 .5 12Z M4 12C4 7 20 7 20 12S4 17 4 12Z"),-30) +
    dot(12,12,2.6) + quiet(dot(18.5,5,3.8)),
  Telescope: turn(path("M2 9H8V14H2Z M9 8H14V15H9Z M15 6H22V17H15Z"),-28) + tripod,
  Microscope: turn(rect(4,5,6,10,1.4)+quiet(rect(5,2.5,4,3,1)),30) +
    line("M14 8Q21 8 21 14Q21 20 14 20H8M4 21H22M2 16H10",2.6),
  "Test tube": turn(cut("M6 2H18V5H17V17A5 5 0 1 1 7 17V5H6Z M9.5 5H14.5V12H9.5Z"),34),
  Beaker: cut("M2 3H22L20 7V19Q20 22 17 22H7Q4 22 4 19V7Z M7 6H17V10Q13 9 11 12Q9 14 7 12Z" +
    ring(11,17.5,1.45)+ring(15.6,14,1.3)),
  Molecule: quiet(line("M5 15L11 6 19 11 17 20",2.65)) + dot(5,15,4.15) +
    dot(11,5.5,4.15) + dot(19,11,3.6) + dot(17,20,3),
  "DNA helix": line("M5 2C5 12 19 12 19 22M19 2C19 12 5 12 5 22",2.85) +
    quiet(line("M6 4H18M6 20H18M9 8H15M9 16H15",2.25)),
  Geometry: line("M3 21L12 5 21 21Z",3) + quiet(dot(12,4,3.5)),
  "Square root": line("M2 12H5L9 20 14 4H22",3.5),
  Infinity: line("M12 12C8 4 2 4 2 12S8 20 12 12S22 4 22 12S16 20 12 12Z",3.5),
  "Sine wave": line("M1.8 12C3 1 9 1 12 12C15 23 21 23 22.2 12",3.05) +
    quiet(rect(2,10.75,20,2.5,1.25)),
  "Right angle": axis + rect(4,14,6,6,1.15) + quiet(line("M9 17L21 5",2.8)),
};
