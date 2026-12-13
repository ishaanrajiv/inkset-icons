import { at, bars, box, circle, cut, dot, lens, line, path, plus, quiet, rect, ring, slot, stack, turn } from "./ink.mjs";

const leaf = quiet(path("M3 5Q3 2 6 2H14L20 8V9H16Q9 9 9 16V22H6Q3 22 3 19Z"));
const archiveLid = quiet(rect(1.5, 2, 21, 5, 1.65));
const stackTop = quiet(rect(5, 1, 14, 2.6, 1.3) + rect(3, 5, 18, 2.6, 1.3));
const dash = path("M1.5 6Q1.5 4 4 4H8L11 7H19Q22 7 22 10H16Q10 10 10 16V21H5Q1.5 21 1.5 18Z");

export const Files = {
  "New document": leaf + plus(16.5,16,4.8,3.15),
  "Search document": leaf + lens(15.3,15.1,4.1),
  "Document settings": leaf + line("M12 13H21M12 19H21", 2.4) + dot(15,13,2.35) + dot(18,19,2.35),
  "Scan document": quiet(stack([0,90,180,270], a => turn(line("M2.5 7V4Q2.5 2.5 4 2.5H7", 2.5),a))) +
    cut(box(6,6,12,12,1.6) + slot(8,9,8) + slot(8,13,5.5)),
  "New folder": quiet(dash) + plus(17, 16.5, 4.25, 3.1),
  "Missing folder": quiet(dash) + path("M13 15C13 9.5 22 9.5 22 14Q22 17 19 18H16Q16 16 18 15C20 13 16 12 16 15Z") + circle(17.5,21,1.5),
  "Folder settings": quiet(dash) + line("M12 13H21M12 19H21", 2.4) + dot(15,13,2.35) + dot(18,19,2.35),
  Archive: archiveLid + cut("M3 8.5H21V18Q21 21.5 17.5 21.5H6.5Q3 21.5 3 18Z" + slot(8,11,8,2.7)),
  Compressed: path("M6 2H9V5H12V8H9V11H12V14H9V19H15V14H12V11H15V8H12V5H15V2H18Q21 2 21 5V19Q21 22 18 22H6Q3 22 3 19V5Q3 2 6 2Z"),
  Print: quiet(rect(5,1.5,14,5.5,1.6) + rect(6,15,12,7.5,1.3)) +
    cut("M1.5 11Q1.5 8.5 4 8.5H20Q22.5 8.5 22.5 11V18H19.5V13.5H4.5V18H1.5Z" + ring(18,11,1.1)),
  Rename: quiet(path("M2 9Q2 6 5 6H13V18H5Q2 18 2 15Z")) + line("M18 4V20M15 3Q18 5 21 3M15 21Q18 19 21 21", 3.2),
  "Move file": leaf + line("M12 16H21M17 12L21 16 17 20", 3),
  Attachment: at(1.6,0,line("M9 12L14 7Q16 5 18 7Q20 9 18 11L10.5 18.5C5 24 -2 17 3.8 11.2L12.5 2.5", 2.85)),
  Inbox: cut("M1.5 14L5.5 4Q6 3 8 3H16Q18 3 18.5 4L22.5 14V18Q22.5 21 19.5 21H4.5Q1.5 21 1.5 18Z M5.5 13H9L10.5 16H13.5L15 13H18.5L16 6H8Z"),
  "File stack": quiet(path("M2 5Q2 2 5 2H13Q16 2 16 5H10Q5 5 5 10V17Q2 17 2 14Z")) +
    cut(box(7,7,15,15.5,2.8) + slot(10,11,9,2.3) + slot(10,16,6,2.3)),
  "Shared file": leaf + circle(16.5,13,3) + path("M11 22Q11 17 16.5 17T22 22Z"),
};

const date = quiet(path("M2 7Q2 4 5 4H18Q21 4 21 7V9H2Z") + rect(6,1.5,3,5,1.5) + rect(14,1.5,3,5,1.5) +
  path("M2 10.5H12Q9 13 9 16V22H5Q2 22 2 19Z"));
const tick = line("M11.5 16.3L15.2 20 22 12.7", 3.1);
const clock = cut(ring(12,13,9) + "M10.6 7H13.4V12L17 14 15.5 16.5 10.6 13.7Z");

