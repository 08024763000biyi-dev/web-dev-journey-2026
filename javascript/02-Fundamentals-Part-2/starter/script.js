"use strict";

let hasDriversLicense;
const passTest = true;

if (passTest) hasDriversLicense = true;
if (hasDriversLicense) console.log(`I can drive`);

// const interface = "audio"
// const private = 534;
// const if = 17;

// Functions
function logger() {
  console.log(`My name is Israel`);
}

// calling / running / invoking function
logger();
logger();
logger();

function fruitProcessor(apples, oranges) {
  const juice = `Juice with ${apples} apples and ${oranges} oranges`;
  return juice;
}

const appleJuice = fruitProcessor(5, 0);
console.log(appleJuice);

const appleOrangeJuice = fruitProcessor(2, 4);
console.log(appleOrangeJuice);

// Function declaration vs expressions

// Function declaration
{
  function calcAge1(birthYear) {
    return 2026 - birthYear;
  }
  const age1 = calcAge1(2009);

  // Function expression

  const calcAge2 = function (birthYear) {
    return 2026 - birthYear;
  };
  const age2 = calcAge2(2009);

  console.log(age1, age2);
}

// Arrow functions
{
  const calcAge3 = (birthYear) => 2026 - birthYear;
  const age3 = calcAge3(2009);
  console.log(age3);

  const yearsUntilRetirement = (birthYear, firstName) => {
    const age = 2026 - birthYear;
    const retirement = 65 - age;
    // return retirement;
    return `${firstName} retires in ${retirement} years`;
  };

  console.log(yearsUntilRetirement(2009, "Israel"));
  console.log(yearsUntilRetirement(1976, "Titi"));
}

// Function calling other functions
function cutFruitPieces(fruit) {
  return fruit * 4;
}

function fruitProcessor(apples, oranges) {
  const applePieces = cutFruitPieces(apples);
  const orangePieces = cutFruitPieces(oranges);

  const juice = `Juice with ${applePieces} pieces of apple  and ${orangePieces} pieces of orange`;
  return juice;
}
console.log(fruitProcessor(2, 3));

function calcAge3(year) {
  return 2026 - year;
}

function yearsUntilRetirement(birthYear, firstName) {
  const age = calcAge3(birthYear);
  const retirement = 65 - age;

  if (retirement > 1) {
    return `${firstName} retires in ${retirement} years`;
  } else {
    return `retired`;
  }
}
console.log(yearsUntilRetirement(2009, "Israel"));
console.log(yearsUntilRetirement(1976, "Titi"));

// CHALLENGE #1:

// Back to the two gymnastics teams, the Dolphins and the Koalas! There is a new gymnastics discipline, which works differently.

// Each team competes 3 times, and then the average of the 3 scores is calculated (so one average score per team).

// A team only wins if it has at least double the average score of the other team. Otherwise, no team wins!

// Your tasks:

// Create an arrow function calcAverage to calculate the average of 3 scores. This function should have three parameters and return a single number (the average score).

// Create two new variables — scoreDolphins and scoreKoalas, and assign the value returned from the calcAverage function to them (you will need to call this function, and pass scores as arguments).

// Create a function checkWinner that takes the average score of each team as parameters (avgDolphins and avgKoalas), and then logs the winner to the console, together with the victory points, according to the rule above. Example: Koalas win (30 vs. 13) (use avgDolphins and avgKoalas instead of hard-coded values).

// Use the checkWinner function to determine the winner for both DATA 1 and DATA 2.

// Ignore draws this time. Instead, log No team wins... to the console if there is no winner.

// TEST DATA 1: Dolphins scored 44, 23, and 71. Koalas scored 65, 54, and 49.

// TEST DATA 2: Dolphins scored 85, 54, and 41. Koalas scored 23, 34, and 27.

const calcAverage = (firstScore, secondScore, thirdScore) => (firstScore + secondScore + thirdScore) / 3;

let scoreDolphins = calcAverage(44, 23, 71);
let scoreKoalas = calcAverage(65, 54, 49);

console.log(scoreDolphins, scoreKoalas);

// let scoreDolphins = calcAverage(85, 54, 41);
// let scoreKoalas = calcAverage(23, 34, 27)
// console.log(scoreDolphins, scoreKoalas)

