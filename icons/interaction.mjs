import { at, bars, box, circle, cut, dot, line, path, quiet, rect, ring, slot, stack, turn } from "./ink.mjs";

// The index fingertip stays directly under the target. Gesture trails sit
// outside the hand, leaving comfortable gaps when both use the same ink.
const finger = path("M5 19Q2 15 5 14L9 16V6C9 3 13 3 13 6V11L18 12Q21 13 20 17L18 22H8Z");
const tap = at(.5,3.3,finger,.89);

const trail = line("M3 5H21M7 2L3 5 7 8M17 2L21 5 17 8",2.65);
const fingers = path("M6 21L2 15Q1 12 4 13L7 15V6C7 3 10.8 3 10.8 6V12H12V5C12 2 15.8 2 15.8 5V12L20 14Q22 15 21 18L19 22H7Z");
const pinch = path("M4 16L8 15V8Q10 5 12 8V14L16 10Q18 8 19 11L21 17Q19 23 12 23L4 20Q1 18 4 12Z");
const touchPoints = quiet(dot(4,5,3.5)+dot(20,19,3.5));

const arc = line("M4 11C3 3 14 -1 20 6M20 2V7H15",2.8);
const cursor = path("M4 2L21 14 13 15 8 22Z");
const mouse = cut(box(2,1,13,22,6.5)+box(7.3,4,2.6,7,1.3));

export const Gestures = {
  Tap: quiet(line("M5 10A6.5 6.5 0 0 1 18 10",2.8)) + at(1.5,3.3,finger,.89),
  "Double tap": line("M2 9A9.8 9.8 0 0 1 21 9M6.3 11A5.3 5.3 0 0 1 16.7 11",2.5) +
    at(2.7,6.55,finger,.74),
  "Press and hold": tap + quiet(cut(ring(18,6,5.1)+"M16.8 2.8H19V5.5L21 6.5 20 8.5 16.8 7Z")),
  Swipe: trail + at(3.6,7,finger,.7),
  Scroll: quiet(line("M4 3V21M1.5 6L4 3 6.5 6M1.5 18L4 21 6.5 18",2.5)) +
    at(5.7,1.5,finger,.86),
  "Two finger scroll": at(-.5,1.7,fingers,.91) + quiet(line("M20 12V3M17 6L20 3 22.5 6",2.55)),
  Pinch: touchPoints + path("M2 12L4.5 9.5 8 13V10H11V18H3V15H6Z M22 12L19.5 14.5 16 11V14H13V6H21V9H18Z"),
  "Spread fingers": quiet(dot(9.2,15.1,3.1) + dot(14.8,8.9,3.1)) +
    line("M2.5 8V2.5H8M3 3L8.5 8.5M21.5 16V21.5H16M21 21L15.5 15.5",3),
  "Twist": quiet(arc) + at(4,6,pinch,.72),
  Drag: at(-1,1,finger,.93) + line("M13.5 5H21M18 2L21 5 18 8",2.65),
  Drop: quiet(path("M1 13H4V19H20V13H23V20Q23 22 21 22H3Q1 22 1 20Z")) +
    turn(rect(6.5,3.5,11,11,1.9),22),
  Pan: line("M2 12H22M12 2V22M5 9L2 12 5 15M19 9L22 12 19 15M9 5L12 2 15 5M9 19L12 22 15 19",2.7),
  "Edge swipe": quiet(rect(1.5,2,5.5,20,1.7)) + line("M9 12H22M18 8L22 12 18 16",3),
  Shake: quiet(line("M3 5Q0 12 3 19M21 5Q24 12 21 19",2.6)) + turn(rect(7,3,10,18,2.35),12),
  Hover: quiet(dot(8,7,6.75)) + at(6,6,cursor,.8),
  "Right click": quiet(path("M4 12H20V15A8 8 0 0 1 4 15Z M4 10Q4 2 11 2V10Z")) +
    path("M13 1Q20.5 1 20.5 9H13Z"),
  "Scroll wheel": mouse + line("M17.5 9L20 6 22.5 9M17.5 15L20 18 22.5 15",2.45),
  "Drag to resize": at(-.4,4,cursor,.83) + line("M13 2H22V11M14 10L22 2",2.65),
  "Touch target": quiet(stack([0,90,180,270],d=>turn(line("M2.5 8V2.5H8",2.8),d))) +
    at(4.2,2,finger,.68),
  Dismiss: quiet(path("M1 8V4Q1 2 3 2H21Q23 2 23 4V8Z")) + line("M12 11V21M7 16L12 21 17 16",3.2),
};

