import { at, box, cut, dot, flip, line, path, plus, quiet, rect, ring, slot, stack, turn } from "./ink.mjs";

const sides = path("M1.2 6L8 2V18L1.2 22Z M16 6L22.8 2V18L16 22Z");
const marker = cut("M5 8A7 7 0 1 1 19 8Q19 14 12 22Q5 14 5 8Z" + ring(12,8,2.8));
const turnRight = line("M5 21V12Q5 8 9 8H21M16 3L21 8 16 13",3.3);
const stop = (x,y) => cut(ring(x,y,4.8)+ring(x,y,1.9));

export const Maps = {
  Map: sides + quiet(path("M9 2L15 6V22L9 18Z")),
  "Current location": cut(ring(12,12,8.8)+ring(12,12,5.7)) + dot(12,12,3) +
    stack([0,90,180,270],a=>turn(rect(10.6,1,2.8,4,1.3),a)),
  Navigate: path("M10.3 2.7Q12 -.7 13.7 2.7L22 20.5Q22.6 23.2 20 22L12 18 4 22Q1.4 23.2 2 20.5Z"),
  Route: quiet(line("M6 5H16Q22 5 22 9Q22 13 16 13H7Q3 13 3 16Q3 19 8 19H16",2.85)) +
    dot(5,5,4.1) + dot(18.5,19,4),
  Waypoint: stop(6,6) + stop(18,18) +
    quiet(line("M11 6H18V13M6 11V18H13",2.6)),
  Destination: rect(2,2,3,21,1.5) + cut(box(6.5,2,16,14,1.5) +
    box(9,4.3,5.5,4.7,.25)+box(14.5,9,5.5,4.7,.25)),
  "Turn right": turnRight,
  "Turn left": flip(turnRight),
  "U-turn": line("M19 21V9C19 0 6 0 6 9V18M2 14L6 18 11 13",3.25),
  Roundabout: line("M18 15A7 7 0 1 1 14 5M12 19V22",3.25) + path("M12 1L21 6 12 10Z"),
  "Offline map": quiet(path("M1 5L7 2V18L1 21Z M9 2L15 6 22 2V9H9Z")) + line("M15 12V21M10.5 16.5L15 21 19.5 16.5",3.1),
  "Street view": dot(12,4.5,3.6) + path("M5 12Q5 9 9 9H15Q19 9 19 12V16H15V20H9V16H5Z") +
    quiet(line("M5 17Q-3 22 12 22Q27 22 19 17",2.35)),
  "Location off": quiet(at(.3,.6,marker,.94)) + line("M2.5 3L21.5 21",3.3),
  Directions: cut("M10 2Q12 0 14 2L22 10Q24 12 22 14L14 22Q12 24 10 22L2 14Q0 12 2 10Z " +
    "M7 16V11Q7 9 9 9H13V6L18 10.5 13 15V12H10V16Z"),
  "Road closure": cut(box(1.5,4,21,12,1.8)+"M3 13L8 7H11L6 13Z M12 13L17 7H20L15 13Z") +
    quiet(rect(4,16,3,6,1)+rect(17,16,3,6,1)),
  Distance: quiet(at(.2,.6,marker,.56)+at(10.4,.6,marker,.56)) +
    line("M3 18H21M3 15V21M21 15V21",2.85),
  "Traffic lights": cut(box(5,1,14,22,3.4)+stack([6,12,18],v=>ring(12,v,2))) +
    quiet(path("M2 6H5V10Z M2 13H5V17Z M22 6H19V10Z M22 13H19V17Z")),
  "Add place": at(-1.2,.3,marker,.81) + quiet(line("M4 18Q-1 22 12 22T20 17",2.5)) +
    plus(18.5,13.5,3.35,2.55),
  "North": quiet(cut(ring(12,12,11)+ring(12,12,8.2))) + path("M12 5L18 17 12 14 6 17Z"),
};

const wheels = dot(6,18.5,3) + dot(18,18.5,3);
const train = cut(box(3,1,18,18,4.2)+box(5.5,5,13,6,1.1) + ring(7,15,1.6) + ring(17,15,1.6));
const rail = quiet(line("M8 17L4 22M16 17L20 22",2.8));
const water = quiet(line("M2 20Q4.5 18 7 20T12 20T17 20T22 20",2.65));
const axle = cut(ring(5.5,16.5,4.7)+ring(5.5,16.5,2.25)+ring(18.5,16.5,4.7)+ring(18.5,16.5,2.25));
const car = "M1.5 13L5.5 5Q6 3 8 3H16Q18 3 18.5 5L22.5 13V19Q22.5 21 20.5 21H18V19H6V21H3.5Q1.5 21 1.5 19Z";
const windows = "M6 10L8 6H16L18 10Z" + slot(4,13,4.5,2.7)+slot(15.5,13,4.5,2.7);

