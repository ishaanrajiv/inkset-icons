import { box, circle, cut, dot, flip, line, path, quiet, rect, ring, slot, stack, turn } from "./ink.mjs";

const bud = path("M5.5 3C-.5 3 .5 12 5 12V19.5Q5 22 7 22Q9 22 9 19.5V6Q9 3 5.5 3Z");
const hinge = quiet(rect(1,18,22,3.7,1.8));

export const Devices = {
  Laptop: cut(box(3,3,18,13.5,2.4) + box(5.7,5.7,12.6,8.1,.5)) + hinge,
  Tablet: cut(box(2,2,20,20,3.4) + box(4.6,4.6,14.8,11.6,1.2) + slot(9,18,6,2.2)),
  Desktop: cut(box(1.3,4,12.7,12,2.5) + slot(4.2,11.5,7,2.1)) + quiet(rect(5.7,16,3.8,3,1) + rect(3,18.5,9,2.4,1.2)) +
    cut(box(16,2,6.5,19,1.6) + ring(19.25,6.5,1.4)),
  Television: cut(box(1,4,22,15,3) + box(4,7,16,9,1)) + line("M7 18L5 21M17 18L19 21", 2.7),
  Watch: quiet(path("M6 5L7 1H17L18 5Z M6 19H18L17 23H7Z")) +
    cut(box(4,5,16,14,4.6) + "M10.7 7.5H13.3V11L16.3 13 15 15.2 10.7 12.6Z") + rect(19,9,2.5,5,1),
  Mouse: cut("M3.5 10C3.5 -2 20.5 -2 20.5 10V14C20.5 26 3.5 26 3.5 14Z" +
    box(10.5,4,3,6,1.5) + slot(6.5,12,11,2.25)),
  Trackpad: cut(box(1.5,3,21,18,3.3) + box(4.2,5.7,15.6,8.1,1) + slot(4.2,16,6.4,2.3) + slot(13.4,16,6.4,2.3)),
  Stylus: turn(path("M9.2 5H14.8V17L12.9 22Q12 23.5 11.1 22L9.2 17Z") + quiet(rect(9.2,1,5.6,3,1.2)), 30),
  Remote: turn(cut(box(6,1,12,22,4) + ring(12,7.8,3.15) + ring(9.8,14.5,1.1) +
    ring(14.2,14.5,1.1) + slot(9,18,6,2)), 18),
  Gamepad: cut("M4 6Q6 3 10 5H14Q18 3 20 6Q23 11 23 18Q22 22 18 19L15 16H9L6 19Q2 22 1 18Q1 11 4 6Z" +
    "M6 8H8V10H10V12H8V14H6V12H4V10H6Z" + ring(15.1,12,1.3) + ring(18.4,9.4,1.3)),
  Earbuds: bud + flip(bud) + quiet(rect(9,5,1.7,5,1) + rect(13.3,5,1.7,5,1)),
  Speaker: cut(box(4,1.4,16,21.2,3.4) + ring(12,6,1.7) + ring(12,15,4.65)) + dot(12,15,2.4),
  Soundbar: quiet(cut(box(3,2,18,12.5,2.2)+box(5.7,4.6,12.6,7.4,.6))) + rect(1,16.5,22,5.5,2.35),
  Webcam: cut(ring(12,10,8.6) + ring(12,10,4.3)) + dot(12,10,2.05) + quiet(rect(4,19.5,16,3,1.5)),
  Projector: cut(box(1.2,6,21.6,12,3) + ring(16,12,4.1) + slot(4,11,5)) + dot(16,12,2) +
    quiet(rect(4,18,4,2.5,1) + rect(16,18,4,2.5,1)),
  "VR headset": cut("M1 9Q1 5 5 5H19Q23 5 23 9V16Q23 20 18 19Q15 19 12 15Q9 19 6 19Q1 20 1 16Z" +
    ring(7,11.7,2.6) + ring(17,11.7,2.6)),
  Scanner: quiet(line("M4 9L19 3",3.5)) + cut(box(1.5,11,21,10,2.75) + slot(5,15,14,2.4)),
  "Memory card": cut("M4 8L10 2H18Q20.5 2 20.5 4.5V20Q20.5 22 18 22H6Q4 22 4 20Z" +
    stack([8,12,16], x => box(x,8,2,5,.6))),
  "USB drive": cut(box(6,1,12,9,1.2) + box(8.2,3,2.4,3,.35) + box(13.4,3,2.4,3,.35)) +
    quiet(rect(4.8,10,14.4,13,3)),
  "External drive": cut(box(1.5,8,21,13,2.9) + ring(17.7,16.5,1.75) + slot(4.5,15.3,7,2.4)) +
    quiet(line("M7 8V6Q7 3 10 3H15",3)),
  "Power cable": line("M5 12V17C5 23 19 23 19 17V12",3.15) + rect(1.5,6,7,7.5,2) + rect(15.5,6,7,7.5,2) +
    quiet(rect(3,1.5,4,5,1) + rect(17,1.5,4,5,1)),
  Plug: quiet(line("M8 3V9M16 3V9",3.25)) + path("M4 8H20V10Q20 17 14 18V22H10V18Q4 17 4 10Z"),
  "SIM card": cut("M4 4Q4 2 6 2H14L20 8V20Q20 22 18 22H6Q4 22 4 20Z" +
    stack([7,13],x => stack([10,15],y => box(x,y,4,3.25,.85)))),
  "Charging dock": cut(box(5.5,1,13,14,2.6) + "M14 2.4L7.6 9H11L10 14 16.4 7H13Z") +
    quiet(path("M1.5 12H4V17H20V12H22.5V19Q22.5 22 19 22H5Q1.5 22 1.5 19Z")),
  "Screen mirror": cut(box(1.5,2,21,14,3) + box(4.5,5,15,8,.8)) + path("M4.5 22L12 13.5 19.5 22Z"),
};

