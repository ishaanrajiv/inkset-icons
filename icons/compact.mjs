// Optical adjustments for 12–16 px. The full-size masters stay intact.
// Fewer holes and wider intervals take precedence over illustrative details.
import { box, flip, cut, dot, line, path, quiet, rect, ring, slot, stack, turn } from "./ink.mjs";
import { speaker } from "../studies/family.mjs";

const chip = cut(box(4.5,4.5,15,15,3) + box(9,9,6,6,1));
const lock = quiet(cut(box(3,10,18,12,3.5) + ring(12,16,2.35)));
const calendar = path("M2 8V6Q2 4 4 4H5V3Q5 1 7 1Q9 1 9 3V4H15V3Q15 1 17 1Q19 1 19 3V4H20Q22 4 22 6V8Z");
const arc = line("M11 2L15 4.9 11 7.7M13 4.8H11A8.5 8.5 0 1 0 19.4 17.5", 2.7);
const ten = line("M7.8 12L9.3 11V17", 2) + cut(box(11.8, 10, 5.9, 8, 2.7) + box(13.6, 11.7, 2.3, 4.6, 1.1));
export const compact = {
  "Back 10 seconds": flip(arc) + ten,
  "Forward 10 seconds": arc + ten,
  Keyboard: cut(box(1,4,22,16,3.5) + stack([6,12,18], x => ring(x,9,1.8)) + slot(6,13.3,12,3.2)),
  Waveform: stack([6,13,21,10,15], (h,i) => rect(1.1+i*4.7, 12-h/2, 3.1, h, 1.55)),
  Processor: chip + quiet(stack([0,90,180,270], a => turn(rect(7,1,3,4,1) + rect(14,1,3,4,1),a))),
  Calendar: quiet(calendar) + cut("M2 10H22V18Q22 22 18 22H6Q2 22 2 18Z" + stack([7,12,17], x => ring(x,16,1.55))),
  Battery: cut(box(1,4.5,19,15,3.5) + box(4.2,7.7,12.6,8.6,1)) +
    quiet(rect(5.9,9.4,5.8,5.2,1.25) + rect(21,9,2.65,6,1.25)),
  "Text size": line("M12 19L17 5L22 19M14 15H20",3.1) + line("M2 19L5.5 9L9 19M4 16H7",2.65),
  "Numbered list": line("M2.5 4L4.5 3V9M2 15C3 12 8 14 5 17L2 20H6",2.6) + line("M11 6H21M11 17H21",3.5),
  Translate: line("M2 5H15M8.5 2V5M12 5Q11 13 3 16M5 9L9 13",3) + line("M11.5 21L17 9 22 21M14 17.5H19",3),
  Photo: quiet(cut("M2 14V7Q2 3 6 3H18Q22 3 22 7V13L16 7 10 13 6 10Z" + ring(9,7.25,2))) +
    path("M2 17L6 13 10 16 16 10 22 16V17Q22 21 18 21H6Q2 21 2 18Z"),
  Mute: quiet(speaker) + line("M15.5 9L21.5 15M21.5 9L15.5 15", 3),
  Volume: quiet(speaker) + line("M15.5 8.7Q18 12 15.5 15.3M19.4 5Q25 12 19.4 19", 2.85),
  Lock: lock + line("M6.8 10V8A5.2 5.2 0 0 1 17.2 8V10",3.4),
  Unlock: lock + line("M12 10V7.5A4.6 4.6 0 0 1 21.2 7.5",3.4),
  "Wi-Fi": iconsWifi(),
  Sort: line("M7 20V4M2.5 8.5L7 4 11.5 8.5M17 4V20M12.5 15.5L17 20 21.5 15.5",3),
  Stop: rect(4,4,16,16,3.5),
  Tabs: cut(box(1.5,3,21,18,3.25) + box(4.5,10.5,15,7.5,1) + slot(4.5,5.5,6,2.5) + slot(13,5.5,6,2.5)),
};
function iconsWifi() {
  return line("M2.5 8Q12 -.5 21.5 8M6 12Q12 6.5 18 12", 3.4) + dot(12,17.2,2.65);
}
