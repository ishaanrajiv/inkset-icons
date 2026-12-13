import { at, bars, box, circle, cross, cut, dot, flip, line, path, quiet, rect, ring, slot, stack, turn } from "./ink.mjs";

const cap = line("M3 19L9 4 15 19M5.4 14H12.6",3.25);
const rule = rect(2,19.3,20,3.4,1.4);
const x = line("M3 9L12 20M3 20L12 9",3.5);
const two = path("M13 5Q14 1 18 1C24 1 23 7 18 9H22V11.5H13V9C24 .3 16 2 16 5Z");
const indexBars = quiet(bars(2,2,[20,11,11,20],5.8,2.85));
const indent = path("M1 7L8.5 12 1 17Z");
const pilcrow = path("M12 3V21H9V14C0 14 0 3 9 3Z M14 3H20V6H17V21H14Z");

export const Typesetting = {
  "Heading": line("M3.5 4V20M14 4V20M3.5 12H14",3.4) +
    quiet(line("M18 13L21 11V20",2.65)),
  "Body text": rect(2,3,5.5,7,1.2) + bars(10,3,[12,9],4.5,2.5) +
    bars(2,12.5,[20,14],5.4,2.7),
  "Text colour": at(4.3,-1.25,cap,.86) + quiet(rule),
  "Change case": at(-.3,.4,cap,.93) +
    cut(ring(18.6,15.5,4.35) + ring(18.6,15.5,1.85)) + rect(20.5,11,2.4,9,1),
  "Small caps": at(-.4,1.1,cap,.92) + at(11.7,7.6,cap,.61),
  Superscript: x + two,
  Subscript: at(0,-5,x) + at(0,10.5,two),
  Ligature: line("M14 4C9 1 6 4 6 8V21M2 10H17V21M14 21H21",3.1) + dot(17.2,4.5,2.1),
  Kerning: line("M2 12L6.5 2 11 12M4 9H9M13 2L17 12 21 2",2.85) +
    line("M3 19H21M5.5 16.5L3 19 5.5 21.5M18.5 16.5L21 19 18.5 21.5",2.5),
  Baseline: quiet(rule) + at(2,-1.5,cap,.9) + path("M18 2L22 7H19V15H22L18 19 14 15H17V7H14Z"),
  "Clear formatting": quiet(line("M3 4H19M13 4L7 20",3.3)) + cross(17.8,17.6,3.4,2.7),
  Indent: flip(indexBars) + indent,
  Outdent: flip(indexBars) + path("M8.5 7L1 12 8.5 17Z"),
  "Line break": line("M3 13H15Q21 13 21 7V4M8 8L3 13 8 18",3.35),
  "Page break": quiet(path("M3 9V4Q3 2 5 2H19Q21 2 21 4V9H18V5H6V9Z M3 15V20Q3 22 5 22H19Q21 22 21 20V15H18V19H6V15Z")) +
    stack([1,9,17],v=>rect(v,10.5,6,3,1)),
  "Horizontal rule": rect(1,10,22,4,1.8) + quiet(rect(6,4,12,2.6,1.3) + rect(6,17.4,12,2.6,1.3)),
  "Spell check": at(-.25,-.5,cap,.87) + line("M10 18L14 21 22 11",2.8),
  "Text direction": at(0,-.25,pilcrow,.72) + line("M3 18H21M17 14L21 18 17 22",2.8),
  "Find and replace": cut(ring(8,8,6.9)+ring(8,8,3.75)) + line("M12 12L15 15",3) +
    quiet(line("M4 17V21H13M17 3H21V11M18 8L21 11 22.7 8",2.3)),
  "Remove link": line("M4 12L2.8 14Q.5 18 5 21Q8 23 11 19M13 5Q18 0 21 4Q24 7 20 11M3 3L21 21",3),
};