const routerBody = cut(box(1.3,11.5,21.4,9.2,2.75) + ring(6,16,1.4) + ring(10,16,1.4) + slot(14,15,5,2));
const fork = quiet(line("M4.5 17V11H19.5V17M12 4V17",2.6));

export const Network = {
  Router: routerBody + quiet(line("M5 13V3M19 13V3",3.1)),
  Ethernet: cut("M4 2H20V15H16V19H14V23H10V19H8V15H4Z" +
    stack([7,11,15], x => box(x,4,2.2,5.5,.5))),
  "Network switch": cut(box(1,4,22,9,2) + stack([4,9,14,19], x => box(x-1.25,6.5,2.5,4,.6))) +
    quiet(line("M4 13V16Q4 19 1.75 19M12 13V21M19 13V16Q19 19 22 19",2.6)),
  LAN: fork + rect(7.5,1,9,6.5,1.8) + stack([1,8.5,16],x => rect(x,15.5,7,6.5,1.6)),
  Mesh: quiet(line("M4 6L20 18M4 18L20 6M4 6H20V18H4Z",2.45)) +
    stack([4,20],x => circle(x,6,3.35)+circle(x,18,3.35)),
  Hotspot: cut(box(1.5,1.5,12.5,21,2.7) + box(4.25,4.3,7,12.2,.85) + slot(6,18,3.5,2)) +
    line("M16.5 9Q19 12 16.5 15M20 5.5Q25 12 20 18.5",2.55),
  Cellular: stack([5,10,15,20], (h,i) => rect(1.5 + 5.65*i,22-h,4,h,1.25)),
  "Cell tower": quiet(line("M6.5 3Q3 6.5 6.5 10M17.5 3Q21 6.5 17.5 10",2.85)) +
    circle(12,6.5,3.35) + line("M5 21L12 9 19 21M8 17H16",3.15),
  "Wi-Fi password": path("M1 7Q10 0 20 7L10.5 18Z") +
    quiet(line("M15 17V15A3 3 0 0 1 21 15V17",2.35)) + rect(13.5,16,9,6,1.5),
  VPN: cut("M12 1L21 5V11Q21 19 12 23Q3 19 3 11V5Z" +
    "M10.6 12.8A3.45 3.45 0 1 1 13.4 12.8L14 17H10Z"),
  Proxy: quiet(rect(10.3,1.7,3.4,20.6,1.4)) +
    path("M1 5H4V2L9 7 4 12V9H1Z M23 15H20V12L15 17 20 22V19H23Z"),
  "Access point": path("M1 4H23Q22 10 18 10H6Q2 10 1 4Z") +
    quiet(line("M8 14Q12 17 16 14M5 17Q12 24 19 17",2.7)),
  "Data transfer": line("M3 7H21M17 3L21 7 17 11M21 17H3M7 13L3 17 7 21",3),
  "Network speed": quiet(path("M1.5 16L4.5 13V22H1.5Z M7 11L10 8V22H7Z M12.5 6L15.5 3V15H12.5Z")) +
    path("M12 17H17V13L23 18 17 23V20H12Z"),
  Latency: quiet(path("M4 7H10V10H4Z M1 12H7V15H1Z M4 17H10V20H4Z")) +
    cut(ring(15,13.5,8.2) + "M13.5 8H16.5V13L19 15 17 17 13.5 14.5Z") + rect(11,1,8,3,1.4),
  "IP address": cut(box(1,4,22,16,3.4) + box(6,7.5,3,9,.6) +
    "M12 7.5H16C21 7.5 21 14.5 16 14.5H15V16.5H12Z") + rect(15,9.6,2.35,2.55,1),
  "Port forwarding": quiet(rect(9,1,6,6.5,1.45) + rect(9,12.5,6,10.5,1.45)) +
    line("M2 18V14Q2 10 6 10H22M18 6L22 10 18 14",3),
  Pair: quiet(path("M8 3H4Q1 3 1 6V18Q1 21 4 21H8V17H5V7H8Z M16 3H20Q23 3 23 6V18Q23 21 20 21H16V17H19V7H16Z")) +
    line("M8 12H16M10 9L7 12 10 15M14 9L17 12 14 15",2.5),
  Disconnect: line("M4 12H1.5M22.5 12H20M15.5 3L8.5 21",2.75) +
    path("M3 8H6Q9 8 9 11V13Q9 16 6 16H3Z M21 8H18Q15 8 15 11V13Q15 16 18 16H21Z"),
  Satellite: turn(rect(8.8,6,6.4,12,2.3) + quiet(rect(1.75,7,5,10,1) + rect(17.25,7,5,10,1)) + dot(12,20.6,1.9), 40),
};
