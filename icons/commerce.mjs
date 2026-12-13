import { at, bars, box, cut, dot, line, path, quiet, rect, ring, slot, stack } from "./ink.mjs";

const handle = quiet(line("M7 9V6A5 4 0 0 1 17 6V9",3.2));
const bag = "M3 7H21L22.5 20Q22.5 22 20 22H4Q1.5 22 1.5 20Z";
const storefront = path("M1 10L4 2H20L23 10Q22 14 17 11Q12 15 7 11Q1 14 1 10Z");
const slip = "M3 2H21V22L18 20 15 22 12 20 9 22 6 20 3 22Z";
const voucher = "M3 4H21Q23 4 23 6V9A3 3 0 1 0 23 15V18Q23 20 21 20H3Q1 20 1 18V15A3 3 0 1 0 1 9V6Q1 4 3 4Z";
const tape = cut(box(2,5,20,16,2.35)+box(9.7,5,4.6,7,.7));
const card = box(1,4,22,16,2.8);
const corner = quiet(path("M1 5Q1 2 4 2H15L19 7H1Z M1 9H10V18H1Z"));
const scale = line("M12 3V21M4 6H20M7 21H17",2.85);

export const Commerce = {
  "Shopping bag": handle + cut(bag + ring(7,10,1.35)+ring(17,10,1.35)),
  Basket: quiet(line("M4 10L9 3M20 10L15 3",3.05)) +
    cut("M1 9H23L20 19Q20 22 17 22H7Q4 22 4 19Z" + stack([7,12,17],x=>box(x-1.2,12,2.4,6,1.2))),
  Store: storefront + quiet(path("M3 12H7V19H13V14H18V22H3Z M18 12H21V22H18Z")),
  Receipt: cut(slip+slot(6,5.5,12,2.35)+slot(6,10,7.5,2.35)+slot(6,14.5,12,2.35)),
  Coupon: cut(voucher+ring(8.25,9,1.8)+ring(15.75,15.25,1.8)+"M8 16L14.5 6.7 16.5 8 10 17.3Z"),
  "Gift card": cut(card + box(8.5,10,3,10,0) + box(1,10,22,2.6,0) + ring(7,7.7,2.1)+ring(13,7.7,2.1)),
  "Wish list": path("M6 12C-5 4 4 -.5 6 5C11 -.5 17 5 6 12Z") +
    bars(2,14,[20,15],5,3) + quiet(bars(15,4,[7,7],5,2.9)),
  "Order placed": quiet(path("M3 6H20V10H8V21H2Z") + line("M7 7V6Q7 1 12 2Q16 2 16 6",2.6)) +
    line("M11 16L15 20 22 12",3),
  Shipping: tape + quiet(rect(2,2,20,2.5,1.25)),
  "Track parcel": corner + cut("M11 14A6 6 0 0 1 23 14Q23 18 17 23Q11 18 11 14Z" + ring(17,14,2.4)),
  "Return parcel": quiet(cut(box(2,12,20,10,1.7)+box(10,12,4,5,.6))) +
    line("M8 2L3 6 8 10M5 6H15Q20 6 20 10",2.8),
  "Pickup point": quiet(path("M1 5L12 1 23 5V9H1Z M3 10H6V22H3Z M18 10H21V22H18Z")) +
    cut(box(7.5,12,9,10,1.3)+box(11,12,2,4,.5)),
  Inventory: quiet(rect(1.5,2,21,3,1)) +
    cut(box(2.5,7,19,15,2.4) + slot(6,10,12,2.6) + box(5.5,15,5,4,.65)+box(13.5,15,5,4,.65)),
  "Sold out": handle + quiet(path("M2 10L14 22H3Q1 22 1 20Z M12 7H21L22 17Z")) +
    line("M2 2L22 22",3.2),
  Sizes: path("M5 2H19L23 8 20 12 18 10V14H6V10L4 12 1 8Z") +
    line("M4 19H20M6.5 16.5L4 19 6.5 21.5M17.5 16.5L20 19 17.5 21.5",2.55),
  Hanger: line("M9 6Q9 2 12 2Q18 3 12 8V10L2 17Q1 19 4 19H20Q23 19 22 17L12 10",2.8),
  "Compare products": scale + quiet(path("M1 15L5 7 9 15Q5 20 1 15Z M15 15L19 7 23 15Q19 20 15 15Z")),
  "Point of sale": cut(box(3,6,18,16,2.5)+slot(5.5,9,13,2.5)+stack([7,12,17],x=>ring(x,16,1.55))) +
    quiet(path("M7 6V1L10 2 12 1 15 2 17 1V6Z")),
};

