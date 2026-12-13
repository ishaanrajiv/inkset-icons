import { bars, box, circle, cut, dot, flip, line, path, quiet, rays, rect, ring, slot, stack, turn } from "./ink.mjs";

const rotate = line("M3 13A9 9 0 0 1 18.8 6L21 9M21 3V9H15",3.05) +
  quiet(path("M6 13H19V21H6Z"));
const mirror = rect(10.7,1,2.6,22,1.2) + path("M2 6L9 10V15L2 19Z") + quiet(path("M22 6L15 10V15L22 19Z"));
const corners = quiet(rays(4,line("M2.5 7V2.5H7",3)));
const focusRing = cut(ring(12,12,6.6)+ring(12,12,3.45));
const exposure = "M6 2H18Q22 2 22 6V18Q22 22 18 22H6Q2 22 2 18V6Q2 2 6 2Z";

const blade = path("M5.1 3.7Q9 .4 15.25 1.5L10.5 8.6Z");

export const Photography = {
  Crop: line("M2 6H18V22M6 2V18H22",3.35),
  "Rotate right": rotate,
  "Rotate left": flip(rotate),
  "Flip horizontal": mirror,
  "Flip vertical": turn(mirror,90),
  Aperture: rays(6,blade),
  Exposure: cut(exposure + "M4 18L18 4 20 6 6 20Z M5 7H7V5H9V7H11V9H9V11H7V9H5Z" + slot(13,15.6,6,2.3)),
  Saturation: path("M12 1C7 8 2 11 4.5 17Q9 16 12 12Z") +
    quiet(path("M14 4Q25 16 16 21Q10 24 6 19Q14 16 14 12Z")),
  "White balance": rays(8,rect(10.85,1,2.3,3.5,1.15)) + path("M11 5.7A6.4 6.4 0 0 0 11 18.3Z") +
    quiet(path("M13 5.7A6.4 6.4 0 0 1 13 18.3Z")),
  Panorama: cut("M1 4Q12 8 23 4V20Q12 16 1 20Z M4 8Q12 10 20 8V14L16 11 12 15 8 12 4 16Z"),
  Portrait: corners + dot(12,9,4.25) + path("M5.5 19Q5.5 14 12 14Q18.5 14 18.5 19Z"),
  Viewfinder: corners + focusRing,
  "Switch camera": quiet(cut("M1 8Q1 5 4 5H7L9 2H15L17 5H20Q23 5 23 8V17Q23 21 19 21H5Q1 21 1 17Z M4 8V18H20V8Z")) +
    line("M6 14C8 8 13 8 17 12M17 9V13H13",2.7),
  Burst: quiet(rect(1,6,3,12,1.2)+rect(5.75,4,3,16,1.2)) +
    cut(box(10.5,2,12.5,20,2.5) + ring(16.75,12,3.7)),
  "Camera timer": cut("M1 8Q1 5 4 5H7L9 2H15L17 5H20Q23 5 23 8V17Q23 21 19 21H5Q1 21 1 17Z" +
    ring(12,13,6.5)) + line("M12 9V13L15 15",2.6),
  "Film negative": cut(box(1,3,22,18,2.1) + stack([4.7,9.6,14.4,19.3],x=>ring(x,6,1.3)+ring(x,18,1.3)) +
    box(4,9,10,6,.4) + box(16,9,4,6,.4)),
  Histogram: path("M1 19V15H4V9H7V5Q7 3 9 3H10V10H13V16H16V12H19V8Q19 7 20 7H22V19Q22 21 20 21H3Q1 21 1 19Z"),
  "Image adjustments": line("M3 5H14M20 5H21M21 12H11M3 12H4M3 19H12M19 19H21",2.65) +
    dot(16.5,5,3.5) + dot(7.5,12,3.5) + dot(15,19,3.5),
  "Depth of field": quiet(dot(14.7,9.5,8.2)) + dot(8.3,15.6,7),
  "Photo albums": quiet(path("M1 17V5Q1 2 4 2H17V4.5H5Q3.5 4.5 3.5 6V17Z")) +
    cut(box(5.5,6.5,17.5,15.5,2.5) + "M8 19L11 15 13 17 17 13 21 19Z" + ring(11,11,1.85)),
};

