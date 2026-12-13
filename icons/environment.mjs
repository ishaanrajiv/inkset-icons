import { at, bars, box, circle, cut, dot, flip, line, path, quiet, rays, rect, ring, slot, turn } from "./ink.mjs";

// The lower contour is kept level to make a clear space for precipitation.
const bank = path("M5 14C-.5 14 0 6 6 6C8 0 17 0 18.5 6C24 6 25 14 19 14Z");
const sky = quiet(bank);
const horizon = quiet(rect(1,16,22,2.5,1.2) + rect(6,20,12,2.5,1.2));
const morning = path("M12 1L17 6H14V11H10V6H7Z");
const tide = line("M2 10Q4 8 7 10T12 10T17 10T22 10M2 16Q4 14 7 16T12 16T17 16T22 16",3.1);

export const Weather = {
  "Partly cloudy": dot(8,7.4,4.6) + line("M2 3L3 4M14 3L13 4M2 11L3 10",2.6) +
    quiet(at(2.65,9.2,bank,.88)),
  "Cloudy night": path("M1.5 7A7 7 0 0 1 10 1.5Q5 8 14 8Q3 16 1.5 7Z") + quiet(at(2.9,8,bank,.88)),
  Rain: sky + line("M7 17L5 21M13 17L11 21M19 17L17 21",3.25),
  Drizzle: sky + dot(6,18,1.95) + dot(12,21,1.95) + dot(18,18,1.95),
  Snow: quiet(at(2,0,bank,.85)) + at(.3,12,line("M12 1V23M2 6L22 18M2 18L22 6",4.25),.45) +
    at(12.5,12,line("M12 1V23M2 6L22 18M2 18L22 6",4.25),.45),
  Thunderstorm: quiet(path("M5 14C-.5 14 0 6 6 6C8 0 17 0 18.5 6C24 6 25 14 20 14L20 11H16V7L13 6 6 14Z")) +
    path("M14 7.5L6 17H11L9 23 19 13H14Z"),
  Fog: quiet(at(2,0,bank,.82)) + bars(1.5,13,[21,15],5.1,3),
  Tornado: path("M1 5Q11 0 23 5L20 8Q14 5 5 9Z M6 11Q11 8 19 10L16 13 9 15Z M10 17L15 15Q12 20 18 23Q10 22 10 17Z"),
  Rainbow: line("M2 17A10 10 0 0 1 22 17",3.2) +
    quiet(line("M7 17A5 5 0 0 1 17 17",3)),
  Sunrise: horizon + quiet(path("M5 14Q5 10 9 9V13H15V9Q19 10 19 14Z")) +
    line("M2 8L4 9M22 8L20 9",2.8) + morning,
  Sunset: horizon + quiet(path("M5 14Q5 10 8 9L12 13 16 9Q19 10 19 14Z")) +
    line("M2 8L4 9M22 8L20 9",2.8) + path("M10 1H14V6H17L12 11 7 6H10Z"),
  "Wind direction": line("M4 3V21",3.3) + path("M7 4L12 5V14L7 16Z M14 5.4L18 6.2V13L14 13.6Z M20 6.5L23 7V12L20 12.5Z"),
  "Air pressure": cut("M1 14A11 11 0 1 1 23 14V18H19V14A7 7 0 1 0 5 14V18H1Z") +
    line("M12 10V18",2.9) + dot(12,17,3.8),
  "Moon phases": circle(12,12,5.7) + quiet(path("M6 3Q0 11 6 21Q-4 12 6 3Z M18 3Q28 12 18 21Q24 11 18 3Z")),
  Eclipse: path("M5 4A10.3 10.3 0 1 1 5 20Q19 12 5 4Z") + quiet(circle(7.5,12,6.5)),
  Waves: tide,
  Tide: quiet(line("M2 17Q4 15 7 17T12 17T17 17T22 17M5 21Q7 19 9 21T14 21T19 21",2.45)) +
    line("M12 3V13M7 8L12 3 17 8",3),
  Umbrella: path("M1 13Q2 3 12 3Q22 3 23 13Q19 11 16 13Q12 11 8 13Q5 11 1 13Z") +
    line("M12 13V18Q12 24 18 20M12 2V3",2.85),
  "UV index": quiet(rays(8,rect(10.6,1,2.8,3.5,1.4))) + cut(ring(12,12,6.8)+
    "M8 8H10.5V13Q10.5 16 13.5 13V8H16V13Q16 17 12 17Q8 17 8 13Z"),
  "Heat wave": line("M2 17Q6 14 10 17T18 17L22 16M2 21Q6 18 10 21T18 21L22 20",2.6) +
    quiet(line("M5 12Q7 10 5 7Q3 4 5 2M12 12Q14 10 12 7Q10 4 12 2M19 12Q21 10 19 7Q17 4 19 2",2.8)),
};

