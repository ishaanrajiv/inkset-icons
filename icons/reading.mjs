import { at, bars, box, circle, cut, dot, flip, lens, line, path, plus, quiet, rect, ring, slot, stack, turn } from "./ink.mjs";

// A book block, a gap, then the cue at lower right. Keep the page edge
// readable where the cue would otherwise swallow the foot of the book.
const binding = cut("M6 1.5H16Q19 1.5 19 4.5V9H14Q10 9 10 13V16H5Q3 16 3 18Q3 20 5 20H10V22H5Q1 22 1 18V6Q1 1.5 6 1.5Z" + slot(4.5,5,10,2.25));
const pile = quiet(path("M1.5 9Q1.5 5.5 5 5.5H18Q21.5 5.5 21.5 9Z") + rect(5, 1.5, 13, 2.5, 1.25));
const partialPile = pile + path("M1.5 10.5H16Q11 11 11 16V22H5Q1.5 22 1.5 18.5Z");
const pages = path("M2 5Q2 2.5 4 3Q9 3 11 5V21Q8 19 4 19Q2 19 2 17Z");
const target = line("M20.5 10A9 9 0 1 1 14 3.2", 2.8) + circle(11.5, 12.5, 3.4);

export const Library = {
  Library: path("M2 7L11 1.8Q12 1.2 13 1.8L22 7Q24 9 21 9H3Q0 9 2 7Z") +
    quiet(stack([4,10,16], x => rect(x, 10.5, 4, 7.5, 1))) + rect(1.5, 19.5, 21, 3, 1.5),
  Collections: pile + rect(1.5, 10.5, 20, 11.5, 3.4),
  "Add collection": partialPile + plus(17.7,16.8,3.95,2.8),
  "Remove collection": partialPile + line("M13.6 16.8H21.8",2.8),
  "Import book": binding + line("M12.5 16H21.5M16.5 12L12.5 16 16.5 20", 2.9),
  "Finished book": binding + line("M12.5 16L15.8 19.5 22 12.6", 2.9),
  "Find in book": binding + lens(16,15.2,3.5,2.55),
  Author: circle(9, 6, 4.5) + path("M1 18Q1 12 9 12H13L8 18V22H4Q1 22 1 18Z") +
    quiet(path("M11 18L18.8 8.5Q21 6.5 22.6 9.6L23 10.5 14.5 21 10.5 22Z")),
  Publisher: cut(box(2, 2, 13, 20, 2.8) + stack([5.2, 10.2], x =>
    stack([5, 10, 15], y => box(x, y, 2.7, 3, .55)))) +
    quiet(path("M17 8H19Q22 8 22 11V19Q22 22 19 22H17Z")),
  Series: stack([1.5, 8.8, 16.1], x => cut(box(x, 3, 5.8, 18, 1.4) + ring(x+2.9, 16.8, 1.35))),
  "Reading goal": target + quiet(path("M10.5 12L16 6V3.5L20 0.8V4H23.2L20 8H18L12.5 14Z")),
  Streak: cut("M11 1Q18 5 17 11L20 8C27 25 2 28 3 13Q3.5 9 7 6L8 10Q11 7 11 1Z M12 12C9 15 7 19 12 20C17 19 15 15 12 12Z"),
  Dictionary: quiet(flip(pages)) + cut("M1 5Q1 2 4 2H14Q17 2 17 5V19Q17 22 14 22H4Q1 22 1 19Z M3.5 17L7.4 6H10.6L14.5 17H11.5L10.9 15H7L6.5 17Z") + path("M7.6 12.8L9 8.5 10.4 12.8Z"),
  "Read aloud": path("M1 10Q1 8 3 8H5L11 3Q13 2 13 5V19Q13 22 11 21L5 16H3Q1 16 1 14Z") +
    quiet(bars(15,6,[8,6,8],4.8,2.55)),
  Audiobook: quiet(line("M2.5 13V12A9.5 9.5 0 0 1 21.5 12V13", 2.9)) +
    path("M1 13Q5 12 10.9 15V22Q6 20 3 20Q1 20 1 18Z M23 13Q19 12 13.1 15V22Q18 20 21 20Q23 20 23 18Z"),
  Newspaper: cut(box(1.5, 3, 17, 18, 2.6) + slot(4, 6, 12, 2.2) + box(4, 10.5, 5, 7, 1) +
    slot(10.5, 10.5, 5.5) + slot(10.5, 15.5, 5.5)) + quiet(path("M20 7Q23 7 23 10V17Q23 20 20 20Z")),
  Magazine: quiet(rect(2,3,3,18,1.4)) + cut(box(6.5,1.5,15.5,21,2.6) +
    box(9,5,10.5,3.25,.6) + slot(9,13,7) + slot(9,17,5)),
  Comic: path("M2 5Q2 2 5 2H11L8 12H2Z M2 14H14L10 22H5Q2 22 2 19Z") +
    quiet(path("M13.5 2H19Q22 2 22 5V12H10.5Z M16.5 14H22V19Q22 22 19 22H12.5Z")),
  Citation: quiet(line("M6 3H3V21H6M18 3H21V21H18", 2.9)) +
    line("M9.5 9L12.5 6.5V17.5M10 17.5H15", 2.8),
  "Reading time": pages + quiet(path("M13 5Q16 3 20 3Q22 3 22 5V8Q17 6 13 9Z")) +
    cut(ring(18, 16, 5.35) + "M17 12H19V15.5L21.4 17 20.3 18.8 17 16.7Z"),
};

