import { at, bars, box, circle, cross, cut, dot, line, path, quiet, rect, ring, slot, stack, turn } from "./ink.mjs";

const corners = quiet(stack([0,90,180,270],d => turn(line("M2.5 7V4Q2.5 2.5 4 2.5H7",2.75),d)));
const pinGrid = cut(box(2,2,9,9,1.6) + box(5,5,3,3,.5));
const pass = quiet(dot(7,6,4) + path("M1 19Q1 12 7 12Q11 12 12 16V21H3Q1 21 1 19Z"));

export const Security = {
  Certificate: quiet(cut(box(2,2,20,15,2.4) + slot(6,6,12) + slot(6,10,6))) +
    cut(ring(16,14,5) + ring(16,14,2.35)) + path("M13 17H19V23L16 21 13 23Z"),
  Fingerprint: line("M2.5 11C2.5 0 19 -2 21 9M4 20C9 16 3 8 11 6.5C20 5 15 16 21 18M8 22C13 17 8 12 12 11C15 11 12 18 17 22", 2.5),
  "Face scan": corners + rect(7,7,2.5,4,1.2) + rect(14.5,7,2.5,4,1.2) + line("M7.5 15Q12 19.5 16.5 15",2.8),
  Password: cut(box(1,5,22,14,3) + stack([6,12,18],x=>ring(x,12,1.9))),
  Passkey: pass + cut(ring(17,9,5.4) + ring(17,9,2.15)) + path("M15 13H19V16L21 17 19 19 20 20 17 23 15 21Z"),
  "Two factor": cut(box(2.5,1.5,13,21,2.75) + box(5,4,8,12.5,.8) + slot(7,18,4)) +
    quiet(path("M10 9L16 6 22.5 9V15Q22.5 20 16 23Q10 20 10 15Z")),
  "QR code": pinGrid + turn(pinGrid,90) + turn(pinGrid,-90) +
    path("M13 13H16V16H13Z M18 13H22V18H19V22H16V18H18Z M12.8 19H15V22H12.8Z"),
  Barcode: stack([2,6,11,15,20],(x,i)=>rect(x,4,[2,3.2,1.9,3,2][i],i%2 ? 14 : 16,.6)),
  Privacy: path("M1 12Q3 8 5.4 8L7.8 10.4Q6 15 10.5 16.5L13 19Q5 19 1 12Z M9 5Q18 4 23 12L19 16 16 13Q17 8 12 8Z") +
    line("M3 2.5L21 21",3.2) + dot(12,12,3.3),
  "Security key": turn(cut(box(6,7,12,15,4) + ring(12,15,2.8)) + quiet(rect(8,1.5,8,6,1)),45),
  "Secure storage": cut(box(1.5,2,21,18,2.75)+ring(10,11,5.8)+box(18,7,2.3,8,1.15)) +
    dot(10,11,2.6) + line("M7 8L13 14M7 14L13 8",2.1) + quiet(rect(4,20,4,2.5,1)+rect(16,20,4,2.5,1)),
  "Account access": cut("M12 1L21 4V11Q21 18 12 23Q3 18 3 11V4Z" + ring(12,8,2.85) + "M7.5 16Q7.5 12 12 12Q16.5 12 16.5 16Z"),
  Incognito: quiet(path("M3 9L7 3Q8 2 10 3L12 4 14 3Q16 2 17 3L21 9H23V12H1V9Z")) +
    cut(ring(6.7,17.5,4.8)+ring(6.7,17.5,2.15)+ring(17.3,17.5,4.8)+ring(17.3,17.5,2.15)),
  "Session expired": line("M9 20A9 9 0 1 1 20.5 9M11 6V11L8 13",2.95) + cross(17.6,17.6,3.5,3),
  "Key ring": cut(ring(12,7,6.3)+ring(12,7,3.4)) + quiet(path("M6 9L10 11 7 17 10 18 9 21 6 20 5 22 1 20Z M14 11L18 9 23 20 19 22 18 20 15 21 14 18 17 17Z")),
};

const bulb = path("M8 16C7 14 4.5 13 4.5 9A7.5 7.5 0 1 1 19.5 9C19.5 13 17 14 16 16Z");
const blade = path("M11 9Q7 2 13 1Q20 0 18 5L14 10Z");
const dial = cut(ring(12,12,10.4)+ring(12,12,7.5));
const wind = line("M2 8H13A3 3 0 1 0 10 5M2 13H19A2.6 2.6 0 0 0 19 7.8M5 18H13A2.35 2.35 0 0 1 13 22",2.75);
const bolt = path("M13 2Q15 0 15 3L14 10H20Q22 10 20.5 12L11 22Q9 24 9 21L10 14H4Q2 14 3.5 12Z");