// The heavy member is the item being placed. A reference edge or plane may
// recede as long as the direction is still clear in the flattened shape.
const layers = path("M2 8L12 2 22 8 12 14Z");
const pane = cut(box(2,2,14.5,14.5,2.5) + box(5,5,8.5,8.5,.75));
const frame = quiet(cut(box(1,1,22,22,3.5)+box(3.7,3.7,16.6,16.6,1.4)));
const ruler = cut(box(1,7,22,10,1.6) + stack([4,9.3,14.6,19.5],(v,i)=>box(v-1,9,2,i%2?3:5,1)));
const anchor = (x,y)=>rect(x-2.8,y-2.8,5.6,5.6,1.2);
const panes = rect(2,2,8,8,1.8) + dot(18,18,4.45);

export const Layout = {
  Layers: layers + quiet(line("M2 13L12 18 22 13M2 18L12 22 22 18",2.35)),
  "Bring forward": rect(2,2,14.5,14.5,2.5) + quiet(path("M18 8H22V19Q22 22 19 22H8V18H18Z")),
  "Send backward": quiet(rect(8,8,14,14,2.5)) + path("M2 4Q2 2 4 2H14Q16 2 16 4V6H6V16H4Q2 16 2 14Z"),
  "Group objects": frame + rect(5.5,5.5,7,7,1.5) + dot(15.1,15.1,3.4),
  Ungroup: panes + quiet(line("M14 3H21V10M3 14V21H10",2.7)),
  "Align top": quiet(rect(2,2,20,3.2,1.1)) + rect(5,7,5.6,15,1.6) + rect(13.4,7,5.6,9,1.6),
  "Align middle": quiet(rect(2,10.5,20,3,1.5)) + rect(5,2,5.5,20,1.5) + rect(13.5,6,5.5,12,1.5),
  "Align bottom": quiet(rect(2,18.8,20,3.2,1.1)) + rect(5,3,5.6,14,1.6) + rect(13.4,8,5.6,9,1.6),
  "Distribute horizontally": quiet(rect(1,3,2.75,18,1.3)+rect(20.25,3,2.75,18,1.3)) +
    rect(6.2,4,4.7,16,1.2)+rect(13.1,4,4.7,16,1.2),
  "Distribute vertically": quiet(rect(3,1,18,2.75,1.3) + rect(3,20.25,18,2.75,1.3)) +
    rect(4,6.2,16,4.7,1.2) + rect(4,13.1,16,4.7,1.2),
  "Ruler": turn(ruler,-42),
  "Guides": quiet(line("M7 2V22M2 7H22",2.8)) + rect(10,10,11,11,2.5),
  "Snap": turn(path("M3 8H9V13A3 3 0 0 0 15 13V8H21V13A9 9 0 0 1 3 13Z") +
    quiet(rect(3,3.75,6,2.85,1) + rect(15,3.75,6,2.85,1)),32),
  "Artboard": cut(box(5,5,14,14,1.5) + box(8,8,8,8,.7)) +
    quiet(line("M2 6H6V2M18 2V6H22M18 22V18H22M2 18H6V22",2.6)),
  "Auto layout": rect(1,4,4.5,16,1.5) + rect(18.5,4,4.5,16,1.5) +
    quiet(path("M6.5 12L11 8V10.5H13V8L17.5 12 13 16V13.5H11V16Z")),
  "Resize": quiet(pane) + line("M12 21H21V12M12 12L21 21",2.95),
  "Transform": quiet(line("M4 4H20V20H4Z",2.65)) + stack([4,20],x=>anchor(x,4)+anchor(x,20)),
  "Columns": cut(box(2,2.5,20,19,2.5) + box(5,5.5,5.7,13,.65) + box(13.3,5.5,5.7,13,.65)),
  "Rows": cut(box(2,2.5,20,19,2.5) + box(5,5.5,14,5.25,.65) + box(5,13.25,14,5.25,.65)),
  "Masonry": rect(1,2,6,12,1.1) + rect(1,16,6,6,1.1) + rect(9,2,6,6,1.1) +
    rect(9,10,6,12,1.1) + rect(17,2,6,10,1.1) + rect(17,14,6,8,1.1),
};