function checkWinner(avgDolphins, avgKoalas) {
  if (avgDolphins > avgKoalas) {
    return `Dolphines win (${avgDolphins} vs. ${avgKoalas})`;
  } else if (avgDolphins < avgKoalas) {
    return `Koalas win (${avgKoalas} vs. ${avgDolphins})`;
  } else if (avgDolphins === avgKoalas) {
    return `A draw (${avgDolphins} = ${avgKoalas})`;
  } else {
    return `No team wins...`;
  }
}

console.log(checkWinner(scoreDolphins, scoreKoalas));

// Arrays
{
  const friend1 = "Obj";
  const friend2 = "Bukkyie";
  const friend3 = "Dot";

  const friends = ["obj", "Bukkyie", "Dot"];
  console.log(friends);

  const y = new Array(1991, 1984, 2008, 2020);
  console.log(y);

  console.log(friends[0]);
  console.log(friends[2]);

  console.log(friends.length);
  console.log(friends[friends.length - 1]);

  friends[2] = "JJ";
  console.log(friends);
  // friends = ["Jasmine", "Mercy"]

  const firstName = "Israel";
  const israel = [firstName, "Olubiyi", 2026 - 2009, "freelancer", friends];
  console.log(israel);
  console.log(israel.length);
  console.log(israel[israel.length - 1]);
}

// Exercise
const calcAge = function (birthYear) {
  return 2026 - birthYear;
};

const years = [1990, 1967, 2002, 2009, 2010];

const age1 = calcAge(years[0]);
const age2 = calcAge(years[1]);
const age3 = calcAge(years[years.length - 1]);

console.log(age1, age2, age3);

const ages = [calcAge(years[0]), calcAge(years[1]), calcAge(years[years.length - 1])];
console.log(ages);

// Basic array operations (Methods)
// Add elements:
// push
const gFriends = ["obj", "Bukkyie", "Dot"];
const newLength = gFriends.push("JJ");
console.log(gFriends);
console.log(newLength);

// unshift
gFriends.unshift("Khady");
console.log(gFriends);

// Remove elements:
const popped = gFriends.pop();
console.log(popped);
console.log(gFriends);

const shifted = gFriends.shift();
console.log(shifted);
console.log(gFriends);

console.log(gFriends.indexOf("Dot"));
console.log(gFriends.indexOf("JJ"));

gFriends.push(17);
console.log(gFriends.includes("Dot"));
console.log(gFriends.includes("JJ"));
console.log(gFriends.includes(17));

if (gFriends.includes("St")) {
  console.log(`You have a friend called Khady`);
} else {
  console.log(`You don't have a friend called St`);
}

// CHALLENGE #2
// Steven wants you to improve his tip calculator, using the same rules as before — tip 15% of the bill if the bill value is between 50 and 300, and if the value is different, the tip is 20%.

// Your tasks:

// Write a function calcTip that takes any bill value as an input and returns the corresponding tip, calculated based on the rules above (you can check out the code from the first tip calculator challenge if you need to). Use the function type you like the most. Test the function using a bill value of 100.

// And now let's use arrays! So, create an array called bills containing the test data below.

// Create an array called tips containing the tip value for each bill, calculated from the function you created before.

// BONUS: Create an array totals containing the total values, so the bill + tip.

// TEST DATA: 125, 555, and 44.

function calcTip(billValue) {
  if (billValue >= 50 && billValue <= 300) {
    return (15 / 100) * billValue;
  } else if (billValue < 50) {
    return 0;
  } else {
    return (20 / 100) * billValue;
  }
}

const bills = [125, 555, 44];
const tips = [calcTip(bills[0]), calcTip(bills[1]), calcTip(bills[2])];
const totals = [bills[0] + tips[0], bills[1] + tips[1], bills[2] + tips[2]];

console.log(tips);
console.log(totals);

