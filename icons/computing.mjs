import { box, cut, dot, line, path, quiet, rect, ring, slot, stack } from "./ink.mjs";

// Key legends are drawn as shapes. They stay independent of an app's font.
const commandLine = line("M4 6L10 12 4 18M13 18H21",3.2);
const backspace = "M1.5 11L8 4H20Q23 4 23 7V17Q23 20 20 20H8L1.5 13Q.5 12 1.5 11Z";
const cancel = "M9 9L11 7 14 10 17 7 19 9 16 12 19 15 17 17 14 14 11 17 9 15 12 12Z";

export const Computing = {
  "Command line": commandLine,
  "Split terminal": cut(box(1,3,22,18,2.5)+"M3 9L5 7 10 12 5 17 3 15 6 12Z"+box(11.75,5,2.5,14,1.1)+slot(15.5,14,5,2.8)),
  "Command palette": cut(box(1,5,22,14,3) + "M4 9L6 7 11 12 6 17 4 15 7 12Z" + slot(12,11,8,2.6)),
  "Window stack": quiet(path("M1 13V2H16V4H4V13Z M5 17V6H20V8H8V17Z")) +
    rect(10,10,13,12,2),
  "Window tiling": cut(box(1,2,22,20,2.8)+box(4,5,7,14,.7)+box(13.35,5,6.65,5.7,.7)+box(13.35,13.25,6.65,5.75,.7)),
  "Minimise window": quiet(cut(box(1,3,22,18,2.7) + box(4,8,16,10,.5))) + rect(6,11.5,12,3.5,1.6),
  "Close window": quiet(path("M1 18V5Q1 3 4 3H20Q23 3 23 5V18Q23 21 20 21H4Q1 21 1 18Z M4 8V18H20V8Z")) +
    line("M9 10L15 16M9 16L15 10",2.65),
  "Remote desktop": quiet(path("M1 3H19V7H5V16H1Z") + rect(2,18,9,3,1.5)) +
    cut(box(7,9,16,12,2.6)+slot(10,13.6,10,3)),
  "Eject": path("M2 15L11 3Q12 2 13 3L22 15Z") + rect(2,17.6,20,4,1.5),
  Backspace: cut(backspace+cancel),
  "Return key": line("M21 4V14H3M9 8L3 14 9 20",3.2),
  "Tab key": line("M2 12H15M9 6L15 12 9 18M21 4V20",3.25),
  Shift: cut("M12 1L23 13H17V22H7V13H1Z M12 5.5L7.5 10.5H10V19H14V10.5H16.5Z"),
  "Caps lock": path("M12 1L23 12H17V16H7V12H1Z") + rect(7,18.6,10,3.5,1),
  Option: line("M2 5H7L15 19H22M15 5H22",3.45),
  Control: line("M3 16.5L12 7 21 16.5",3.85),
  Escape: line("M4 12V4H12M4 4L19 19",3.05) +
    quiet(path("M6 15A6.2 6.2 0 1 0 15 6V3A9.5 9.5 0 1 1 3 15Z")),
  "Space bar": line("M2.5 9V16H21.5V9",3.55),
  "On-screen keyboard": quiet(line("M8 3H16",2.85)) +
    cut(box(1,7,22,15,2.5) + slot(6,16,12,2.9) + stack([5,9.7,14.4,19],x=>box(x-1.3,10,2.6,3.5,.7))),
  Trackball: cut("M3 10Q3 2 12 2Q21 2 21 10V16Q21 22 15 22H9Q3 22 3 16Z" +
    ring(12,10,6.1)+slot(6,17,5,2.1)+slot(13,17,5,2.1)) + quiet(dot(12,10,4.4)),
  "Hard reset": line("M3 9A9 9 0 1 0 16 4M3 3V9H9",3.05) + rect(13,2,3.15,10,1.55),
  "Process memory": cut(box(1,5,22,13,2)+stack([4,10,16],x=>box(x,8,4,6,.7))) +
    quiet(stack([3,8,13,18],x=>rect(x,18,3,4,1))),
};
