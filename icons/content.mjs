import { at, bars, box, cut, dot, flip, line, path, quiet, rect, ring, slot, turn } from "./ink.mjs";

const screen = box(1.5,2,21,15,2.8);
const play = "M9.5 5.5L16 9.5 9.5 13.5Z";
const star = "M10.4 2.8Q12 -.5 13.6 2.8L16 7.4 21 8Q24 8.5 22 11L18.3 14.5 19.2 19.7Q19.7 23 16.8 21.4L12 19 7.2 21.4Q4.3 23 4.8 19.7L5.7 14.5 2 11Q0 8.5 3 8L8 7.4Z";
const softSeat = rect(5,1,14,15,3.65);
const episode = cut(box(1,3,12,18,2.4) + "M5 8L10 12 5 16Z");
const laurel = path("M11 19Q8 23 5 18L8 18Q3 17 2 13L5 14Q1 11 2 7L6 10Q4 6 7 3Q9 5 8 9L7 12Q11 13 11 19Z");

export const Discovery = {
  "Half star": cut(star + "M12 5L14.4 9.6 19.4 10.3 15.5 14 16.4 19 12 16.6Z"),
  Watchlist: cut("M3.5 4Q3.5 2 6 2H18Q20.5 2 20.5 4V21Q20.5 23 18 21.7L12 18 6 21.7Q3.5 23 3.5 21Z" +
    "M9.5 6L16 10.5 9.5 15Z"),
  Resume: cut(screen+play) + rect(2,19,11,3.25,1.6) + quiet(rect(15,19,7,3.25,1.6)),
  "Up next": cut(box(2,2,15.5,15.5,2.5)+"M7 5.5L14 10 7 14.5Z") +
    quiet(path("M7 19H19V7H22V19Q22 22 19 22H7Z")),
  Episode: episode + quiet(bars(15,4,[8,8,6],6.25,3.6)),
  Season: quiet(rect(6,1,12,2.55,1.2)+rect(3,5,18,2.55,1.2)) +
    cut(box(1,9,22,13.5,2.7)+"M10 12L16 16 10 20Z"),
  Trailer: cut(box(1.5,6,21,15.7,2.6)+"M9 9L16 14 9 19Z") + quiet(line("M3 5L19 2",3)),
  Credits: quiet(dot(6,6,3.8)+path("M1 16Q1 11 6 11Q11 11 11 16Z")) +
    bars(13,3,[10,7,9],5.3,2.75) + rect(2,18.8,20,3,1.5),
  "Programme guide": quiet(rect(1,2,5,20,1.3)) + rect(8,2,15,5.3,1.2) +
    rect(8,9.35,5,5.3,1.1) + rect(15,9.35,8,5.3,1.1) +
    rect(8,16.7,10,5.3,1.1) + rect(20,16.7,3,5.3,1.1),
  "Featured": quiet(laurel + flip(laurel)) + at(5.4,1.5,path(star),.55),
  Ticket: at(1,1,turn(cut("M3 5H21Q23 5 23 7V9A3 3 0 1 0 23 15V17Q23 19 21 19H3Q1 19 1 17V15A3 3 0 1 0 1 9V7Q1 5 3 5Z" +
    box(13,7,2.4,4,.9)+box(13,13,2.4,4,.9)),-17),.915),
  Seat: softSeat + quiet(path("M1 12H4V18H20V12H23V19Q23 21 20 21H17V23H14V21H10V23H7V21H4Q1 21 1 19Z")),
  Theatre: cut("M2 3Q11 7 22 3V9Q22 20 12 23Q2 20 2 9Z" + ring(8.2,10,1.85) + ring(15.8,10,1.85) +
    "M6 13Q12 17 18 13Q12 24 6 13Z"),
  "Watch party": quiet(cut(screen+play)) + dot(6,16,3.5) + dot(18,16,3.5) +
    path("M1 23Q1 19.5 6 19.5Q11 19.5 11 23Z M13 23Q13 19.5 18 19.5Q23 19.5 23 23Z"),
  "Parental controls": cut("M12 1L22 5V11Q22 19 12 23Q2 19 2 11V5Z" +
    ring(12,9,3.1) + "M7 16Q7 13 12 13Q17 13 17 16L12 19Z"),
  "Audio language": quiet(path("M1 9H4L9 5V19L4 15H1Z")) +
    line("M11 19L16.5 5 22 19M13 15H20",2.85),
  "Release date": quiet(rect(2,3,20,4.5,1.6)+rect(5,1,3,6,1.4)+rect(16,1,3,6,1.4)) +
    cut(box(2,9,20,13,2.5)+"M10 11L16 15.5 10 20Z"),
  Channels: cut(box(2,6,20,15,2.45)+box(4.7,8.7,10.3,9.6,.7)+ring(18.4,11,1.3)+ring(18.4,16,1.3)) +
    quiet(line("M8 2L12 6 16 2",2.6)),
};

