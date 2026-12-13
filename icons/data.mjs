import { bars, box, circle, cut, dot, flip, line, path, quiet, rect, ring, slot, slats, stack, turn } from "./ink.mjs";

const trend = line("M2 18L9 11 13 15 22 5M15 5H22V12",3);
const wedge = path("M13 1.5Q22 2 22.5 11H13Z");
const buckets = (x,y,widths) => bars(x,y,widths,7,4.35);
const cell = (x,y) => rect(x,y,5.8,5.8,1.3);
const tiles = points => stack(points,([x,y])=>cell(1.5+7.6*x,1.5+7.6*y));
const focusCells = tiles([[0,0],[0,2],[1,1],[2,0],[2,1]]);
const cloud = stack([[4,6],[9,12],[5,18],[14,7],[16,16],[20,4],[21,11]],([x,y])=>dot(x,y,2.1));
const candle = (x,lo,hi,a,b) => quiet(line(`M${x} ${lo}V${hi}`,2.1)) + rect(x-2.6,a,5.2,b-a,1.3);
const sum = path("M5 2H21V7H17V5H8L15 12 8 19H17V17H21V22H4Q1.5 22 3 20L10 12 3 4Q2 2 5 2Z");

export const Charts = {
  "Trend up": trend,
  "Trend down": turn(flip(trend),180),
  "Line chart": line("M2 16L8 6 15 15 22 5",3.1) + quiet(rect(1,20,22,3,1.5)),
  "Bar chart": buckets(2,3,[14,20,9]),
  "Column chart": slats(2,22,[13,20,8],7.3,5.25),
  "Area chart": path("M1.5 16L7 7Q8 5 9 7L13 13 21 4Q22.5 2 22.5 5V19Q22.5 21 20.5 21H3.5Q1.5 21 1.5 19Z"),
  "Stacked chart": quiet(stack([4,2,8],(y,i)=>rect(2+i*7.5,y,5,[10,7,8][i],1))) +
    stack([16,11,18],(y,i)=>rect(2+i*7.5,y,5,22-y,1)),
  "Pie chart": path("M11 2A10 10 0 1 0 22 13H11Z") + quiet(wedge),
  "Donut chart": path("M11 1.5A10.6 10.6 0 1 0 22.5 13H17A5 5 0 1 1 11 7Z") +
    quiet(path("M13 1.5A10.6 10.6 0 0 1 22.5 11H17A5.1 5.1 0 0 0 13 7Z")),
  "Scatter plot": cloud + quiet(line("M2 22L22 16",2.7)),
  Heatmap: focusCells + quiet(tiles([[1,0],[0,1],[1,2],[2,2]])),
  Candlesticks: candle(4,6,21,10,18) + candle(12,2,17,5,12) + candle(20,4,22,9,15),
  "Box plot": quiet(line("M3 12H21M3 7V17M21 7V17",2.75)) + cut(box(6,4,12,16,1.5) + box(11,6.5,2.5,11,1)),
  "Bell curve": quiet(path("M2 18C8 18 8 6 12 6C16 6 16 18 22 18Z")) +
    line("M2 18C8 18 8 6 12 6C16 6 16 18 22 18",3.5),
  "Bubble chart": circle(8,8,6.45) + circle(17.8,17.8,4.95) + quiet(dot(19.6,5.6,3.05)+dot(6.2,19.2,3.3)),
  "Radar chart": quiet(line("M12 2L22 10 18 21H6L2 10Z",2.6)) +
    path("M12 6L18 11 13 14 8 19 7 11Z"),
  "Funnel chart": path("M1 3H23L20 8H4Z M5 10H19L16 15H8Z M9 17H15L13.5 22H10.5Z"),
  Treemap: rect(1.5,2,12,20,1.5) + rect(15,2,7.5,10,1.5) + quiet(rect(15,14,7.5,8,1.5)),
  "Waterfall chart": quiet(line("M4 14H10M10 9H15M15 5H21",2.6)) +
    path("M1 13H5V22H1Z M7 8H11V15H7Z M13 3H17V10H13Z M19 3H23V22H19Z"),
  "Comparison": quiet(rect(10.7,1,2.6,22,1.3)) + bars(1,3,[8,5,8],7.5,3.5) +
    bars(15,3,[5,8,5],7.5,3.5),
};

