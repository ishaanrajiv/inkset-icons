import { bars, box, cross, cut, dot, flip, line, path, quiet, rect, ring, slot, stack, turn } from "./ink.mjs";

const tab = quiet(path("M1 9H3L6 3H14L17 9H23V12H1Z"));

const upper = quiet(rect(2,2,20,4,1.6));
const pointer = line("M4 3L14 12 4 21M13 3L22 12 13 21",3.15);

export const Browser = {
  Browser: cut(box(1,3,22,18,3) + box(3.8,9,16.4,9.4,.8) + ring(5,6,1.15) + slot(9,5,10,2)),
  "Address bar": cut(box(1,5,22,14,4.5)+ring(7.3,12,3.5)+slot(12.5,10.5,7,3)) +
    rect(6.2,9.5,2.2,5,1.1),
  "Tab overview": quiet(path("M5 10V5Q5 2 8 2H20Q23 2 23 5V13Q23 16 20 16H16V13H20V5H8V10Z")) +
    cut(box(1,8,17,14,2.5)+box(4,11,11,8,.7)),
  "Close tab": quiet(path("M1 9H3L5.5 3H12L15 9H9V12H1Z")) + cross(16.8,15.5,4.25,3),
  "Pin tab": quiet(path("M2 19V5Q2 3 4 3H20Q22 3 22 5V19H19V6H5V19Z")) +
    path("M8 8H16V10H15V14L17.5 17H13.5L12 22 10.5 17H6.5L9 14V10H8Z"),
  "Reopen tab": quiet(path("M17 6H22V21H2V16H5V18H19V9H17Z")) +
    line("M14 14C14 8 12 6 3 6M7 2L3 6 7 10",2.9),
  "Tab group": tab + rect(2,14,9,7,1.75) + rect(13,14,9,7,1.75),
  "Reading list": cut("M2 3H10V21L6 18 2 21Z") + quiet(bars(13,4,[9,9,6],6,3.2)),
  "Reader mode": quiet(cut(box(1,2,22,20,3)+box(4,5,16,14,.85))) + bars(6,7,[12,12,8],4.15,2.25),
  "Site settings": upper + line("M3 12H21M3 19H21",2.7) + dot(7,12,3.35) + dot(16.5,19,3.35),
  Extensions: path("M3 5H8C7 -1 16 -1 15 5H20V10C25 9 25 17 20 16V21H14C15 16 7 16 8 21H3V15C8 16 8 8 3 9Z"),
  Cookies: cut("M13 1Q11 8 18 8Q17 12 23 12C23 25 3 27 1.5 14Q0 2 13 1Z" +
    ring(7,10,1.9)+ring(11,17,2)+ring(17,15,1.4)) + quiet(dot(20,4,2.25)),
  "RSS feed": dot(5,19,2.85) + line("M3 10Q14 10 14 21M3 3Q21 3 21 21",3.2),
  "Page source": upper + line("M7 10L2 15 7 20M17 10L22 15 17 20M13.5 9L10.5 22",2.75),
  "Private window": quiet(path("M1 18V5Q1 3 4 3H20Q23 3 23 6V18H20V8H4V18Z")) +
    cut(box(6,14,12,8.5,1.8) + ring(12,18,1.65)) + line("M9 14Q9 8 12 10Q15 8 15 14",2.55),
  "Content blocker": path("M2 3H22V6H2Z M2 9H10V12H2Z M2 15H8V18H2Z") +
    cut(ring(16,15.5,6.7)+slot(11.7,14.25,8.6,2.5)),
  "Web app": quiet(cut(box(1,2,22,20,4)+box(4,5,16,14,1.5))) +
    stack([6.5,13],x=>rect(x,7,4.6,4.15,1.2)+rect(x,13,4.6,4.15,1.2)),
  "Sidebar right": cut(box(1,3,22,18,2.6) + box(4,6,10,12,.6) + slot(16,8,5) + slot(16,13,5)),
  "Pop up": quiet(path("M2 6H10V9H5V18H17V16H20V21H2Z")) +
    cut(box(10,2,13,12,2.2)+box(12.8,4.8,7.4,6.4,.7)),
  "Clear history": quiet(line("M3 7Q13 -2 20 7Q23 10 21 16M2 3V9H8",2.8)) +
    cross(10,17,4.4,3.1),
};

const upRight = line("M4 20L20 4H8M20 4V16",3.5);
const bend = line("M4 3V9Q4 15 10 15H21M15 9L21 15 15 21",3.25);
const swap = line("M3 7H21M16.7 2.7L21 7 16.7 11.3M21 17H3M7.3 12.7L3 17 7.3 21.3",2.75);
const bar = rect(2,4,3.4,16,1.5);
const next = line("M6.75 5L13.75 12 6.75 19",3.1);

export const Movement = {
  "Arrow up right": upRight,
  "Arrow up left": flip(upRight),
  "Arrow down right": turn(flip(upRight),180),
  "Arrow down left": turn(upRight,180),
  "Double chevron right": pointer,
  "Double chevron left": flip(pointer),
  "First page": bar + flip(next),
  "Last page": flip(bar) + next,
  "Return right": bend,
  "Swap vertically": turn(swap,90),
  "Reorder": bars(1,3,[12,12,12],7.25,3.4) + line("M18.5 4V20M15.5 7L18.5 4 21.5 7M15.5 17L18.5 20 21.5 17",2.55),
  "Select all": quiet(path("M1 17V4Q1 1 4 1H17V4H4V17Z")) +
    cut(box(6,6,17,17,3.2) + "M8 14L10 12 13.5 15.5 18.5 10.5 21 13 13.5 20Z"),
};
