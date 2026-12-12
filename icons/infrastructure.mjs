import { at, box, circle, cross, cut, dot, flip, line, path, quiet, rays, rect, ring, slot, stack, turn } from "./ink.mjs";

const bays = stack([2,9.5,17],y => cut(box(2,y,20,5.7,1.5) + ring(6,y+2.85,1.1) + slot(10,y+1.85,9)));
const tower = x => cut(box(x,3,5.8,18,1.65) + ring(x+2.9,7,1.3) + box(x+1.65,11,2.5,7,.6));
const cloud = quiet(path("M3 17C-1 15 1 9 5 9C6 2 17 2 18.5 9C24 9 24.5 17 20 17Z"));
const hubs = circle(12,5,3.7) + circle(5,18,3.7) + circle(19,18,3.7);
const bookend = "M4 2H19Q22 2 22 5V19Q22 22 19 22H4Q2 22 2 20V4Q2 2 4 2Z";
const pulse = line("M2 12H7L10 4 14 20 17 12H22",2.95);
const cabinet = cut(box(1.5,4,21,16,2.6) + stack([5.5,10.7,15.9],x=>box(x,7,2.5,7,1.15)) + slot(6,16,12));
const cylinder = path("M2 5.5C2 1 15 1 15 5.5S2 10 2 5.5Z M2 9C5 11 10 11 14 9L10 13V18Q2 18 2 14Z");

export const Infrastructure = {
  "Server rack": bays,
  "Storage array": stack([1.5,9,16.5],tower),
  NAS: cabinet + quiet(rect(4,20,4,2.5,1) + rect(16,20,4,2.5,1)),
  "Cloud backup": cloud + line("M12 21V10M8 14L12 10 16 14",3.1),
  Restore: quiet(cylinder) + line("M11.5 15H16Q21 15 21 21M15 11.5L11.5 15 15 18.5",3),
  Snapshot: quiet(rect(1.5,2,15.5,14,2.6)) + cut(box(6,7,16.5,15,3) + ring(14.25,14.5,4)) + dot(14.25,14.5,2),
  "Virtual machine": cut(box(1.5,2.5,21,19,3.2) + box(4.5,5.5,15,13,1)) + quiet(rect(7,8,10,8,1)),
  Containers: quiet(rect(6.5,2,11,8.5,1.8)) + rect(1,12,10,9,1.7) + rect(13,12,10,9,1.7),
  Cluster: quiet(line("M5 18L12 5 19 18Z",2.55)) + hubs,
  "Load balancer": quiet(line("M4 16V10H20V16M12 3V16",2.9)) +
    stack([4,12,20],x=>at(x,19,path("M-3.8 -3H3.8L0 3Z"))),
  Gateway: quiet(path("M3 21V4Q3 2 5 2H19Q21 2 21 4V21H17V7H7V21Z")) +
    line("M12 21V11M9 14L12 11 15 14",2.6),
  Tunnel: path("M1.5 20V12A10.5 10.5 0 0 1 22.5 12V20H17.5V12A5.5 5.5 0 0 0 6.5 12V20Z") +
    quiet(path("M11 12H13L15 22H9Z")),
  Service: rays(6,rect(9.9,1.2,4.2,5.1,1.4)) + cut(ring(12,12,8.25) + ring(12,12,5.55)) + quiet(dot(12,12,3)),
  Scheduler: quiet(path("M21 7H5V18H8V21H4Q1.5 21 1.5 18V6Q1.5 3 5 3H18Q21 3 21 6Z") +
    rect(5,1,3,5,1.5)+rect(14,1,3,5,1.5)) + cut(ring(15.5,15.5,7.3) + "M14.2 10.5H16.8V15L20 16.5 18.6 19 14.2 16.5Z"),
  Processes: stack([2,9.25,16.5],(y,i) => quiet(dot(4,y+2.5,2.5)) + rect(9,y,[8,13,5][i],5,1.3)),
  "Health check": pulse,
  Logs: cut(bookend + "M5 6H8V9H5Z M5 12H8V15H5Z" + slot(10,6,9,2.5) + slot(10,12,7,2.5) + slot(5,17,14)),
  Backup: quiet(cylinder) + line("M12 21Q12 15 17 15H21M17.5 11.5L21 15 17.5 18.5",3),
  "Object storage": quiet(cut("M2 5C2 1 22 1 22 5L20 19C20 23 4 23 4 19Z" + slot(5,4.6,14,2.75))) +
    rect(8.5,11,7,7,1.4),
  "Service outage": quiet(cut(box(1.5,2,21,7,1.8) + ring(5.5,5.5,1.5) + slot(11,4.2,8,2.6) + box(1.5,11,8,8,1.8) + ring(5.5,15,1.5))) +
    cross(17.1,16.7,4.2,3),
};