// Intro to Objects - Key-value pairs
{
  const israelArray = ["Israel", "Olubiyi", 2026 - 2009, "Freelancer", ["Obj", "Bukkyie", "Dot"]];
  console.log(israelArray);

  const israel = {
    firstName: "Israel",
    lastName: "Olubiyi",
    age: 2026 - 2009,
    job: "Freelancer",
    friends: ["Obj", "Bukkyie", "Dot"],
  };

  console.log(israel);

  // Dot vs. bracket notation
  console.log(israel.lastName);
  console.log(israel["lastName"]);
  console.log(israel["age"]);

  const nameKey = "Name";
  console.log(israel["first" + nameKey]);
  console.log(israel["last" + nameKey]);

  // console.log(israel."last" + nameKey) // Won't work!!!

  // const interestedIn = prompt(
  //   `What do you wanna know 'bout Israel? choose  between firstName, lastName, age, job and friends.`,
  // );

  const interestedIn = "job";

  if (israel[interestedIn]) {
    console.log(israel[interestedIn]);
  } else {
    console.log(`Wrong request!`);
  }

  israel.location = "Nigeria";
  israel["X"] = "@israel_olu48276";
  console.log(israel);

  console.log(
    `${israel["firstName"]} has ${israel.friends.length} friends ${israel["friends"]}, and his best friend is called ${israel.friends[0]}`,
  );
}

// Object methods
{
  const israel = {
    firstName: "Israel",
    lastName: "Olubiyi",
    birthYear: 2009,
    job: "Freelancer",
    friends: ["Obj", "Bukkyie", "Dot"],
    hasDriversLicense: false,

    // calcAge: function (birthYear) {
    //   return 2026 - birthYear
    // }

    // calcAge: function () {
    //   return 2026 - this.birthYear
    // }

    calcAge: function () {
      this["age"] = 2026 - this.birthYear;
      return this["age"];
    },

    getSummary: function () {
      return `${this.firstName} is a ${this.calcAge()}-year old ${this.job}, and he has ${this.hasDriversLicense ? `a` : `no`} driver's license`;
    },
  };

  console.log(israel["calcAge"]());

  console.log(israel.age);
  console.log(israel["age"]);
  console.log(israel);

  // console.log(israel.calcAge(israel.birthYear))
  // console.log(israel["calcAge"](israel["birthYear"]))

  // Challenge
  //  "Israel is a 17-year old freelancer, and he has no driver's license"

  console.log(israel["getSummary"]());
}

// CHALLENGE #3
// Let's go back to Mark and John comparing their BMIs!

// This time, let's use objects to implement the calculations! Remember: BMI = mass / (height * height) (mass in kg and height in meters).

// Your tasks:

// For each of them, create an object with properties for their full name, mass, and height (Mark Miller and John Smith). Name these objects as mark and john, and their properties exactly as fullName, mass and height.

// Create a calcBMI method on each object to calculate the BMI (the same method on both objects). Assign the BMI value to a property called bmi (lowercase), and also return it from the method.

// Log to the console who has the higher BMI, together with the full name and the respective BMI. Example: "John Smith's BMI (28.3) is higher than Mark Miller's (23.9)!".

// TEST DATA: Marks weighs 78 kg and is 1.69 m tall. John weighs 92 kg and is 1.95 m tall.

const mark = {
  fullName: "Mark Miller",
  mass: 78,
  height: 1.68,

  calcBmi: function () {
    this["bmi"] = this.mass / (this.height * this.height);
    return this["bmi"];
  },
};

const john = {
  fullName: "John Smith",
  mass: 92,
  height: 1.95,

  calcBmi: function () {
    this["bmi"] = this.mass / (this.height * this.height);
    return this["bmi"];
  },
};

mark["calcBmi"]();
john["calcBmi"]();

if (mark["bmi"] > john["bmi"]) {
  console.log(
    `${mark["fullName"]}'s BMI (${mark["calcBmi"]()}) is higher than ${john["fullName"]}'s (${john["calcBmi"]()})!`,
  );
} else {
  console.log(
    `${john["fullName"]}'s BMI (${john["calcBmi"]()}) is higher than ${mark["fullName"]}'s (${mark["calcBmi"]()})!`,
  );
}