export const Transport = {
  Car: cut(car+windows),
  Taxi: quiet(rect(9,1,6,4,1.2)) + cut("M1 12L5 5H19L23 12V19H1Z M5 11H19L17 7.5H7Z M5 14H8V17H5Z M10.5 14H13.5V17H10.5Z M16 14H19V17H16Z") + wheels,
  Bus: cut(box(1,4,22,13,2.45) + box(3.5,6.5,5,5,.6) + box(10,6.5,4.4,5,.6) + box(16,6.5,4.5,8,.6)) +
    dot(6,18,3.15) + dot(18,18,3.15),
  Train: train + rail,
  Tram: cut(box(3,8,18,14,2.35)+box(5.5,11,5.1,5,.6)+box(13.4,11,5.1,5,.6)+slot(8,18,8,2)) +
    line("M12 8L6 2H18L12 8",2.45),
  Subway: cut("M1 21V11A11 10 0 0 1 23 11V21H19V11A7 6 0 0 0 5 11V21Z") +
    at(5.1,8,train,.575) + quiet(rect(5.8,20.5,12.4,2.6,1.3)),
  Bicycle: axle + line("M5.5 16.5L10 8H15.5L12 16.5H5.5M18.5 16.5L15 4H19M7 5H11",2.35),
  Scooter: dot(5,18.7,3.2)+dot(19,18.7,3.2)+line("M4 17H13L17 10M19 18L16 3H12",3),
  Motorbike: axle + path("M2 7L13 8 15 11 12 16H10L8 11 1 10Z") + line("M18.5 16L15 4H12",2.6),
  Aeroplane: path("M10 4Q12 -2 14 4L14.5 9 22.5 14V17L14 14 13.5 18 16 21V23L12 21 8 23V21L10.5 18 10 14 1.5 17V14L9.5 9Z"),
  Ferry: water + path("M1 12L12 9 23 12 19 17H5Z") +
    cut("M4 10V4H9V1H15V4H20V10L12 7Z M7 5H17V7H7Z"),
  Sailboat: water + path("M10 2V12H2Z M12 1L22 12H12Z M1 14H23L20 17H4Z"),
  Truck: rect(1,4,13,13,2) + cut("M15.5 7H19L23 12V17H15.5Z M17 10V13H21L19 10Z") + wheels,
  "Cable car": quiet(line("M2 6L22 2M12 4V9",2.7)) +
    cut(box(2,9,20,13,4) + box(5,12,5.6,5.2,.7)+box(13.4,12,5.6,5.2,.7)),
  "Car charging": at(.3,5.7,cut(car+windows),.76) +
    path("M20 1L13 8H17L16 15 23 6H19Z"),
  Parking: cut(box(2,2,20,20,4.5)+"M7.5 5H13C20 5 20 15 13 15H11V19H7.5Z") + rect(11,8,4,4,1.65),
  Fuel: cut(box(2,2,13.6,19,2.4) + box(5,5,7.6,5,.85)) + rect(1,19,16,3,1.25) +
    quiet(line("M15 12C22 12 15 19 20 19Q22 19 22 16V8L18 4",2.5)),
  "Boarding pass": cut("M3 4H21Q23 4 23 6V9Q18 12 23 15V18Q23 20 21 20H3Q1 20 1 18V15Q6 12 1 9V6Q1 4 3 4Z" +
    "M5 12L9 11 9 6 11 6 13 10 15 10V13L13 13 11 18H9L9 14 5 13Z" + box(16.5,6,2.2,12,.75)),
  Luggage: cut(box(4,6,16,15,2.8) + box(8,9,2.5,9,.8) + box(13.5,9,2.5,9,.8)) +
    quiet(line("M9 6V2H15V6M8 21V22M16 21V22",2.75)),
};

