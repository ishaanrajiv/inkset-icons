import { at, bars, box, cut, dot, flip, lens, line, path, plus, quiet, rect, ring, stack, turn } from "./ink.mjs";

const entrance = quiet(path("M10 2H18Q22 2 22 6V18Q22 22 18 22H10V17L14 13Q15 12 14 11L10 7Z"));
const direction = line("M2 12H11M7 8L11 12 7 16", 3);
const top = quiet(rect(2, 2, 20, 3, 1.5)) + line("M5 14L12 8 19 14M12 9V21", 3.1);
const zoom = line(ring(10,10,7.7) + "M16 16L21 21", 3.15);
const zoomMark = rect(5.9, 8.75, 8.2, 2.5, 1.25);

export const Workspace = {
  "List view": stack([3,10,17], y => quiet(rect(2, y, 5, 5, 1.45)) + rect(9, y+.8, 13, 3.4, 1.7)),
  "Shelf view": stack([2, 12.5], y => rect(3,y,4.5,6.5,1.1) + rect(9.5,y+1,4.5,5.5,1.1) +
    path(`M15 ${y+1}l3 -1 2.5 5.5-3.5 1Z`)) +
    quiet(rect(1, 8, 22, 2.8, 1.4) + rect(1, 18.5, 22, 2.8, 1.4)),
  Dashboard: rect(2, 2, 9, 12, 2.4) + rect(13, 10, 9, 12, 2.4) +
    quiet(rect(13, 2, 9, 6, 2) + rect(2, 16, 9, 6, 2)),
  Window: cut(box(1.5, 3, 21, 18, 3.75) + box(4.3, 9, 15.4, 9.2, 1) + ring(6, 6, 1.15)),
  "Split view": cut(box(1.5, 3, 21, 18, 3.4) + box(4.5, 6, 6, 12, .8) + box(13.5, 6, 6, 12, .8)),
  "New tab": quiet(path("M1.5 16V8H4L6 4H12L14 8H15V11H4.5V17H10V20H4Q1.5 20 1.5 17Z")) + plus(17.4,16,4.5,3),
  "Jump to top": top,
  "Jump to end": turn(top, 180),
  "Choose item": line("M7 8L12 3 17 8M7 16L12 21 17 16", 3.35),
  History: quiet(line("M2 4V10H8M2 10A9.5 9.5 0 1 1 4 18", 2.8)) + line("M12 7V12L16 14.5", 2.85),
  "Sign in": entrance + direction,
  "Sign out": flip(entrance) + at(11, 0, direction),
  "Zoom in": zoom + zoomMark + rect(8.75, 5.9, 2.5, 8.2, 1.25),
  "Zoom out": zoom + zoomMark,
  "Find text": quiet(bars(2, 3, [20,7,5], 6.5, 3)) + lens(14.8,14.1,4.6,2.8),
  "Drag handle": stack([5,12,19], y => dot(8.4, y, 2.3) + dot(15.6, y, 2.3)),
  "Select items": quiet(stack([0,90,180,270], a => turn(path("M1.5 6Q1.5 2 5.5 2H8V5H5V8H1.5Z"), a))) +
    line("M7 12L10.3 15.4 17.2 8.5", 3.2),
  Pointer: path("M3 4Q2.4 1 5.1 2.3L21 10Q23 11 20.5 12.3L14.5 14.6 12 21Q11 23.5 9.8 21Z"),
};

const face = ring(12,12,10.4);
const bang = box(10.6,5,2.8,9,1.4) + ring(12,17.7,1.6);
const dial = stack([90,135,180,225,270], a => turn(rect(10.25,1.1,3.5,6.4,1.75),a));
const check = "M5 12L7 10 10.5 13.5 17 7 19 9 10.5 17.5Z";

export const Status = {
  Information: cut(face + ring(12,6.7,1.65) + "M9 10H13.5V16H15.5V18.5H9V16H10.5V12.5H9Z"),
  Help: cut(face + "M7.5 9C7.5 3 17 3 17 9Q17 11 14 12.8L13.4 14.2H10.5Q10.5 12 12.8 10.5C16.5 7.1 10.5 6 10.5 9Z" + ring(12,17.5,1.6)),
  Alert: cut(face + bang),
  Warning: cut("M10 3Q12 0 14 3L23 19Q24 21.5 21 21.5H3Q0 21.5 1 19Z" + box(10.6,8,2.8,6.8,1.4) + ring(12,18,1.5)),
  Error: cut("M8 1.5H16L22.5 8V16L16 22.5H8L1.5 16V8Z M7 9L9 7 12 10 15 7 17 9 14 12 17 15 15 17 12 14 9 17 7 15 10 12Z"),
  Success: cut(face + check),
  Blocked: cut(face + "M5.7 8L16 18.3A7.5 7.5 0 0 1 5.7 8Z M8 5.7L18.3 16A7.5 7.5 0 0 0 8 5.7Z"),
  Pending: cut(face + stack([7,12,17], x => ring(x,12,1.55))),
  Loading: quiet(dial) + stack([-45,0,45], a => turn(rect(10.25,1.1,3.5,6.4,1.75),a)),
  Offline: quiet(path("M1 8L4 6 15 17 12 21Z M10 4Q17 2 23 8L19 13Z")) + line("M3 3L21 21", 3),
  Accessibility: dot(12,4,2.7) + line("M3 8.5L12 10 21 8.5M12 10V14L7.5 21M12 14L16.5 21", 3.3),
  Verified: cut("M12 1L22 5V11Q22 18 12 23Q2 18 2 11V5Z" + check),
};
