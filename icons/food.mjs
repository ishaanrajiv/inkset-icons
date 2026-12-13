import { box, cut, dot, line, path, quiet, rect, ring, slot, stack, turn } from "./ink.mjs";

const steam = quiet(line("M6 7L7 3M12 7L13 2M18 7L19 3",2.7));
const saucer = quiet(rect(1.5,19.5,21,3,1.5));
const bowl = path("M1 10H23Q23 19 16 20H8Q1 19 1 10Z");
const slice = "M1 6Q12 -3 23 6L12 23Z";
const handle = quiet(line("M17 9Q25 9 21 14L16 15",2.75));

const straw = quiet(line("M13 7L16 2H20",2.7));

export const Food = {
  Coffee: path("M2 8H17V13Q17 18 12 18H7Q2 18 2 13Z") + handle + saucer +
    quiet(line("M6 5Q9 6 12 2",3)),
  Teapot: cut("M2 7L7 11Q12 5 19 10Q25 20 16 21H10Q5 21 5 15Z" + ring(18,14,2.15)) +
    quiet(rect(9,5,11,2.6,1.2)+dot(14.5,3.1,1.9)),
  Drink: straw + cut("M3 6H21L18 21Q18 23 16 23H8Q6 23 6 21Z M6.5 9H17.5L17 12H7Z"),
  Wine: path("M6 8H18Q20 15 13.5 16V20H18V23H6V20H10.5V16Q4 15 6 8Z") +
    quiet(path("M6 1H18V6H15.5V3.5H8.5V6H6Z")),
  Soup: steam + bowl + rect(7,20,10,2,1),
  "Cooking pot": cut(box(4,9,16,13,3) + slot(7,12,10,2.75)) +
    quiet(rect(3,5,18,2.5,1.25)+rect(9,2,6,4,1.3) + rect(1,10,22,3,1.4)),
  "Frying pan": quiet(dot(8.55,13.8,5.1)) + cut(ring(8.55,13.8,7.95)+ring(8.55,13.8,5.45)) +
    line("M15 11L21 8",4.05),
  "Chef hat": path("M5 16C-1 14 0 6 6 6Q12 -3 18 6C24 6 25 14 19 16Z") +
    quiet(rect(5,17.5,14,4.5,1.6)),
  Bread: turn(cut(box(1,5,22,14,6.8)+stack([5,10,15],x=>box(x,7,2.5,5.7,1.2))),-26),
  Pizza: cut(slice + ring(9,10,1.8)+ring(15,8,1.6)+ring(13,14,1.5)),
  Burger: cut("M1 10C1 0 23 0 23 10Z"+ring(8,7,1.25)+ring(14,6,1.25)) +
    quiet(rect(1,11.5,22,4,1.8)) + path("M2 17H22Q22 22 17 22H7Q2 22 2 17Z"),
  Fruit: cut("M12 22C5 22 -1 8 5 6Q8 4 12 7Q16 4 19 6C25 8 19 22 12 22Z" +
    "M5 11Q5 7 10 9L9 11 7 13Z") + quiet(path("M11 5Q12 0 19 1Q18 5 11 5Z")),
  Vegetables: turn(cut("M12 23L6 11Q6 6 12 6Q18 6 18 11Z" + slot(9,10,6,2.45)) +
    quiet(line("M8 3L12 6 16 3M12 6V1.8",2.6)),40),
  Cake: quiet(stack([6,12,18],x=>rect(x-1.5,1,3,6.5,1.4))) +
    cut(box(2,9,20,13,2.65) + "M4 13Q6 11 9 13T15 13Q18 11 20 13V16Q18 14 15 16T9 16Q6 14 4 16Z"),
  "Ice cream": path("M4 11C4 -2 20 -2 20 11Z") + quiet(path("M6 13H18L12 23Z")),
  Egg: cut("M12 1C22 1 26 23 12 23C-2 23 2 1 12 1Z"+ring(12,14,5.2)) + quiet(dot(12,14,3.3)),
  "Wheat free": quiet(path("M3 11Q10 13 12 20Q4 20 3 11Z M10 2Q17 1 16 9Z M17 9L22 5 20 14Z")) +
    line("M3 3L21 21M8 21L12 17",2.95),
  Groceries: path("M2 9H22L20 21Q20 22 18 22H6Q4 22 4 21Z") +
    quiet(path("M5 9L3 4 7 2 12 9Z M13 9C10 5 16 1 21 2L18 9Z")),
};
