//friends splitting a bill
/*
We need:
number of frineds
total bill amount
amout each friend should pay
how much left unpaid
wallet

მოვიდა ანგარიშის თანხა
    ეს თანხა უნდა გავყო მეგობრების რაოდენობაზე
    გავიგო, რამდენი რჩება ნაშთად
*/

//five friends split the bill
const billText = "137";
const friendsNumber = 5;
const billAmmount = Number(billText);
const paidPerFriend = parseInt(billAmmount / friendsNumber);
const unpaidAmmount = billAmmount % friendsNumber;
console.log(`Each friend pays: ${paidPerFriend} GEL`);
console.log(`Still to be paid: ${unpaidAmmount} GEL`);
console.log(`Number of friends is odd: ${(friendsNumber % 2) === 0}`);
//checking wallet
const wallet = 500;
console.log(`Can friends pay? - ${wallet > billAmmount && billAmmount > 0} `);

//prints NaN
console.log(Number("ten")); 