const inkDrop = path("M12 1Q20 10 20 15A8 8 0 1 1 4 15Q4 10 12 1Z");
const both = "M2 4Q2 2 4 2H13Q15 2 15 4V9H20Q22 9 22 11V20Q22 22 20 22H11Q9 22 9 20V15H4Q2 15 2 13Z";
const handles = quiet(line("M3 9H21",2.3) + dot(3,9,2.25)+dot(21,9,2.25));

export const Illustration = {
  "Paint brush": turn(quiet(path("M10 13L9 5Q9 1 12 1Q15 1 15 5L14 13Z")) +
    path("M10 14Q18 13 16 22Q12 20 6 22Q9 18 10 14Z"),38),
  "Paint roller": rect(1.5,2,16,8,2.3) + quiet(line("M21 6V12L10 15V17",2.8)) + rect(7.6,15,4.8,8,2.35),
  Fill: turn(cut("M3 5H17V18Q17 20 15 20H5Q3 20 3 18Z M6 8H14V12L6 16Z") +
    line("M10 2V8",3.25),-42) + quiet(at(15.5,13,inkDrop,.36)),
  Eyedropper: turn(cut("M8 8H16V17L12 22 8 17Z M10.7 10H13.3V16L12 18 10.7 16Z") +
    line("M6 8H18",2.7) + circle(12,4.75,4.15),45),
  Eraser: cut("M2 13L13 2Q14 1 16 2L22 8Q23 9 22 10L11 21H8L2 15Q1 14 2 13Z M5 14L9.5 18.5 13 15 8.5 10.5Z") +
    quiet(rect(14.5,18.5,8,3,1.5)),
  "Stroke width": path("M2 6.5Q2 5.5 4 5.5L20 3Q22 3 22 6V7Q22 10 20 10L4 8Q2 8 2 6.5Z") +
    bars(2,13,[20,20],5,2.9),
  Opacity: rect(2,2,10,10,1.4) + rect(12,12,10,10,1.4) +
    quiet(rect(12,2,10,10,1.4) + rect(2,12,10,10,1.4)),
  Gradient: path("M2 5Q2 2 5 2H8V22H5Q2 22 2 19Z M14 2H19Q22 2 22 5V19Q22 22 19 22H14V19.5H19.5V4.5H14Z") +
    quiet(rect(8,2,6,20,0)),
  Swatches: cut(box(2,1.5,8.5,21,2.4)+ring(6.25,18.2,1.65)) +
    quiet(path("M12 11L18 5 23 10 12 20Z M12 22L19 15H22V22Z")),
  "Vector path": handles + line("M3 20Q3 9 12 9Q21 9 21 20",3) + anchor(12,9),
  "Freehand": line("M2 17C6 4 14 -1 10 11S9 24 14 15S17 18 22 11",3.25),
  Lasso: line("M7 15C-1 11 1 3 11 3S27 10 17 14Q9 17 8 13Q6 10 11 10Q17 11 13 17L10 21",2.65),
  Shapes: rect(2,3,9.3,9.3,1.7) + dot(17.6,7.7,5) + quiet(path("M1 22L7 13 13 22Z M13 17L18 13 23 17 18 22Z")),
  Union: path(both),
  Subtract: path("M2 2H15V7H7V15H2Z") + quiet(cut(box(9,9,13,13,1.6)+slot(11.5,14,8,3))),
  Intersect: quiet(path("M2 4Q2 2 4 2H13Q15 2 15 4V7H7V15H4Q2 15 2 13Z M17 9H20Q22 9 22 11V20Q22 22 20 22H11Q9 22 9 20V17H17Z")) +
    rect(8.7,8.7,6.6,6.6,1.25),
  "Exclude overlap": cut(both + box(9,9,6,6,.25)),
  "Corner radius": line("M3 21V12Q3 3 12 3H21",3.65) + quiet(anchor(13,13) + line("M13 15V21M15 13H21",2.55)),
  "Stroke style": line("M3 4H21M3 12H9M15 12H21",3.5) + stack([3,9,15,21],cx=>dot(cx,20,1.9)),
  Pattern: stack([4,12,20],x=>dot(x,5,2.5)+dot(x,19,2.5))+dot(8,12,2.5)+dot(16,12,2.5),
};
