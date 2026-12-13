import { at, box, cut, dot, flip, line, path, quiet, rect, ring, slot, stack, turn } from "./ink.mjs";

// A head remains separate from the limbs even at toolbar scale. The
// equipment can recede when stance alone identifies the movement.
const head = (x,y)=>dot(x,y,2.85);
const body = d=>line(d,3.05);
const foot = path("M6 1C10 1 11 6 9 10L8 14H3Q-2 4 6 1Z M3 16H8V18A2.5 2.5 0 0 1 3 18Z");
const pool = quiet(line("M2 20Q4 18 7 20T12 20T17 20T22 20",2.8));
const steps = quiet(path("M2 19H9V15H16V11H22V22H2Z"));
const wheel = cut(ring(5.5,17.4,4.85)+ring(5.5,17.4,2.45));
const shoe = path("M3 8Q7 11 11 6L17 13Q23 13 23 17H1Z");
const dumbbell = line("M2 10V14M6 6V18M6 12H18M18 6V18M22 10V14",3.1);

export const Activity = {
  Footsteps: at(1,4.5,foot,.9) + flip(at(1,0,foot,.9)),
  Walking: head(13,4) + body("M4 12L10 8 14 9 18 13H21M12 9L10 15 5 21M10 15L15 17 17 22"),
  Running: head(17,4.2) + body("M3 9L8 6 14 9 17 13 22 10M14 9L10 14 15 17 14 22M10 14L7 18 2 16"),
  Hiking: head(13,4) + body("M10 8L14 10 19 10M12 10L9 15 5 22M9 15L14 17 15 22") +
    quiet(rect(3,5,5.5,8,2.2) + line("M20 7L18 22",2.25)),
  Cycling: quiet(wheel + flip(wheel)) + head(15,4) + body("M11 6L7 10 11 13 11 19M11 6L15 11H19"),
  Swimming: pool + head(18.5,12.8) + body("M2 15L8 15 13 11 9 4 16 3"),
  Rowing: quiet(path("M1 16H23L19 21H6Z")) + head(9,4) +
    body("M8 9L12 14 16 10 20 14M9 9H15L21 4"),
  Yoga: head(12,4.2) + body("M12 9V15M3 9L7 13 12 9 17 13 21 9M12 15L3 20 12 21 21 20Z"),
  "Strength training": turn(dumbbell,-40),
  Stretching: head(8,5) + body("M2 21H18L21 15M6 21L11 11 17 13M11 11L14 4 20 7"),
  "Climb stairs": steps + head(11,4) + body("M3 12L8 8 13 10 17 6M10 9L7 14 3 18M7 14H12V17"),
  Skating: head(15,4) + body("M3 8L10 10 17 9 21 6M12 10L7 14H14V19M7 14L2 10") +
    rect(9,19,12,3.5,1.5),
  "Jump rope": head(12,4) + body("M12 9V13L9 16M12 13L15 16M6 12L12 9 18 12") +
    quiet(line("M3 11V14C3 24 21 24 21 14V11",2.8)),
  "Personal best": quiet(line("M6 2L10 9M18 2L14 9",4)) +
    path("M12 6L15 11 22 12 17 16 18 23 12 20 6 23 7 16 2 12 9 11Z"),
  "Running shoe": shoe + quiet(rect(1,19,22,3,1.4)) + rect(9,8,5,2,1),
  "Active time": quiet(line("M4 9A9 9 0 1 1 4 16",3)) +
    path("M13 4L5 14H10L9 20 18 10H13Z"),
  "Activity rings": line("M12 2A10 10 0 1 1 2 12",3.35) +
    quiet(line("M12 7A5 5 0 1 1 8 15",3.05)),
  "Training plan": quiet(rect(2,2,20,4,1.4)+rect(5,1,3,4,1.25)+rect(16,1,3,4,1.25)) +
    at(.8,4.3,dumbbell,.94),
};

const ball = ring(12,12,10.55);
const net = quiet(line("M4 12L7 21H17L20 12M8 14L16 20M16 14L8 20",2.35));
const pole = line("M4 21V3",3);

const bat = path("M8 3Q8 1 10 1H14Q16 1 16 3V14L14 16H10L8 14Z") + rect(10.5,16,3,7,1.35);

