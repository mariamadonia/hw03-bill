// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;

// work out each share here
const eachShare = bill / friends;
const eachShareInt = parseInt(eachShare);
console.log (eachShareInt);
const friendsRemainder = friends % 2;
const isEven = friendsRemainder === 0;
console.log (isEven);
const walletCheck = wallet >= eachShare && bill > 0;
console.log (walletCheck);

// It prints NaN, because we passed a string to a Number() function. 
console.log (Number("ten"));