const hat = path("M1 8L12 2 23 8 12 14Z");
const pencil = turn(path("M9 2H15V16L12 22 9 16Z"),35);
const page = box(3,1.5,18,21,2.35);

export const Learning = {
  Graduation: hat + quiet(path("M5 12L12 16 19 12V18Q12 23 5 18Z") + rect(20.5,8,2.8,11,1.4)),
  School: cut("M1 10L12 2 23 10V21H15V15H9V21H1Z" + ring(12,9.5,2.5) +
    box(4,12,2.2,5,1) + box(17.8,12,2.2,5,1)),
  Student: at(2.4,.25,hat,.8) + path("M8 10L12 12 16 10Q16 16 12 16Q8 16 8 10Z") +
    quiet(path("M3 22Q3 17 12 17Q21 17 21 22Z")),
  Lecture: quiet(path("M2 4H22V17H14V14H19V7H2Z")) +
    dot(6,9.5,3.9) + path("M1 22V18Q2 14 7 14L15 9 16 12 11 17V22Z"),
  Blackboard: cut(box(1.5,3,21,14,2.5)+slot(5,6.5,14,2.5)+slot(5,11,8,2.5)) +
    quiet(line("M7 17L4 22M17 17L20 22",2.8)),
  Notebook: cut(page+slot(10,6,8,2.6)+slot(10,11,6,2.6)) + quiet(bars(1,5,[5,5,5],5.7,3)),
  Flashcards: quiet(turn(rect(2.5,3.3,13,17,2.6),-14)) +
    cut(box(7,4,15,18,2.35)+slot(10,9,9,2.5)+slot(10,14,6,2.5)),
  Quiz: cut(box(2,2,20,18.5,3.2) + "M7.5 9C7.5 2 17 3 17 8Q17 11 13 12.5V14H10.5V11C14.5 9.5 16 6 12 6.5Q10 6.5 10 9Z" +
    ring(11.8,17,1.55)),
  Assignment: quiet(path("M1 5Q1 2 4 2H13V6H5V18H13V22H4Q1 22 1 19Z")) +
    at(6.1,3.25,pencil,.81),
  "Lesson plan": quiet(path("M1 5Q7 4 11 7V14L7 10 3 14 10 21Q6 19 1 20Z M13 7Q18 4 23 5V20L14 21 22 13 18 9 13 14Z")) +
    line("M6 14L11 19 18 12",2.7),
  Abacus: quiet(line("M2 3V21M22 3V21M2 6H22M2 12H22M2 18H22",2.3)) +
    rect(5,3,9,5,1.7) + rect(13,9.5,6,5,1.7) + rect(5,16,6,5,1.7),
  "Reading glasses": cut("M1 9H23V14C23 22 13 22 13 14H11C11 22 1 22 1 14Z" +
    box(3.5,11.5,5,5.2,2.1)+box(15.5,11.5,5,5.2,2.1)) + quiet(line("M2.5 9L5 5M21.5 9L19 5",2.7)),
  Quill: path("M1 21L10 12 5 15Q3 4 23 1L20 8 14 10 19 10Q15 18 9 17L3 23Z") +
    quiet(rect(11,20,11,2.7,1.3)),
  Footnote: quiet(bars(2,3,[11,14,20,10],5.4,2.8)) + line("M17 4L20 2V9",2.75),
  "Glossary": cut(box(2,2,16,20,2.5)+"M4 17L8 6H12L16 17H13L12 15H8L7 17Z") + path("M9 12H11L10 9Z") +
    quiet(rect(19.5,3,3.1,5,1)+rect(19.5,10,3.1,5,1)+rect(19.5,17,3.1,5,1)),
  "Book discussion": quiet(path("M1 7L6 8V15H10V22L1 19Z M13 18L21 14V19L13 22Z")) +
    cut("M7 2H23V13H17L11 17V13H7Z" + slot(10,6,10,2.75)),
  "Study group": dot(7,6.5,3.85) + dot(17,6.5,3.85) +
    path("M2 11L11 14V22L2 19Z M13 14L22 11V19L13 22Z"),
  Diploma: quiet(turn(path("M5 4H16Q19 4 19 6V10L14 8 10 10 9 16H5Q3 16 3 13V6Q3 4 5 4Z"),-14)) +
    cut(ring(16,14,5.4)+ring(16,14,2.4)) + path("M12 17L15 18 13 23 11 21Z M17 18L20 17 21 22 18 23Z"),
};