export const Home = {
  "Light bulb": bulb + quiet(rect(8.25,18,7.5,4.25,1.9)),
  "Ceiling light": quiet(rect(10.5,1,3,9,1)) + path("M2 16Q3 7 12 7Q21 7 22 16Q22 17 21 17H3Q2 17 2 16Z") +
    quiet(path("M8 19H16A4 3.5 0 0 1 8 19Z")),
  Lamp: path("M7 2H17L21 13Q21.4 14 20 14H4Q2.6 14 3 13Z") + quiet(rect(10.3,14,3.4,7,1) + rect(5,19,14,3,1.5)),
  "Strip lights": cut("M1 3H17C25 3 25 15 17 15H9Q7 15 7 17H21V22H6C-1 22 -1 10 6 10H17Q19 10 19 8H1Z" +
    stack([5,11,17],x=>ring(x,5.5,1.25)+ring(x+1,19.5,1.25))),
  Dimmer: quiet(stack([0,45,90,135,180,225,270,315],d=>turn(rect(10.8,1,2.4,3.6,1.2),d))) +
    cut(ring(12,12,6.25)+"M7 12H17A5 5 0 0 0 7 12Z"),
  Switch: cut(box(1,5.3,22,13.4,6.7) + ring(16,12,4.3)),
  Socket: cut(box(2,2,20,20,4) + box(6.5,7,2.8,6,1.4) + box(14.7,7,2.8,6,1.4) + ring(12,16.5,1.5)),
  Fan: stack([0,120,240], a=>turn(blade,a)) + quiet(circle(12,12,3)),
  "Air purifier": cut("M4 9Q12 12 20 9V19C20 24 4 24 4 19Z" + stack([7,11,15],x=>box(x,13,2,6,1))) +
    quiet(line("M5 6L6 3M11 6L12 2M17 6L18 3",2.8)),
  Airflow: wind,
  "Air conditioner": cut(box(1.5,2.5,21,11,2.8) + slot(4,9,16,2.2)) + quiet(line("M6 16Q6 20 3.5 20M12 16V21M18 16Q18 20 20.5 20",2.7)),
  Thermostat: dial + quiet(line("M12 7V13",2.8)) + dot(12,13,3.4),
  "Robot vacuum": cut(ring(10.2,12,9.1) + ring(10.2,12.5,3.3) + "M4 9Q10.2 1.5 16.4 9L15 10Q10 6 5.4 10Z") +
    quiet(dot(21,6,1.9) + dot(21.5,16.5,1.5) + dot(18.7,21,1.35)),
  Vacuum: line("M3 4H5L12 18",3) + rect(6.5,18,12.5,4,1.45) +
    quiet(path("M10 4Q14 0 17 6L21 13Q21 15 19 16H15Z")),
  "Security camera": turn(cut(box(2,4,19,10,2.8) + ring(16,9,2.6)), 17) + quiet(line("M10 13V19H3M3 16V22",2.7)),
  Doorbell: cut(box(2,2,11.5,20,3.2) + ring(7.75,14.7,3.1) + slot(5.6,6,4.3,2)) +
    quiet(line("M16.5 9Q19 12 16.5 15M20 6Q25 12 20 18",2.65)),
  "Front door": path("M3 5Q3 2 6 2H18Q21 2 21 5V22H18V5H6V22H3Z") +
    quiet(cut("M7.5 6L16 8V20L7.5 23Z" + ring(13,14,1.4))),
  "Garage door": path("M1 8L12 1 23 8V21H20V10H4V21H1Z") + quiet(bars(6,12,[12,12,12],3.7,2.25)),
  Blinds: quiet(rect(2,2,20,3,1.5) + line("M20 5V18",2)) + dot(20,20,2.3) +
    stack([7,12,17],y=>path(`M4 ${y}H16L17 ${y+3.5}H2Z`)),
  Curtains: quiet(rect(1.5,2,21,3,1.5)) + path("M3 6H11Q11 12 6 15L9 22H3Z M21 6H13Q13 12 18 15L15 22H21Z"),
  "Motion sensor": dot(6,5,3) + line("M3 20L7 14 12 20M7 14V11L12 13",3.1) +
    quiet(line("M15 7Q19 11 15 15M19 4Q25 11 19 18",2.6)),
  "Smoke alarm": quiet(path("M2 4H22L19 10H5Z") + rect(8,10,8,2,1)) + line("M6 15Q2 18 6 21M12 15Q8 18 12 21M18 15Q14 18 18 21",2.55),
  "Water leak": path("M12 1C9 6 5 9 5 12A7 6 0 0 0 19 12C19 9 15 6 12 1Z") +
    quiet(line("M2 21Q6 19 10 21T18 21L22 20",2.65)),
  Automation: quiet(stack([0,90,180,270], a=>turn(rect(9,1.2,6,4.5,1.5),a)) + circle(12,12,9)) + at(4.2,4.2,bolt,.65),
  Hub: rect(5,14,14,7.5,2.7) + quiet(line("M3 7Q12 -1 21 7M7 10Q12 6 17 10",2.8)),
};

const foot = quiet(rect(4,18,3.5,4,1.2) + rect(16.5,18,3.5,4,1.2));
const roof = path("M1 9L12 1 23 9Z");
const house = path("M4 10H7V15H17V10H20V17H4Z");
const lowerFloor = rect(4,18.5,16,4,1);
const leaf = cut("M3 16Q2 4 21 2Q23 21 7 20L3 22L2 20L15 8Z");
const snow = stack([0,60,120],d=>turn(line("M12 2V22M9 4L12 6 15 4M9 20L12 18 15 20",2.35),d));