const tableTop = rect(2,2,20,5,1.4);
const row = (y,w) => rect(2,y,6,5.5,1.4) + rect(10,y,w,5.5,1.4);
const sort = bars(1.5,4,[11.5,8,5],6.45,3.4);
const sheet = quiet(cut(box(1.5,1.5,16.5,16.5,2.6)+slot(4,5,11.5)+slot(4,10,6)));
const diagram = (x,y) => rect(x,y,9,7,1.6);

export const Data = {
  Table: tableTop + quiet(row(9,12) + row(16.5,12)),
  "Freeze row": tableTop + line("M2 10H22",2.5) + quiet(row(14,12)),
  "Merge cells": quiet(rect(1,3,22,3.3,1)+rect(1,17.7,22,3.3,1)) +
    path("M1 10H6V7L11 12 6 17V14H1Z M23 10H18V7L13 12 18 17V14H23Z"),
  "Pivot table": quiet(tableTop + rect(2,8.5,5,13.5,1.4)) +
    line("M11 12H16Q20 12 20 16V21M16.5 17.5L20 21 22.5 18",2.7),
  "Sort ascending": quiet(sort) + line("M17.5 21V3L13 8M17.5 3L22 8",3),
  "Sort descending": quiet(sort) + line("M17.5 3V21L13 16M17.5 21L22 16",3),
  "Clear filters": quiet(path("M1 3H21L12 12V18L8 22V12Z")) + line("M15 15L22 22M15 22L22 15",2.75),
  "Group by": quiet(path("M2 2H5V7H9V10H2Z M2 13H5V18H9V21H2Z")) +
    rect(10,2,12,8.5,2) + rect(10,13,12,8.5,2),
  "Filter rules": quiet(bars(9,3,[13,10,13],7.4,3)) +
    dot(4,4.5,2.4) + cut(ring(4,12,3.2)+ring(4,12,1.5)) + dot(4,19.3,2.4),
  "Data source": quiet(path("M1 5C1 0 17 0 17 5S1 10 1 5Z M1 9Q6 12 14 10L8 15V20Q1 19 1 16Z")) +
    cut(ring(16.5,16.5,6)+ring(16.5,16.5,2.8)),
  "Data import": sheet + line("M21 21L11 11H18M11 11V18",3.1),
  "Data export": sheet + line("M12 12L21 21V15M21 21H15",3.1),
  "Flow chart": quiet(line("M5 7V12H19V19",2.65)) + diagram(1,1) + diagram(14,16) +
    path("M12 7L17 12 12 17 7 12Z"),
  "Decision tree": path("M1 12L7 5 13 12 7 19Z") + quiet(line("M9 12H15V5H20M15 12V19H20",2.7)) +
    dot(20,5,3.05) + dot(20,19,3.05),
  Sum: sum,
  Average: cut(ring(12,12,8.8)+ring(12,12,5.5)) + line("M3 21L21 3",3),
  Percent: cut(ring(6.3,6.3,5.1)+ring(6.3,6.3,2.35)+ring(17.7,17.7,5.1)+ring(17.7,17.7,2.35)) +
    line("M5 20L19 4",2.85),
  "Data range": quiet(line("M3 12H21",2.7)) + line("M6 4H2.5V20H6M18 4H21.5V20H18",3) + circle(12,12,3.4),
  "Forecast": line("M2 18L8 10 12 13",3.4) + quiet(line("M15 10L21 4M15 15L21 18",2.9)),
  "Report": cut("M3 5Q3 2 6 2H14L21 9V19Q21 22 18 22H6Q3 22 3 19Z" + slot(6,6,7,2.6) +
    stack([4,8,6],(h,i)=>box(6+i*4.7,19-h,2.65,h,.7))),
};