export const Productivity = {
  "To do": cut(box(2,2,20,20,4.2) + box(4.8,4.8,14.4,14.4,2)),
  "Completed task": cut(box(2,2,20,20,4.2) + box(4.8,4.8,14.4,14.4,2)) + line("M7.9 12L11 15 16.3 9.3", 2.55),
  Checklist: quiet(bars(11,4,[11,11,11],6.8,2.95)) +
    stack([5,12,19], y => at(1.8,y,line("M0 0L2 2 5.5 -2",2.25))),
  Board: rect(1.4,3,6,15,1.7) + quiet(rect(9.1,3,5.8,19,1.7)) + rect(16.6,3,6,10,1.7),
  Milestone: quiet(rect(3,2,3,21,1.5)) + path("M7.5 4C12 -1 17 8 22 3V14C16 19 13 10 7.5 15Z"),
  Priority: line("M4 11L12 4 20 11M4 20L12 13 20 20", 3.5),
  Deadline: quiet(path("M2 2H5V22H2Z M6.5 3H19L16 7 19 10H6.5Z")) + cut(ring(16,16.8,5.9) + "M15 13H17V16.2L19 17.6 17.9 19.25 15 17.5Z"),
  Reminder: quiet(path("M4 11Q4 5 9 4Q11 1 13 4Q17 4 18 9Q10 8 10 17H2L4 13Z M6 19H11Q10 23 8 22Q6 22 6 19Z")) +
    plus(17.2,16.3,4.5,3),
  "New event": date + plus(16.7,16.3,4.65,3.05),
  "Event confirmed": date + tick,
  Today: quiet(rect(2,4,20,5,2) + rect(6,1.5,3,5,1.5) + rect(15,1.5,3,5,1.5)) +
    cut("M2 10.5H22V18Q22 22 18 22H6Q2 22 2 18Z" + ring(12,16,3.15)),
  Week: quiet(rect(1.5,4,21,5,1.5) + rect(5,1.5,3,5,1.5) + rect(16,1.5,3,5,1.5)) +
    stack([1.5,7.3,13.1,18.9], x => rect(x,11,3.65,10,1.15)),
  Agenda: quiet(line("M4 3V21", 2.8)) + rect(8,2,14,11,2.4) + rect(8,15.5,10,6.5,2),
  Alarm: clock + quiet(line("M2 6L6 2M18 2L22 6M5 19L3.5 21M19 19L20.5 21", 2.85)),
  Stopwatch: cut(ring(12,14,8.75) + "M11 8H13V13L16 16 14 18 11 15Z") +
    quiet(rect(8,1,8,3,1.5) + line("M18.5 7L20.5 5",3)),
  Hourglass: cut("M4 2H20V6Q20 9 16 12Q20 15 20 18V22H4V18Q4 15 8 12Q4 9 4 6Z M7.5 5Q8 9 12 10Q16 9 16.5 5Z M7.5 19H16.5L12 14Z"),
  Calculator: cut(box(3,1,18,22,3.6) + box(6,4,12,4,1) +
    stack([7,12,17], x => ring(x,12,1.45) + ring(x,17.5,1.45))),
  Briefcase: quiet(line("M8 7V4Q8 3 10 3H14Q16 3 16 4V7", 3)) +
    cut(box(1.5,6.5,21,14.5,3) + "M2 12H9V14H2Z M15 12H22V14H15Z M10.5 12H13.5V16H10.5Z"),
  Project: quiet(line("M6 7V17H18M11 7H18", 2.8)) + rect(2,2,9,9,2.4) + dot(18,7,3.7) + rect(14,13,8,8,2.4),
  "Time log": quiet(bars(2,3,[20,9,6],6,3.3)) + cut(ring(16,15.5,6.4) + "M15 11H17V15L20 16 19 18 15 16.5Z"),
  "Recurring task": quiet(line("M2.5 12A9.5 9.5 0 0 1 19 5.5L21 8M21 3V8H16M21.5 13A9.5 9.5 0 0 1 5 19L3 17M3 22V17H8",2.6)) +
    line("M8 12L11 15 16 9",2.75),
  "Work queue": quiet(bars(2,3,[20,11,6],6.8,3.4)) + line("M11.5 18H21M17 14L21 18 17 22",2.85),
  "Quick note": quiet(path("M2 5Q2 2 5 2H18Q21 2 21 5V6L7 21H5Q2 21 2 18Z")) +
    path("M10 19L19 9Q22 6 23 11L13 22H9Z"),
  Meeting: cut(box(1.5,3,21,18,3.5) + ring(12,9.2,3.4) + "M5.5 18C5.5 12 18.5 12 18.5 18Z"),
};
