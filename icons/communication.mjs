import { at, bars, box, circle, cut, dot, flip, line, path, pivot, plus, quiet, rect, ring, slot, stack, turn } from "./ink.mjs";

// A single folded sheet, a round message and a square discussion card have
// different outer edges, even where the same action appears in the corner.
const reply = path("M1.8 10L10 2.8Q11.5 1.5 11.5 4V8C19 8 23 13 22.5 21Q17.5 14 11.5 14V18Q11.5 20 10 19L1.8 12Q.6 11 1.8 10Z");
const message = "M1.5 10.5C1.5 -1 22.5 -1 22.5 10.5Q22.5 20 11 20L5 22Q3 22.5 4 20L5 17.5Q1.5 15 1.5 10.5Z";
const note = "M1.5 6Q1.5 3 4.5 3H19.5Q22.5 3 22.5 6V15Q22.5 18 19.5 18H11L5 22V18Q1.5 18 1.5 15Z";
const paper = path("M2 11L11 16Q12 17 13 16L22 11V19Q22 22 19 22H5Q2 22 2 19Z");
const arrow = path("M12 1L18 8H14V15H10V8H6Z");
const smallTalk = quiet(path("M1 9C1 0 16 0 17 8Q9 7 9 15L3 17 4 14Q1 12 1 9Z"));

export const Messaging = {
  Reply: reply,
  "Reply all": at(5.5,2.4,reply,.78) + quiet(line("M7 5L2 11 7 17",3.15)),
  "Forward message": flip(reply),
  Conversation: smallTalk + path("M10.5 15C10.5 7 23 7 23 15Q23 18 20.5 19.5L21.5 22.5 16 21Q10.5 21 10.5 15Z"),
  Thread: quiet(line("M5 7V15Q5 19 10 19",3.1)) + rect(1.5,2,19,8,2.7) +
    path("M10 15Q10 13 12 13H21Q23 13 23 15V18Q23 20 21 20H19V23L14 20H12Q10 20 10 18Z"),
  Typing: cut(message + stack([6.7,12,17.3], x=>ring(x,11,1.7))),
  "Voice message": cut(note + stack([4,9,14,7],(h,i)=>box(5+i*4,10.5-h*.38,2.5,h*.76,1.3))),
  "New message": smallTalk + plus(16.6,16.2,4.8,3.2),
  "Mark unread": quiet(path("M1 11C1 5 7 1 12 2Q10 10 16 12Q19 13 22 12Q21 20 10 20L4 22 5 17Q1 15 1 11Z")) +
    circle(18,5.9,4.7),
  Delivered: line("M2 12L6.5 17 14 8M11 15L13.5 17.5 22 8",2.85),
  "Read mail": paper + quiet(path("M2 8L10 2Q12 .5 14 2L22 8 12 14Z")),
  Mailbox: cut("M1 10Q1 5 7 5H13V8H18V5Q23 6 23 11V17H1Z" + box(4,8,6,6,1.3)) +
    quiet(rect(10,17,4,6,1) + path("M14 1H21V4H17V10H14Z")),
  Spam: quiet(path("M1 5H15L9.5 11Z M1 8L9.5 14 15 10V20H4Q1 20 1 17Z")) +
    rect(17.7,4,4,10.7,2) + dot(19.7,18.8,2.25),
  Mention: line("M16 8V13Q16 16.5 19 15Q22 14 21.5 10Q21 2 12 2A10 10 0 1 0 15.5 21.2",2.75) +
    cut(ring(12,12,5.4) + ring(12,12,2.6)),
  Hashtag: line("M10 3L6 21M18 3L14 21M3.5 8.5H22M2 15.5H20.5",3.1),
  Drafts: quiet(path("M1 9L9.7 15 13 13 10 21H4Q1 21 1 18Z M1 6H16L10 12Z")) +
    path("M13 17L20 5 23 7 16 19 12 21Z"),
  Newsletter: quiet(path("M2 12L12 18L22 12V20Q22 22 20 22H4Q2 22 2 20Z")) +
    line("M7 9L3 5M12 7V2M17 9L21 5",3.1),
  Outbox: arrow + quiet(path("M2 11H7V15H5V18H19V15H17V11H22V19Q22 22 19 22H5Q2 22 2 19Z")),
  Poll: cut(note + ring(6.7,8,1.4)+slot(10,6.7,9,2.6)+ring(6.7,13,1.4)+slot(10,11.7,6,2.6)),
  Feedback: cut(message + "M12 4L14.1 8.4 19 9 15.5 12.4 16.5 17 12 14.7 7.5 17 8.5 12.4 5 9 9.9 8.4Z"),
};

