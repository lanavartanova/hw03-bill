//bill.js - splitting the bill between friends
const billText = "52";
const friends = 3;
const wallet = 20;

const bill = Number(billText);
console.log("bill:", bill);
const leftover = bill % friends; 
console.log("leftover:", leftover);

//now calculating every persons share number
const share = (bill - leftover) / friends;
console.log("share:", share);

if (friends % 2 === 0) {console.log("number of people is even!");}
else {console.log("the number of people is odd:^)");}

if (bill > 0 && wallet >= share) {console.log("the bill is greater than 0 and yayy you have enough money!");}
else {console.log("payment problem");}

if (friends >= 3) {console.log("everyone is here, you can go eat");}
else {console.log("someone is missing, lets wait");}

console.log(Number("ten"));
//NaN-ს ბეჭდავს,რადგან "ten" ციფრი არაა, ასოებია
//(ვიცი რო if/else არ გვისწავლია ჯერ, ინტერნეტიდან ვიცი ეს ფუნქცია და გამოვიყენე ბარემ;3)