const bill = cut(box(1,5,22,14,2.3) + ring(12,12,4.5) + ring(4.5,12,1.2) + ring(19.5,12,1.2));
const pile = path("M1 7C1 2 14 2 14 7S1 12 1 7Z M1 10Q6 13.5 13 11V14Q1 18 1 12Z M1 15Q6 18 12 16V20Q1 22 1 17Z");
const bank = path("M1 8L12 1 23 8H1Z M2 19H22V22H2Z");
const amount = cut(ring(12,12,10.65) + ring(12,12,7.8));

export const Finance = {
  Wallet: cut("M2 7Q2 5 5 5H20Q22 5 22 7V19Q22 22 19 22H5Q2 22 2 19Z" + box(13,10,9,7,2)) +
    dot(16.5,13.5,1.65) + quiet(path("M2 7Q2 4 5 3L17 1V5Z")),
  "Payment card": cut(card + box(1,8,22,3,0) + slot(4,14,7,2.8)),
  Cash: bill + dot(12,12,2.15),
  Coins: quiet(pile) + cut(ring(16.5,14.5,7)+ring(16.5,14.5,3.6)),
  Savings: cut("M4 8Q7 4 15 6L19 3V8L21 11H23V16H20L18 19V22H14V20H8V22H4V18Q-1 14 4 8Z" +
    ring(16.7,11.5,1.45) + slot(6,8.5,6.5,2.5)) + quiet(dot(9,3.4,2.7)),
  Bank: bank + rect(3,10,3.5,7,1.2) + rect(17.5,10,3.5,7,1.2) +
    quiet(cut(ring(12,13.5,4.5)+ring(12,13.5,2))),
  Invoice: cut("M3 2H14L21 9V22H3Z" + slot(6,6,6,2.25)+slot(6,11,6,2.4) + slot(6,16,4,2.4) + ring(16,14.75,3.4)),
  "Split bill": cut("M1 5H10V21H1Z M14 5H23V21H14Z"+slot(3,8,5,2.5)+slot(16,8,5,2.5)+ring(5.5,16,2.3)+ring(18.5,16,2.3)) +
    quiet(line("M12 1.5V22.5",1.45)),
  "Recurring payment": line("M3 11A9 9 0 0 1 19 6L21 8M21 3V8H16M21 13A9 9 0 0 1 5 18L3 16M3 21V16H8",2.7) +
    quiet(dot(12,12,4.7)),
  "Money transfer": quiet(rect(8,1,8,4,1) + rect(8,19,8,4,1)) +
    line("M2 8H21L17 4M22 16H3L7 20",2.8),
  "Account balance": cut(box(2,2,20,13,2.8)+ring(12,8.5,4.1)+ring(5.5,8.5,1.3)+ring(18.5,8.5,1.3)) +
    quiet(rect(2,17,20,2.5,1.25)+rect(2,21,14,2,1)),
  "Exchange rate": cut(ring(6,7,5.2)+ring(6,7,2.4)+ring(18,17,5.2)+ring(18,17,2.4)) +
    line("M14 5H21L18 2M10 19H3L6 22",2.7),
  Budget: amount + path("M5 12H12V5A7 7 0 1 1 5 12Z"),
  Refund: quiet(at(1.4,6.5,bill,.86)) + line("M9 2L3 6 9 10M5 6H17Q22 6 22 10",2.7),
  "Card reader": cut(box(1,3,22,13,2.5)+slot(4,8,16,3)) +
    quiet(path("M5 12H19V21H5Z M7 17V19H12V17Z")),
  "Contactless payment": stack([3,8,13,18],(x,i)=>line(`M${x} ${9-2*i}Q${x+2.2+i*1.6} 12 ${x} ${15+2*i}`,2.8)),
};
