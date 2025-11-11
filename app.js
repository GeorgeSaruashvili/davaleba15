//primitive types//

const nameOfTheGame = "black myth wukong";
console.log(nameOfTheGame);

const priceOfTheGame = 70;
let discount = 10;
let totalprice = priceOfTheGame - discount;
console.log(totalprice);

let isGOTY = false;
console.log(isGOTY);

let gameSize = undefined;
console.log(gameSize);

let awwards = null;
console.log(awwards);

//concatenation//

const userName = "giorgi";
let dayOfTheWeek = "monday";
let favoriteActivity = "playing video games";

let aboutMe =
  "Hi, my name is " +
  userName +
  "! Today is " +
  dayOfTheWeek +
  ", a perfect day for " +
  favoriteActivity;
console.log(aboutMe);

let me = `Hi, my name is ${userName}! Today is ${dayOfTheWeek}, a perfect day for ${favoriteActivity}`;
console.log(me);