const handset = path("M2 7Q1 3 5 2L7 1.5Q9 1 10 4L11 7Q11.5 9 8 11Q9 14 13 16Q15 12 17 13L21 14.5Q23 15 22.5 17L21.8 20Q21 23 17 22Q5 19 2 7Z");
const hangUp = path("M1 18C1 7 23 7 23 18Q23 20 21 20L17 19Q15 19 15 17V15Q12 14 9 15V17Q9 19 7 19L3 20Q1 20 1 18Z");
const caller = quiet(at(.1,3.9,handset,.85));
const portrait = circle(8,7,4.8) + path("M1 20Q1 13 8 13Q15 13 15 20Q15 22 13 22H3Q1 22 1 20Z");
const head = (x,y) => ring(x,y,2.8) + `M${x-4.4} ${y+8}q0 -4.7 4.4 -4.7t4.4 4.7Z`;
const address = "M6 2H19Q22 2 22 5V19Q22 22 19 22H6Q3 22 3 19V5Q3 2 6 2Z";

const hand = path("M6 14V5Q7.5 2.4 9 5V11H10V2.8Q11.5 .2 13 2.8V11H14V4Q15.5 1.5 17 4V12H18V8Q19.5 5.5 21 8V15C21 23 11 26 6 20L1.5 14Q1 10 4 12Z");

export const Community = {
  Call: handset,
  "End call": at(0,-3,hangUp),
  "Incoming call": caller + line("M21 3L13 11V5M13 11H19",2.8),
  "Outgoing call": caller + line("M13 11L21 3V9M21 3H15",2.8),
  "Missed call": at(0,2,hangUp) + quiet(line("M20 3L15 8Q12 11 9 8L4 3M4 9V3H10",2.9)),
  Voicemail: cut(ring(6.5,12,5.5)+ring(6.5,12,2.6)+ring(17.5,12,5.5)+ring(17.5,12,2.6)) +
    rect(6,14.6,12,2.9,1),
  "Camera off": line("M3 3L21 21",3.1) + path("M3 7L16 20H5Q1 20 1 16V10Z M9 4H13Q16 4 16 7V9L23 5V17L17 13Z"),
  "Mic off": line("M3 3L21 21",3) + path("M8 3.5Q9.5 1 12 1Q17 1 17 6V12Z M2 10H5Q5 17 12 17L16 20H13.5V23H10V20Q2 18 2 10Z M19 9H22Q22 13 20 15L18 13Z"),
  "Share screen": quiet(path("M4 2H20Q23 2 23 5V16Q23 19 20 19H16V16H20V5H4V16H8V19H4Q1 19 1 16V5Q1 2 4 2Z")) +
    at(0,6,arrow),
  Contacts: cut(address + head(12.7,8.5)) + quiet(bars(1,6,[5,5,5],5,2.6)),
  "Contact card": cut(box(1,4,22,16,2.7)+head(8,9)+slot(14,8.5,6,2.4)+slot(14,13,4.5,2.4)),
  Invite: quiet(at(0,0,portrait,.93)) + plus(17.8,10,3.9,2.9),
  Assignee: quiet(at(0,0,portrait,.93)) + line("M13 11L16 14 22 7",2.9),
  Team: quiet(path("M1 16Q1 10 6 10Q8 10 7 12V15L5.5 17H1Z M23 16Q23 10 18 10Q16 10 17 12V15L18.5 17H23Z") +
    dot(5.4,5,3.5)+dot(18.6,5,3.5)) + at(6.1,5.8,portrait,.77),
  Organisation: quiet(rect(1,8,5,13,1.4)+rect(18,8,5,13,1.4)) +
    cut(box(7.8,2,8.4,19,1.5)+slot(10,5,4)+slot(10,10,4)+box(10.5,15,3,6,1)),
  Announcement: path("M2 8H7L18 2V19L7 14H2Q1 14 1 13V9Q1 8 2 8Z") +
    quiet(path("M4 14H9L11 22H6Z") + rect(20,7,3,7,1.5)),
  Notifications: quiet(line("M2 9Q2 5 5 3M22 9Q22 5 19 3",2.8)) +
    path("M4 17Q6 15 6 10A6 6 0 0 1 18 10Q18 15 20 17Q21 19 19 19H5Q3 19 4 17Z M9 20H15Q12 26 9 20Z"),
  "Do not disturb": cut(ring(12,12,10.5)+slot(5.2,10.25,13.6,3.5)),
  "Raise hand": hand,
  "Shared link": cut(ring(6,12,4.6)+ring(6,12,1.9)) + quiet(line("M9 10L17 5M9 14L17 19",3.3)) +
    dot(18,5,3.85) + dot(18,19,3.85),
};