export const Rooms = {
  "Living room": quiet(rect(4,4,16,10,3)) + path("M1 12Q1 9 5 10L6 15H18L19 10Q23 9 23 12V19H1Z") + foot,
  Bedroom: path("M1 4H4.5V14H23V21H20V18H4.5V21H1Z M11 8H18Q23 8 23 13H11Z") +
    quiet(rect(5.8,9,4,4,1.5)),
  Kitchen: quiet(rect(2,2,20,5,1.5)) + cut(box(2,8.5,20,14,2) + box(5,13,14,6.5,1)) +
    dot(6,4.5,1.45) + dot(11,4.5,1.45),
  Dining: quiet(cut(ring(12.4,12,5.5)+ring(12.4,12,2.8))) +
    path("M1 3H3V8H4V3H6V10L5 12V21H2V12L1 10Z M19 13Q18 4 22.7 2V21.5H19.5V14Z"),
  Office: quiet(rect(8,2,11,7,1.8) + rect(12,8,3,4,1)) + rect(1,11,22,3,1.3) +
    rect(3,14,3,8,.7) + cut(box(13,14,8,8,1) + slot(15,16,4)),
  Bathroom: quiet(line("M4 13V6Q5 1 10 5L11 6",2.8)) + path("M1 11H23L21 17Q20 20 16 20H8Q4 20 3 17Z") + foot,
  Laundry: cut(box(3,1.5,18,21,2.7) + ring(12,14,5.75) + slot(6,4,6) + ring(17,5,1.35)) +
    quiet(path("M8 14Q10 13 12 14T16 14A4 4 0 0 1 8 14Z")),
  Garage: quiet(path("M1 8L12 1 23 8V11L12 5 1 11Z")) +
    cut("M2 17L5 10H19L22 17V22H18V20H6V22H2Z M6 15H18L17 12H7Z" + ring(6,17.8,1.15) + ring(18,17.8,1.15)),
  Garden: quiet(path("M12 12Q1 13 1 3Q11 2 12 12Z M12 14Q12 2 23 2Q23 14 12 14Z")) +
    path("M10.5 10H13.5V15H19L17 22H7L5 15H10.5Z"),
  Balcony: quiet(path("M5 9V2H19V9H16V5H8V9Z")) +
    path("M1 10H23V13H21V19H23V22H1V19H3V13H1Z M6 13V19H8V13Z M10.5 13V19H13.5V13Z M16 13V19H18V13Z"),
  Stairs: path("M1.5 17H7V12H12V7H17V2H22V22H1.5Z"),
  Nursery: cut(box(2,4,20,12,2) + stack([5,10.6,16.2],x=>box(x,7,2.8,6,1))) +
    quiet(line("M3 18Q12 24 21 18M6 16V19M18 16V19",2.75)),
  Hallway: path("M2 22V2H22V22H19V5H5V22Z") + rect(9,9,6,9,1.2) +
    quiet(path("M5 18L9 15V18L5 22Z M19 18L15 15V18L19 22Z M5 5H8L10 8H8Z M19 5H16L14 8H16Z")),
  Attic: cut("M1 11L12 1 23 11Z" + slot(9,6.5,6,2)) + quiet(house + lowerFloor),
  Basement: quiet(roof + house) + path("M3 15H9V17H15V19H21V23H3Z"),
};

export const Energy = {
  Electricity: bolt,
  "Battery charging": cut(box(1,4,19.3,16,3.2) + "M13 5.8L5.5 13.5H10L8.5 18.2 16.5 10.5H12Z") +
    rect(21,9,2.5,6,1.2),
  "Solar panel": cut("M4 4H20L23 17H1Z M6 7H10.5V9H5.5Z M13.5 7H18L18.5 9H13.5Z M5 11.5H10.5V14H4.5Z M13.5 11.5H19L19.5 14H13.5Z") +
    quiet(rect(10,17,4,4,1) + rect(5,20,14,2.6,1.3)),
  Efficiency: leaf,
  Temperature: cut("M8 13V5A4 4 0 0 1 16 5V13A6 6 0 1 1 8 13Z" + box(10.65,4,2.7,11,1.35) + ring(12,17.7,2.4)),
  Humidity: cut("M12 1C10 4 3.5 11 3.5 14A8.5 8.5 0 1 0 20.5 14C20.5 11 14 4 12 1Z" +
    ring(9,11,1.55) + ring(15,17,1.55) + "M7.5 17L15 9.5 16.5 11 9 18.5Z"),
  Heating: stack([5,12,19],x=>at(x,0,line("M0 3Q-4 8 0 12Q4 16 0 21",3.2))),
  Cooling: snow,
  "Air quality": quiet(circle(5,7,3) + dot(12,3.5,2.3) + dot(18.5,8,2.8)) +
    line("M2 14Q7 11 12 14T22 14M2 20Q7 17 12 20T22 20",2.7),
  Meter: cut(box(3,1.5,18,21,3.1) + box(6,4.5,12,4,.8) +
    "M14 10L7 16H11L10 21 17 14H13Z"),
};