const pine = path("M12 1L19 10H16L21 18H14V23H10V18H3L8 10H5Z");
const petal = path("M10.5 9C2 -1 22 -1 13.5 9Z");
const hill = path("M1 18Q5 8 10 14Q16 5 23 16V21H1Z");
const blade = path("M11 21Q2 16 1 5Q9 8 11 21Z");

export const Outdoors = {
  Tree: path("M10 17C-2 17 1 7 5 7C5 0 19 0 19 7C24 8 25 17 14 17H10Z") +
    quiet(path("M10 13H14V22H10Z")),
  Forest: quiet(at(-1,4,pine,.78)) + at(3,0,pine),
  Mountains: cut("M1 20L7 9 10 13 15 3 23 20Z M12 14L15 8 19 14 15 12Z"),
  Volcano: cut("M1 21L8 9H16L23 21Z M8 18L10 11H14L16 18 12 16Z") +
    quiet(line("M12 5V2M8 6L5 3M16 6L19 3",2.7)),
  Landscape: hill + quiet(dot(7.5,6.2,4.15)),
  River: path("M8 2H13C23 6 5 11 14 14Q22 16 22 22H9C17 17 0 17 4 12Q5 10 10 7T8 2Z"),
  Island: quiet(path("M1 22Q2 16 12 16Q22 16 23 22Z")) +
    path("M7 18Q12 12 11 7Q6 7 3 11Q1 5 8 4Q12 0 15 4Q21 1 23 8L16 7Q18 9 17 13L13 9Q13 15 12 18Z"),
  Beach: turn(cut("M2 10Q4 -4 22 10Z M9 8L12 4 15 8Z") + line("M12 9V19",3.25),18) +
    quiet(line("M2 21Q6 19 10 21T18 21L22 20",2.7)),
  Cactus: path("M10 22V17Q2 17 2 11V6H6V11Q6 13 10 13V3Q12 0 14 3V10Q18 10 18 8V4H22V8Q22 14 14 14V22Z"),
  Flower: rays(6,petal) + quiet(dot(12,12,3)),
  Grass: blade + flip(blade) + quiet(path("M9 7L12 1 15 7 12 19Z")),
  Seedling: quiet(path("M2 4Q11 4 12 14Q2 14 2 4Z M12 11Q12 1 22 1Q22 11 12 11Z")) +
    path("M10 10H14V18Q22 18 22 22H2Q2 18 10 18Z"),
  Paw: path("M4 18Q4 15 8 13Q12 6 16 13Q20 15 20 18Q20 23 14 21Q12 20 10 21Q4 23 4 18Z") +
    dot(3.5,9.5,2.6)+dot(9,5,2.8)+dot(15,5,2.8)+dot(20.5,9.5,2.6),
  Bird: cut("M2 21L6 15Q4 12 4 9L10 11C13 10 11 2 17 2Q20 2 21 6L23 8 20 9Q18 20 9 18Z" +
    ring(16.5,6.5,1.45)),
  Fish: cut("M1 5L7 9Q16 1 23 12Q16 23 7 15L1 19Z" + ring(17,11,1.8)),
  Butterfly: path("M11 11Q0 -3 1 9L5 14Q1 22 6 21L11 17Z") +
    flip(path("M11 11Q0 -3 1 9L5 14Q1 22 6 21L11 17Z")) + quiet(rect(10.5,7,3,12,1.5)),
  Binoculars: cut("M1 16L5 4H10V10H14V4H19L23 16Q22 22 16 21L12 17Q3 26 1 16Z" +
    ring(6.4,15.8,2.65)+ring(17.6,15.8,2.65)),
  Backpack: quiet(line("M8 6A4 4 0 0 1 16 6M2.5 13V19M21.5 13V19",2.55)) +
    cut(box(5,5,14,17,4)+slot(8,9,8,2.6)+box(8,14,8,5,1.2)),
  Campfire: quiet(line("M4 16L20 22M4 22L20 16",2.75)) +
    path("M8 15Q2 10 9 5L10 9 14 1Q21 12 16 15Z"),
  Trail: quiet(path("M1 11L7 3 12 10 16 5 23 14H13L8 11Z")) + line("M8 11Q1 17 12 17T16 22",2.85),
};