const columns = stack([4,10.35,16.7],x=>rect(x,10,3.3,8,1.15));
const exhibits = quiet(path("M1 7L12 1 23 7V9H1Z"));
const bench = quiet(line("M12 15H22M14 18V21M21 18V21",2.5));
const stand = rect(2,19.5,20,3,1.3);

export const Places = {
  City: cut("M1 22V8H7V2H15V12H17V6H23V22Z" + stack([6,11,16],y=>box(9.5,y,3,2.75,.5)) +
    stack([10,15],y=>box(18.75,y,2.6,2.6,.5)) + box(3,12,2.5,6,.5)),
  Village: cut("M1 12L7 6 13 12V21H1Z M5 21V15H9V21Z") +
    quiet(path("M9 6L14 2 23 10V21H15V11Z")),
  Museum: exhibits + columns + stand,
  Landmark: path("M12 1L15 5 16 16H8L9 5Z") + rect(5.5,17,13,2.45,.85) +
    quiet(rect(2,20,20,3,1)),
  Castle: cut("M1.5 5H4V8H7V5H9V10H15V5H17V8H20V5H22.5V21H1.5Z M9 21V16Q12 11 15 16V21Z") +
    quiet(path("M11 9V1L18 4 13 6V9Z")),
  Bridge: quiet(line("M2 14Q12 -5 22 14M12 5V14M7 8V14M17 8V14",2.55)) +
    path("M1 14H23V17H20V22H17V17H7V22H4V17H1Z"),
  Lighthouse: cut("M6 22L9 8H15L18 22Z M9 14H15L15.5 17H8.5Z") +
    rect(8,2,8,5,1.35) + quiet(path("M1 1L6 4V6L1 9Z M23 1L18 4V6L23 9Z")),
  Hospital: cut(box(3,2,18,20,2.6) + "M10 5H14V8H17V12H14V15H10V12H7V8H10Z M9 22V18H15V22Z"),
  Hotel: rect(1,13,22,5.5,1.8) + dot(5.25,8.8,3.1) + rect(10,7.5,12,4.5,2.2) +
    quiet(line("M2.5 4V21M21 16V21M15 3H21",2.9)),
  "Information desk": dot(8,6,3.85) + path("M1 17Q1 11 8 11Q15 11 15 17Z") +
    quiet(rect(1,18.5,22,3.5,1.35)) + dot(19,5,1.95) + rect(17.5,9,3,7,1.5),
  Park: path("M5 15Q1 15 1 10C1 0 11 -2 13 8Q14 15 8 15V22H5Z") + bench + rect(12,11,10,3,1),
  Fountain: quiet(path("M1 14H23Q22 19 14 19H10Q2 19 1 14Z")) + rect(6,20,12,2.5,1.25) +
    line("M12 13V3M12 12Q6 1 3 9M12 12Q18 1 21 9",2.8),
  Stadium: cut("M1 11C1 0 23 0 23 11V14C23 24 1 24 1 14Z M4 11C4 4 20 4 20 11C20 18 4 18 4 11Z") +
    quiet(rect(7,8.5,10,5,1.1)),
  "Train station": quiet(path("M1 12V8L12 1 23 8V12L12 5Z")) +
    at(3.1,6.3,train,.74) + at(3.1,6.2,rail,.74),
  Airport: quiet(path("M1 5H7L6 10H2Z M3 10H5V21H3Z M7 19H23V22H7Z")) +
    path("M8 13L12 12 10 5 13 4 17 9 22 7Q25 8 21 11L10 16Z"),
  Tent: cut("M1 21L10 6 8 3 11 1 12 3 13.5 1 16 3 14 6 23 21Z M8 20L12 12 16 20Z"),
  "Post office": cut(box(5,2,14,17,5.4)+slot(7.5,8,9,2.75)) + rect(4,17,16,2.75,1.35) +
    quiet(rect(8,19,8,3.8,1.3)),
  Factory: cut("M1.5 21V10L9 5V10L16 5V12H17L18 2H21L22.5 21Z" +
    stack([4,10,16],x=>box(x,14,3.75,4,.65))),
  "Rest area": quiet(rect(1,17,22,3,1.2)) + line("M5 3V13H18L21 20M11 13V20",3.15) + dot(12,5,3.5),
  "Parking garage": quiet(path("M1 9L12 1 23 9V13L12 5 1 13Z")) +
    cut("M8 10H14C21 10 21 19 14 19H11.5V23H8Z" + box(11.5,13,4.5,3,1.1)),
};