// Iteration: the for loop
// console.log(`Lifting weights repetition 1 🏋️`)
// console.log(`Lifting weights repetition 2 🏋️`)
// console.log(`Lifting weights repetition 3 🏋️`)
// console.log(`Lifting weights repetition 4 🏋️`)
// console.log(`Lifting weights repetition 5 🏋️`)
// console.log(`Lifting weights repetition 6 🏋️`)
// console.log(`Lifting weights repetition 7 🏋️`)
// console.log(`Lifting weights repetition 8 🏋️`)
// console.log(`Lifting weights repetition 9 🏋️`)
// console.log(`Lifting weights repetition 10 🏋️`)
{
  for (let rep = 1; rep <= 30; rep++) {
    console.log(`Lifting weights repetition ${rep} 🏋️`);
  }

  // Looping arrays: breaking and continuing
  const israel = ["Israel", "Olubiyi", 2026 - 2009, "Freelancer", ["Obj", "Bukkyie", "Dot"], true];
  const types = [];

  for (let i = 0; i < israel.length; i++) {
    console.log(israel[i], typeof israel[i]);

    // types[i] = typeof israel[i];
    types.push(typeof israel[i]);
  }

  console.log(types);

  const years = [1991, 2009, 1969, 2020];
  const ages = [];

  for (let i = 0; i < years.length; i++) {
    ages.push(2026 - years[i]);
  }
  console.log(ages);

  // Continuing
  console.log(`--- ONLY STRINGS ---`);
  for (let i = 0; i < israel.length; i++) {
    if (typeof israel[i] !== "string") continue;

    console.log(israel[i], typeof israel[i]);
  }

  console.log(`--- BREAK WITH NUMBER ---`);
  for (let i = 0; i < israel.length; i++) {
    if (typeof israel[i] === "number") break;

    console.log(israel[i], typeof israel[i]);
  }
}

// Looping backwards and loops in loops
const israel = ["Israel", "Olubiyi", 2009, "Freelancer", ["Obj", "Bukkyie", "Dot"]];

for (let i = israel.length - 1; i >= 0; i--) {
  console.log(i, israel[i]);
}

for (let exercise = 1; exercise < 4; exercise++) {
  console.log(`------ Starting exercise ${exercise}`);

  for (let rep = 1; rep < 6; rep++) {
    console.log(`Exercise ${exercise} Lifting weights repetition ${rep}`);
  }
}

// The while loop
for (let rep = 1; rep <= 10; rep++) {
  console.log(`Lifting weights repetition ${rep} 🏋️`);
}

let rep = 1;
while (rep <= 10) {
  console.log(`WHILE: Lifting weights repetition ${rep} 🏋️`);
  rep++;
}

let dice = Math.trunc(Math.random() * 6) + 1;
console.log(dice);

while (dice !== 6) {
  console.log(`You rolled a ${dice}`);
  dice = Math.trunc(Math.random() * 6) + 1;
  if (dice === 6) {
    console.log(`loop's 'bout to end...`);
  }
}

// CHALLENGE #4
// Let's improve Steven's tip calculator even more, this time using loops!

// Your tasks:

// Create an array called bills containing all 10 test bill values.

// Create empty arrays for the tips and the totals (tips and totals)

// Use the calcTip function we wrote before (included in the starter code) to calculate tips and total values (bill + tip) for every bill value in the bills array. Use a for loop to perform the 10 calculations!

// TEST DATA: 22, 295, 176, 440, 37, 105, 10, 1100, 86, and 52.

// BONUS:

// Write a function calcAverage which takes an array called arr as an argument. This function calculates the average of all numbers in the given array. This is a DIFFICULT challenge (we haven't done this before)! Here is how to solve it if you feel like it:

// First, you will need to add up all values in the array. To do the addition, start by creating a variable sum that starts at 0. Then loop over the array using a for loop. In each iteration, add the current value to the sum variable. This way, by the end of the loop, you have all values added together.

// To calculate the average, divide the sum you calculated before by the length of the array (because that's the number of elements).

// Call the function with the totals array.

// 👋 OPTIONAL: You can watch my solution in video format in the next lecture

{
  const bills = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];
  const tips = [];
  const totals = [];

  function calcTip(billValue) {
    if (billValue >= 50 && billValue <= 300) {
      return (15 / 100) * billValue;
    } else if (billValue < 50) {
      return 0;
    } else {
      return (20 / 100) * billValue;
    }
  }

  for (let i = 0; i < bills.length; i++) {
    const tip = calcTip(bills[i]);
    tips.push(tip);
    const total = tips[i] + bills[i];
    totals.push(total);
  }

  console.log(tips);
  console.log(totals);

  // BONUS
  const arr = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];

  function calcAverage(avgArr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
      sum += avgArr[i];
      return sum / arr.length;
    }
  }

  console.log(`${calcAverage(arr)} is the average of the array "arr"`);
}