const nodes = stack([[6,5],[6,19],[18,5]], ([x,y])=>circle(x,y,3.35));
const brackets = line("M7 6L1.8 12 7 18M17 6L22.2 12 17 18",2.8);
const bracketPath = "M7 3H5Q3 3 3 5V10L1.5 12 3 14V19Q3 21 5 21H7";
const leftBrace = line(bracketPath,2.65);
const flaps = path("M1 10L5 5 12 8 19 5 23 10 17 13 12 10 7 13Z M6 3L12 1 18 3 12 5.5Z");
const bugLegs = quiet(line("M5 10L2 8M5 14H1.8M5 18L2 20M19 10L22 8M19 14H22.2M19 18L22 20",2.45));
const codeLine = quiet(line("M14 3L10 21",2.9));

export const Development = {
  Branch: quiet(line("M6 5V19M6 15Q18 14 18 5",2.95)) + nodes,
  "Pull request": quiet(line("M5 5V18M18 18V9Q18 5 14 5H11",2.85)) +
    path("M10 5L15 1V9Z") + dot(5,5,3.5)+dot(5,19,3.5)+dot(18,19,3.5),
  Commit: cut(ring(12,12,6.5) + ring(12,12,3.2)) + quiet(line("M2 12H6M18 12H22",3)),
  Merge: quiet(line("M6 6Q6 13 12 15Q18 13 18 6M12 15V19",3.3)) + dot(6,5,3.35) + dot(18,5,3.35) + dot(12,19,3.35),
  Fork: line("M12 21V12M12 12L4 4M12 12L20 4M4 10V4H10M14 4H20V10",2.95),
  Diff: cut("M1.5 5Q1.5 3 4 3H11V21H4Q1.5 21 1.5 19Z" + slot(3.5,10.8,5.5,2.4)) +
    cut("M13 3H20Q22.5 3 22.5 5V19Q22.5 21 20 21H13Z M14.5 11H16.7V8.5H19V11H21V13H19V15.5H16.7V13H14.5Z"),
  Code: brackets + codeLine,
  Braces: leftBrace + flip(leftBrace),
  Command: line("M8.5 8.5H5A3.25 3.25 0 1 1 8.5 5V19A3.25 3.25 0 1 1 5 15.5H19A3.25 3.25 0 1 1 15.5 19V5A3.25 3.25 0 1 1 19 8.5Z",2.5),
  Regex: dot(4.5,18.5,2.6) + at(2,-2,rays(6,rect(10.55,3.2,2.9,10,1.45))),
  Bug: bugLegs + cut("M5 9H19V16A7 7 0 0 1 5 16Z" + box(10.8,11.5,2.4,9,1.2)) + path("M7 7A5 5 0 0 1 17 7Z"),
  Build: at(-1,1,turn(path("M10 3H16L20 6V9H10Z M6 3H8V9H6Q4 9 4 7V5Q4 3 6 3Z") +
    quiet(rect(10,9,4.8,13,1.9)),45)),
  Deploy: turn(cut("M12 1C17 4 18 10 16 16H8C6 10 7 4 12 1Z" + ring(12,8,2)) +
    quiet(path("M7 10Q3 12 3 18L8 16Z M17 10Q21 12 21 18L16 16Z M10 18H14L12 23Z")), 42),
  Tests: cut("M7 2H17V5H16V9L22 19Q23 22 20 22H4Q1 22 2 19L8 9V5H7Z M10.5 5.2H13.5V10L15.5 13H8.5L10.5 10Z"),
  "Source package": flaps + quiet(path("M3 13L7 15.5 11 13.2V23L3 19Z M21 13L17 15.5 13 13.2V23L21 19Z")),
  API: quiet(line("M4 6V18H12M20 18V6H12",2.7)) + dot(4,6,3.35) + dot(20,18,3.35) + rect(8,2.7,6.7,6.7,1.4) + rect(9.3,14.6,6.7,6.7,1.4),
  Webhook: cut(ring(5.8,5.8,4.7)+ring(5.8,5.8,2)+ring(18.2,5.8,4.7)+ring(18.2,5.8,2)) +
    line("M18 11V14Q18 19 13 19H5M8.5 15.5L5 19 8.5 22.5",2.6),
  Variable: quiet(leftBrace + flip(leftBrace)) + cross(12,12,3.2,2.7),
  "Shell script": cut("M4 5Q4 2 7 2H14L21 9V19Q21 22 18 22H7Q4 22 4 19Z" + "M6.5 10L8.5 8 13.5 13 8.5 18 6.5 16 9.5 13Z" + slot(13,16,5)),
  Function: line("M16 4Q12 2 11 7L9 17Q8 22 4 20M6 10H15",3.1) + quiet(cross(18,17,3,2.5)),
};