// Faces share a footprint. Keep expression in the transparent openings so
// that the eyes and the mouth still read in a single strength of ink.
const eyes = ring(8.25,9,1.6)+ring(15.75,9,1.6);
const smile = "M5.5 13Q12 20 18.5 13Q18 19.5 12 19.5Q6 19.5 5.5 13Z";
const face = (mouth, gaze = eyes) => cut(ring(12,12,10.75) + gaze + mouth);
const thumb = quiet(rect(1,10,4.5,11.5,1.25)) +
  path("M7 10C10 7 11 6 12 2Q15 0 16 4Q16.5 6 15.5 9H20Q23 9 22.5 12L20.5 19Q20 22 17 22H11L7 20Z");
const diamond = path("M12 1Q13.4 9.5 22.5 12Q13.4 13.5 12 23Q10.5 13.5 1.5 12Q10.5 10 12 1Z");

export const Reactions = {
  Smile: face(smile),
  Neutral: face(slot(6.7,14,10.6,2.8)),
  Sad: face("M5.7 19Q12 7 18.3 19Q12 15 5.7 19Z"),
  Laugh: face("M5.7 12H18.3C17.5 21.5 6.5 21.5 5.7 12Z", "M4 10Q6 3 10 9L9 10Q6 8 4 10Z M14 9Q18 3 20 10Q18 8 15 10Z"),
  Surprised: face(ring(12,15.9,3.2)),
  Angry: face("M6 19Q12 9 18 19Q12 16 6 19Z", "M5 6L11 9V12L5 9Z M19 6L13 9V12L19 9Z"),
  "Thumbs up": thumb,
  "Thumbs down": turn(thumb,180),
  "Broken heart": path("M11.5 4C4 -3 -9 10 11 22L13 15 8 11Z M15 3Q23 1 23 9Q23 14 14 21L16 14 11.5 10Z"),
  Sparkles: at(0,5,diamond,.77) + quiet(at(13,-.5,diamond,.45)+at(15.5,12,diamond,.31)),
  Celebrate: cut("M2 20L7 6Q15 8 18 17L4 22Q1 23 2 20Z M5.2 12L7 10 14 17 11 18Z") +
    quiet(line("M12 5L13 2M19 12L22 11M16 8L21 3",2.6)),
  Gift: quiet(line("M12 8C1 6 7 -3 12 7C17 -3 23 6 12 8Z",2.5)) +
    stack([2,13.4],x=>rect(x,8,8.6,5,1.2)+rect(x+.6,14.5,7.4,7.5,1.4)),
  Trophy: path("M6 2H18V9Q18 14 14 15V18H18V22H6V18H10V15Q6 14 6 9Z") +
    quiet(line("M6 5H2Q2 12 8 12M18 5H22Q22 12 16 12",2.65)),
  Medal: quiet(path("M1 1H8L12 7 16 1H23L16 10H8Z")) +
    cut(ring(12,15.2,7.7) + "M8.8 13L12 11 14 11V19H11V14L8.8 15Z"),
  Crown: path("M2 6L8 10 12 3 16 10 22 6 20 17H4Z") + quiet(rect(4,18.5,16,3,1.5)),
  Sticker: path("M2 6Q2 2 6 2H18Q22 2 22 6V12H16Q12 12 12 16V22H6Q2 22 2 18Z") +
    quiet(path("M14 22V16Q14 14 16 14H22Z")),
  "Quality badge": cut("M12 1L15 4 19 3.5 20 7 23 9 22 12 23 15 20 17 19 21 15 20 12 23 9 20 5 21 4 17 1 15 2 12 1 9 4 7 5 3.5 9 4Z" +
    "M12 5L14 9.5 19 10 15 13.5 16 18 12 15.5 8 18 9 13.5 5 10 10 9.5Z"),
  "High five": at(-.5,7,flip(hand),.64) + quiet(at(9.5,7,hand,.64)) +
    line("M7 3L9 5M17 3L15 5",2.7),
  Confetti: stack([[6,5,30],[17,4,-30],[4,16,18],[11,18,40],[19,15,-52]],([x,y,a])=>
    pivot(x,y,a,rect(x-2,y-3.65,4,7.3,1.4))) +
    quiet(dot(11,11,2.2)+dot(20.5,21,1.75)),
  "Cheer on": quiet(line("M3 3L6 6M21 3L18 6M12 1.7V4.5",2.7)) +
    path("M12 22C-9 8 7 3 12 11C17 3 33 8 12 22Z"),
};