export const Sport = {
  Football: cut(ball + "M12 7L17 11 15 16H9L7 11Z" + stack([0,1],i=>ring(5+i*14,8,1.7)) +
    ring(12,4,1.65)+ring(7,18,1.6)+ring(17,18,1.6)),
  Basketball: turn(path("M2 11Q2 6 5 4Q9 6 9 11Z M2 13H9Q9 18 5 20Q2 18 2 13Z M11 11Q11 5 7 3Q15 -1 19 5L13 11Z M11 13H21Q21 18 16 21Q12 23 7 21Q11 17 11 13Z M16 11L20 6Q22 8 22 11Z"),18),
  Tennis: turn(cut("M12 1C21 1 21 16 12 16C3 16 3 1 12 1Z" +
    stack([8.3,12.9],x=>box(x,4,2.8,4,.8)+box(x,9.3,2.8,4,.8))) +
    line("M9 14L12 18 15 14M12 18V22",2.8),35) + quiet(dot(4,5,3.2)),
  "Table tennis": turn(path("M4 11C2 -2 22 -2 20 11L17 15H7Z") + rect(10,16,4,7,1),43) +
    quiet(dot(4.4,6,3)),
  Baseball: cut(ball + "M4 6Q9 12 4 18L6.25 20Q13 12 6.25 4Z M20 6Q15 12 20 18L17.75 20Q11 12 17.75 4Z"),
  Cricket: turn(bat,36) + quiet(dot(18,18,3.8)),
  Rugby: turn(cut("M12 1C23 3 23 21 12 23C1 21 1 3 12 1Z" +
    box(10.7,5,2.6,14,1.3) + slot(6.5,5.5,3)+slot(14.5,16.5,3)),39),
  Golf: pole + path("M6 2L20 6 6 10Z") + dot(18,16,3.4) + quiet(rect(2,20,20,2.8,1.4)),
  "Ice hockey": line("M3 3L10 19H19V16H9",3.65) + quiet(rect(15,7,7,4,1.4)),
  "Skiing": turn(path("M6 2Q11 1 11 6V22H7V7Z M13 2Q18 1 18 6V22H14V7Z"),30) +
    quiet(dot(4.2,6,2.5) + line("M5 6L4 17",2.6)),
  Bowling: cut(ring(8,14.7,7.25)+ring(6.2,11,1.3)+ring(10,11,1.3)+ring(8,14.5,1.25)) +
    quiet(path("M15 3Q18 0 21 3L20 9Q24 13 22 22H16Q18 13 15 9Z")),
  "Basketball hoop": net + line("M2 11H22",3.35) + dot(12,5,4),
  Podium: cut("M1 12H7V5H17V15H23V21H1Z M9.5 10L12 7.5H14V17H11V11.5L9.5 13Z"),
  Scoreboard: cut(box(1,3,22,18,2.75) + box(3,6,8,12,2) + "M14 9L17 6H20V18H16.5V10L14 12Z") +
    rect(5.6,8.6,2.8,6.8,.6),
  Whistle: cut("M1 13A8 8 0 0 1 9 5H23V11L17 13A8 8 0 0 1 1 13Z"+ring(9,13,3.8)+box(13,5,3,3.5,.35)),
  Jersey: cut("M7 2Q12 8 17 2L23 8 20 12 18 10V22H6V10L4 12 1 8Z"+slot(9,12,6,3)),
};

const heart = "M12 22C-9 8 5 -3 12 5C19 -3 33 8 12 22Z";

const droplet = "M12 1Q20 11 20 15A8 8 0 0 1 4 15Q4 11 12 1Z";
const rest = quiet(rect(2,18,20,4,1.45));
const pair = path("M1 13C1 8 4 6 9 4V18Q1 23 1 16Z");

export const Wellbeing = {
  "Heart rate": cut(heart + "M4 11H8L10 7 13 13 15 11H20L18 13.5H16L12.5 17 10 11.5 9.5 13.5H6Z"),
  Sleep: path("M14 2A10.5 10.5 0 1 0 22 16Q16 17 12 12Q9 7 14 2Z") +
    quiet(path("M15 3H23V5L19 9H23V11.5H15V9L19 5.5H15Z")),
  Hydration: cut("M2 3H22L18 22H6Z M6 6H18L17 11Q11 7 7 12Z"+ring(13,16,1.65)),
  Breathing: pair + flip(pair) + line("M12 2V9M12 9L8 12M12 9L16 12",2.8),
  "Mindful pause": path("M1 10Q10 11 11 21Q1 21 1 10Z M23 10Q23 21 13 21Q14 11 23 10Z") +
    quiet(dot(12,7,4.25)),
  "Body weight": cut(box(2,2,20,20,4.15) + "M5 8Q12 2 19 8L16 13H8Z") + line("M12 12L15 8",2.8),
  "First aid": cut(box(1.5,6,21,15,2.65) + "M10.5 9H13.5V12H17V15H13.5V18H10.5V15H7V12H10.5Z") +
    quiet(line("M8 6V3H16V6",2.8)),
  Medicine: turn(path("M5.5 11V7.5A6.5 6.5 0 0 1 18.5 7.5V11Z") +
    quiet(path("M5.5 13H18.5V16.5A6.5 6.5 0 0 1 5.5 16.5Z")),43),
  Bandage: turn(cut(box(6,1,12,22,5.8)+box(9,9,6,6,1.2) + ring(12,5,1.45)+ring(12,19,1.45)),46),
  Stethoscope: line("M3 4V9A5 5 0 0 0 13 9V4M8 14V16Q8 21 13.5 21Q20 21 20 14",2.8) +
    dot(19.5,11,3.75) + rect(2,2,4,3,1) + rect(10,2,4,3,1),
  Tooth: path("M12 4C19 -1 26 4 21 13Q17 26 14 21L12 15 10 21Q7 26 3 13C-2 4 5 -1 12 4Z"),
  "Blood donation": cut(droplet + "M12 18C1 10 11 8 12 12C13 8 23 10 12 18Z"),
  "Rest day": rest + dot(5,12,3.5) +
    path("M10 16V11H21Q23 11 23 16Z M11 2H19V4L15 7H19V9H11V7L15 4H11Z"),
  "Mood diary": quiet(path("M2 2H17V5H5V19H17V22H2Z")) +
    cut(ring(14.3,12,8.2) + ring(11.5,10,1.25)+ring(17.1,10,1.25) + "M9 13Q14 16 19 13Q14 21 9 13Z"),
  "Recovery": quiet(path("M2 6Q6 0 12 6Q22 -2 23 9H17L14 5 11 11 8 8 2 8Z")) +
    path("M2 11H7L11 16 14 10 16 13H22L12 22Z"),
  "Sleep schedule": quiet(rect(2,3,20,5,1.65) + rect(5,1,3,5,1.4) + rect(16,1,3,5,1.4)) +
    path("M13 9A6.9 6.9 0 1 0 19 18Q11 18 13 9Z"),
};