const track = quiet(rect(1.5,6,21,12,2.5));
const trimEnd = rect(3,1,3.25,22,1.4) + rect(3,1,7.5,3,1.5) + rect(3,20,7.5,3,1.5);
const marker = path("M8.5 2H15.5Q17.5 2 17.5 4V9L13.5 13V22H10.5V13L6.5 9V4Q6.5 2 8.5 2Z");
const step = quiet(path("M1 4Q1 2 3 2H21Q23 2 23 4V5.5H1Z M1 18.5H23V20Q23 22 21 22H3Q1 22 1 20Z")) +
  path("M5 6.8L14 12 5 17.2Z") + rect(15.75,6.8,3.1,10.4,1.25);
const reel = cut(ring(11,11,10) + ring(11,11,1.5) + ring(11,5.5,2.35) + ring(11,16.5,2.35) +
  ring(5.5,11,2.35)+ring(16.5,11,2.35));
const fade = path("M2 21Q16 20 22 3V21Z");
const sticks = quiet(line("M5 2L15 12M19 2L9 12",2.65));

export const Studio = {
  Trim: track + trimEnd + flip(trimEnd),
  "Split clip": quiet(rect(1,6,8,12,1.5)+rect(15,6,8,12,1.5)) + rect(10.5,1,3,22,1.5),
  Transition: path("M2 20V5Q2 2 5 2H20Z") + quiet(path("M22 4V19Q22 22 19 22H4Z")),
  Keyframe: quiet(line("M2 12H5M19 12H22",3)) + cut("M12 2L20 12 12 22 4 12Z M12 7L8.5 12 12 17 15.5 12Z"),
  "Edit marker": marker + quiet(line("M2 18H8M16 18H22",2.7)),
  "Frame forward": step,
  "Frame back": flip(step),
  "Speed ramp": quiet(line("M2 21H22",2.8)) + line("M3 16C14 16 10 5 20 5M17 2L21 5 18 9",3.2),
  "Screen recording": cut(box(1,3,22,18,2.8)+box(4,6,16,12,.8)) + circle(12,12,4.3),
  Transcript: quiet(bars(2,14,[20,15],5.2,2.7)) +
    stack([4,8,11,6,4],(h,i)=>rect(1.5+i*4.5,6.5-h/2,3,h,1.45)),
  Reel: reel + quiet(rect(11,19,12,3.2,1.4)),
  "Fade in": fade + quiet(line("M3 16V4H16",2.8)),
  "Fade out": flip(fade) + quiet(line("M21 16V4H8",2.8)),
  Stereo: cut(ring(7.75,12,6.9)+ring(7.75,12,3.85)) + quiet(cut(ring(16.25,12,6.9)+ring(16.25,12,3.85))),
  "Sound check": quiet(stack([5,10,17,9],(h,i)=>rect(1.5+i*4,11-h/2,2.75,h,1.2))) +
    line("M10 17L14 21 22 11",3.2),
  Metronome: cut("M9 2H15L22 22H2Z M10 6H13L16 15H8Z") + line("M12 15L21 4",2.7),
  Piano: cut(box(1,4,22,16,2.4) + box(6,4,4,9,.5) + box(14,4,4,9,.5) +
    box(7,13,2,7,0)+box(15,13,2,7,0)),
  Guitar: turn(cut("M8 12Q7 8 12 8Q17 8 16 12Q23 21 12 22Q1 21 8 12Z" + ring(12,15,2.55)) +
    quiet(rect(10.3,1,3.4,10,1)+rect(9,1,6,4,1)),42),
  Drums: sticks + cut("M2 12C2 6 22 6 22 12V18C22 24 2 24 2 18Z M5 12C5 9.5 19 9.5 19 12C19 14.5 5 14.5 5 12Z" +
    box(6,16,2.4,3.6,1)+box(15.6,16,2.4,3.6,1)),
  "Loop region": quiet(rect(2,3,3.5,18,1.6)+rect(18.5,3,3.5,18,1.6)) +
    line("M8 13Q8 17 12 17Q16 17 16 12Q16 7 12 7H8M10 4L7 7 10 10",2.75),
};
