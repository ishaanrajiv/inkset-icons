import { bars, box, circle, cut, dot, flip, line, path, quiet, rect, ring, slot, stack, turn } from "./ink.mjs";

const jump = line("M11 2.15L15 4.7 11 7.8M14 4.7H11C.1 4.7 -.5 21.6 11.8 21.6Q17.5 21.6 20 17.5", 2.6);
const ten = line("M7.7 12.4L9.4 11V17", 1.85) + cut(box(11.7, 10, 5.6, 8, 2.8) + box(13.5, 11.8, 2, 4.4, 1));
const reel = cut(box(1.5,2,21,20,3) + box(6.5,5,11,5.9,.7) + box(6.5,13.1,11,5.9,.7) +
  stack([4,20], x => stack([6,12,18], y => box(x-1.05,y-1.4,2.1,2.8,.3))));
const signal = line("M8 7.5Q4 12 8 16.5M16 7.5Q20 12 16 16.5", 2.45);
const waves = line("M4.7 4.2Q-.25 12 4.7 19.8M19.3 4.2Q24.25 12 19.3 19.8", 2.45);
const clap = path("M2 10H22V18Q22 21 19 21H5Q2 21 2 18Z");
const fader = line("M3 6H6M14 6H21M3 18H10M18 18H21", 3);

export const Playback = {
  "Back 10 seconds": flip(jump) + ten,
  "Forward 10 seconds": jump + ten,
  "Repeat one": quiet(line("M3 10Q3 4.2 8 4.2H20L17 2.1M20 4.2L17 6.9M21 14Q21 19.8 16 19.8H4L7 17.1M4 19.8L7 21.9", 2.6)) +
    line("M9 10L12 8V16", 2.9),
  "Sleep timer": path("M9.5 3C2 4 -.5 15 6 20C10 23 18 23 21.5 15Q22 13 20 14C12 18 7 11 10 5Q11 3 9.5 3Z") +
    quiet(line("M14 3H21L14 10H21", 2.6)),
  "Play history": quiet(line("M3 4V9H8M3 9A9.5 9.5 0 1 1 3 16", 2.65)) + path("M10 9Q10 7 12 8L17 11.5Q18 12 17 13L12 16Q10 17 10 15Z"),
  Equalizer: quiet(stack([5,12,19], x => line(`M${x} 3V21`, 2.4))) +
    rect(2, 6, 6, 5, 1.75) + rect(9, 14, 6, 5, 1.75) + rect(16, 4, 6, 5, 1.75),
  Lyrics: quiet(bars(2, 3, [11,8,6], 5, 2.7)) +
    path("M12 9L22 6V16Q22 19 19 19Q16 19 16 16Q16 14 19.5 14V10L14.5 11.5V19Q14.5 22 11 22Q8 22 8 19.5Q8 17 12 17Z"),
  "Audio tracks": stack([7,17], (y,i) => quiet(dot(3.4,y,2.1)) +
    stack(i ? [4,8,5,3] : [3,6,8,4], (h,j) => rect(7.5+4*j, y-h/2, 2.9, h, 1.4))),
  Vinyl: cut(ring(12, 12, 10.5) + ring(12, 12, 4.2) +
    "M4 11Q5 5 11 4L11 6Q7 7 6 11Z M20 13Q19 19 13 20V18Q17 17 18 13Z") + dot(12,12),
  Podcast: quiet(line("M5.5 17A8.65 8.65 0 1 1 18.5 17", 2.8)) +
    circle(12, 9, 3.25) + path("M8.5 16Q8 13.5 12 13.5Q16 13.5 15.5 16L14.3 21Q14 23 12 23Q10 23 9.7 21Z"),
  Radio: quiet(line("M4 8L18 2", 2.5)) +
    cut(box(1.5, 7, 21, 14, 3.4) + ring(8, 14, 3.6) + slot(14, 11, 6) + slot(14, 15.5, 4.5)),
  Album: quiet(cut(ring(14,12,9) + ring(14,12,2.8))) + rect(1.5,3,11,18,1.7),
  Film: reel,
  Cinema: clap + quiet(path("M1.8 8L1 5Q1 4 3 3.8L7 3.3 5.5 7.5Z M8 7.2L9.6 3 15 2.2 13.5 6.5Z M16 6.2L17.5 2 19.5 1.7Q21 1.5 21.5 5.5Z")),
  "Picture in picture": quiet(path("M2 7Q2 3 6 3H18Q22 3 22 7V9H14Q9 9 9 14V19H6Q2 19 2 15Z")) +
    rect(11, 11, 12, 10, 2.5),
  "Aspect ratio": cut(box(1, 4, 22, 16, 3.5) + "M4 7H11V9.5H6.5V13H4Z M20 17H13V14.5H17.5V11H20Z"),
  "Live broadcast": quiet(waves + signal) + circle(12, 12, 3.25),
  "Now playing": quiet(rect(1, 9, 2.7, 6, 1.3) + rect(20.3, 9, 2.7, 6, 1.3)) +
    cut(ring(12, 12, 7.4) + "M10 8L16 12 10 16Z"),
  "Audio description": path("M1 18L5.2 5H8L12.2 18H9L6.6 9 4 18Z") + rect(3.5,13,6,2.4,1) + cut("M13.5 5H17C25 5 25 18 17 18H13.5Z M16.4 8V15H17C21 15 21 8 17 8Z"),
  "Playback range": quiet(line("M6 4H3V20H6M18 4H21V20H18", 2.8)) +
    path("M8 8Q8 6 10 7L16 11Q17.5 12 16 13L10 17Q8 18 8 16Z"),
  "Skip intro": line("M3 6L9 12 3 18M10 6L16 12 10 18", 3.1) + quiet(rect(19, 4, 3.4, 16, 1.7)),
  Timeline: quiet(rect(1.5,5,12,5.5,1.65) + rect(15.5,5,7,5.5,1.65) +
    rect(1.5,13,6,5.5,1.65) + rect(9.5,13,13,5.5,1.65)) +
    path("M3 1.5H12L9 6V21Q7.5 23.5 6 21V6Z"),
  Mixer: quiet(fader) + circle(9.5, 6, 3.5) + circle(14.5, 18, 3.5),
  "Add to queue": quiet(bars(2, 3, [19,10,7], 6, 3)) + line("M13 17H22M17.5 12.5V21.5", 2.75),
};