const ear = path("M4 10C4 -1 21 -2 21 9C21 15 15 14 15 18C15 25 5 24 5 17H8.4C8.4 20.5 12 20.5 12 17C12 13 17.5 13 17.5 9C17.5 2 7.5 3 7.5 10Z");

const waves = line("M16 8Q20 12 16 16M20 5Q25 12 20 19",2.5);
const profile = path("M2 12C2 0 15 -1 15 7L18 12 15 13V16Q15 18 11 18V22H4V17Z");
const circleSeat = line("M5 11A6.1 6.1 0 1 0 14 18",2.8);

export const Access = {
  Wheelchair: dot(9,3.9,3) + line("M9 8L11 15H18L21 21M10 10H16",3.1) + circleSeat,
  Hearing: ear + line("M10 10Q10 6 13 8Q15 10 12 12L11 14",2.55),
  "Low vision": cut("M1 11Q12 -3 23 11Q12 24 1 11Z" + ring(12,11,5.2)) +
    path("M12 7A4 4 0 0 1 12 15Z") + quiet(line("M7 21H17",2.6)),
  Braille: stack([4.6,12,19.4],y=>dot(7.8,y,3.1)) + dot(16.2,4.6,3.1) + dot(16.2,19.4,3.1) +
    quiet(dot(16.2,12,3.1)),
  "Voice control": at(-.5,0,profile,.96) + quiet(at(6,2,waves,.75)),
  "Colour filters": circle(12,6.8,5.6) + quiet(dot(6.2,16.7,5.2)) +
    cut(ring(17.8,16.7,5.2)+ring(17.8,16.7,2.5)),
  "Reduce motion": path("M10 3L22 12 19 14Z M3 7H6L10 11H2Q1 8 3 7Z M1 14H11L14 17 10 21V17H1Z") +
    line("M2.5 2L21.5 22",3.15),
  "Reduce transparency": quiet(path("M2 7L17 22H4Q2 22 2 20Z")) +
    path("M7 2H20Q22 2 22 4V17Z") + line("M2.5 2.5L21.5 21.5",3),
  "Mono audio": path("M1 9H6L13 3V21L6 15H1Z") + line("M17 7Q23 12 17 17",3.25),
  "Assistive touch": cut(box(1.5,1.5,21,21,5)+ring(12,12,7)) + quiet(dot(12,12,4.9)),
  "Switch control": quiet(rect(2,13,20,8,2.4)) + cut(box(4,4,16,12,6)+slot(7,8,10,3.5)),
  "Display zoom": cut(box(1.2,2.5,19,15,2.45)+box(4,5,13.3,9.8,.8)) +
    cut(ring(15,14,5.3)+ring(15,14,2.6)) + line("M18 17L22 21",2.9),
  "Keyboard shortcuts": quiet(rect(1,6,7.5,12,2.5)+rect(15.5,6,7.5,12,2.5)) +
    line("M7 12H17M12 7V17",2.7),
  "Dwell control": quiet(line("M3 7A10 10 0 1 1 16 21.5M12 5V10L16 13",2.7)) +
    path("M1.5 8L13 15 8 16 5 22Z"),
  Haptics: cut(box(6,2,12,20,2.6) + box(9,5,6,12,.8)) +
    quiet(line("M2.5 8V16M21.5 8V16",2.65)),
  "Audio output": quiet(path("M2 8L12 2V22L2 16Z")) + line("M15 12H22M19 9L22 12 19 15",3),
  "Closed captions": cut(box(1,4,22,16,2.9) +
    stack([4,13],x=>`M${x+7} 8Q${x} 5 ${x} 12Q${x} 19 ${x+7} 16V13.5Q${x+2.7} 15 ${x+2.7} 12Q${x+2.7} 9 ${x+7} 10.5Z`)),
  "Focus ring": stack([0,90,180,270],n=>turn(line("M2.5 8V5Q2.5 2.5 5 2.5H8",3.1),n)) +
    quiet(rect(7.5,7.5,9,9,2.6)),
  "Live text": quiet(stack([0,90,180,270],n=>turn(line("M2 7V2H7",2.55),n))) + bars(5,6,[14,14,10],4.65,2.65),
  "Audio balance": quiet(rect(1,10.4,22,3.2,1.6)) + dot(5,12,3.7) + rect(10,3,4,18,1.8) + dot(19,12,3.7),
};