const measure = line("M4 12H20M7.5 8.5L4 12 7.5 15.5M16.5 8.5L20 12 16.5 15.5", 2.8) +
  quiet(line("M2 5V19M22 5V19", 2.25));
const extend = line("M5 3V21M2.3 5.7L5 3 7.7 5.7M2.3 18.3L5 21 7.7 18.3", 2.65);

export const Reader = {
  "Scroll mode": quiet(rect(5, 1, 14, 4, 1.3) + rect(5, 19, 14, 4, 1.3)) + rect(5, 7, 14, 10, 2),
  Spread: rect(1, 4, 10, 16, 1.9) + quiet(rect(13, 4, 10, 16, 1.9)),
  "Turn page": path("M4 5Q4 2 7 2H17Q20 2 20 5V11H12Q9 11 9 14V22H7Q4 22 4 19Z") +
    quiet(path("M11 22V15Q11 13 13 13H20Z")),
  "Fit width": measure,
  "Fit height": turn(measure, 90),
  Margins: quiet(rect(1.5, 3, 3, 18, 1.5) + rect(19.5, 3, 3, 18, 1.5)) + bars(7, 5, [10, 10, 10], 5.5),
  "Line spacing": extend + quiet(bars(10.5, 3, [12,12,12,12], 5.1)),
  "Letter spacing": at(0, -.6, turn(extend, -90)) + path("M5 13L10 1.6H14L19 13H15.5L12 4.7 8.5 13Z") + rect(9, 9.5, 6, 2.25, .5),
  Paragraph: path("M13 2V21Q11 23 9.5 21V14C.5 14 .5 2 9.5 2Z M15.5 2H21V5H19V21Q17.5 23 15.5 21Z"),
  Hyphenation: quiet(bars(2, 4, [20, 10, 15], 6.5, 3.2)) + rect(14.5, 10.5, 7.5, 3.2, 1.6),
  "Wrap text": quiet(bars(2, 3, [20, 11, 5], 6.8, 3.1)) +
    line("M15 11.3H17.5Q21 11.3 21 14.7Q21 18 17.5 18H11M14 15L11 18 14 21", 2.75),
  Theme: cut("M12 1.5C-2 1.5 -2 22.5 11 22.5Q15 22.5 14 19Q13 15.5 18 15.5C26 15.5 23 1.5 12 1.5Z" +
    ring(6.4, 12.2, 1.7) + ring(10, 6.8, 1.7) + ring(16.5, 8.2, 1.7)),
  Brightness: path("M3 16A9 9 0 0 1 21 16Z") + rect(2,18.5,20,3,1.5) +
    quiet(line("M12 2V4M3.5 5L5 6.5M20.5 5L19 6.5",3)),
  Contrast: cut(ring(12, 12, 10.5) + "M12 4.5A7.5 7.5 0 0 0 12 19.5Z"),
  Focus: quiet(stack([0,90,180,270], a => turn(line("M3 8V5Q3 3 5 3H8", 2.8), a))) + circle(12, 12, 4.6),
  "Text cursor": line("M12 5V19M6 3Q12 3 12 7Q12 3 18 3M6 21Q12 21 12 17Q12 21 18 21", 3),
};
