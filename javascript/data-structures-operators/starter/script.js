"use strict";

// Data needed for a later exercise

const italianFoods = new Set([
  "pasta",
  "gnocchi",
  "tomatoes",
  "olive oil",
  "garlic",
  "basil",
]);

const mexicanFoods = new Set([
  "tortillas",
  "beans",
  "rice",
  "tomatoes",
  "avocado",
  "garlic",
]);

const weekdays = ["mon", "tue", "wed", "thur", "fri", "sat", "sun"];

const openingHours = {
  [weekdays[3]]: {
    open: 12,
    close: 22,
  },
  [weekdays[4]]: {
    open: 11,
    close: 23,
  },
  [weekdays[5]]: {
    open: 0, // Open 24 hours
    close: 24,
  },
};

// Data needed for first part of the section
const restaurant = {
  name: "Classico Italiano",
  location: "Via Angelo Tavanti 23, Firenze, Italy",
  categories: ["Italian", "Pizzeria", "Vegetarian", "Organic"],
  starterMenu: [
    "Focaccia",
    "Bruschetta",
    "Garlic Bread",
    "Caprese Salad",
  ],
  mainMenu: ["Pizza", "Pasta", "Risotto"],

  // ES6 enhanced object literals
  openingHours,

  order(starterIndex, mainIndex) {
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
  },

  orderDelivery({
    starterIndex = 1,
    mainIndex = 0,
    time = "20:00",
    address,
  }) {
    console.log(
      `Order received! ${this.starterMenu[starterIndex]} and ${this.mainMenu[mainIndex]} will be delivered to ${address} at ${time}`,
    );
  },

  orderPasta(ing1, ing2, ing3) {
    console.log(
      `Here is your delicious pasta with ${ing1}, ${ing2}, ${ing3}`,
    );
  },

  orderPizza(mainIngredient, ...otherIngredients) {
    console.log(mainIngredient);
    console.log(otherIngredients);
  },
};

restaurant.orderDelivery({
  time: "22:30",
  address: "Via del Sole, 21",
  mainIndex: 2,
  starterIndex: 2,
});

restaurant.orderDelivery({
  address: "Via del Sole, 21",
  starterIndex: 1,
});

// Destructuring objects
const { name, categories } = restaurant;
console.log(name, openingHours, categories);

const {
  name: restaurantName,
  openingHours: hours,
  categories: tags,
} = restaurant;
console.log(restaurantName, hours, tags);

// Default values
const { menu = [], starterMenu: starters = [] } = restaurant;
console.log(menu, starters);

// Mutating variables
let f = 11;
let g = 999;
const obj = { f: 23, g: 7, h: 14 };
({ f, g } = obj);
console.log(f, g);

// Nested objects
const {
  fri: { open: o, close: c },
} = openingHours;
console.log(o, c);

// Destructuring arrays
const arr = [2, 3, 4];
const a = arr[0];
const b = arr[1];
const d = arr[2];

const [x, y, z] = arr;
console.log(x, y, z);

let [main, , secondary] = restaurant.categories;
console.log(main, secondary);

// Switching variables
// const temp = main;
// main = secondary;
// secondary = temp;
// console.log(main, secondary)

[main, secondary] = [secondary, main];
console.log(main, secondary);

const [starter, mainCourse] = restaurant.order(2, 0);
console.log(starter, mainCourse);

// Nested destructuring
const nested = [2, 4, [5, 6]];
// const [i, , j] = nested
// console.log(i, j)

const [i, , [j, k]] = nested;
console.log(i, j, k);

// Default values
const [p = 1, q = 1, r = 1] = [8];
console.log(p, q, r);

// The spread operator
const arr1 = [7, 8, 9];
const badNewArr1 = [1, 2, arr1[0], arr1[1], arr1[2]];
console.log(badNewArr1);

const newArr1 = [1, 2, ...arr1];
console.log(newArr1);

console.log(...newArr1);
console.log(1, 2, 7, 8, 9);

const newMenu = [...restaurant.mainMenu, "Gnocci"];
console.log(newMenu);

// Copy array
const mainMenuCopy = [...restaurant.mainMenu];

// Join 2 arrays
{
  const menu = [...restaurant.mainMenu, ...restaurant.starterMenu];
  console.log(menu);
}

// Iterables: arrays, strings, maps, sets, NOT objects
const str = "Israel";
const letters = [...str, " ", "S."];
console.log(letters);
console.log(...str);
console.log("I", "s");
console.log(...letters);

// console.log(`${...str} Olubiyi`);

// Real world example
const ingredients = [
  // prompt(`let's make pasta!! Ingredient 1?`),
  // prompt(`Ingredient 2?`),
  // prompt(`Ingredient 3?`),
];
console.log(ingredients);

restaurant.orderPasta(ingredients[0], ingredients[1], ingredients[2]);
restaurant.orderPasta(...ingredients);

// Objects
const newRestaurant = {
  foundIn: 1998,
  ...restaurant,
  founder: "Guiseppe",
};
console.log(newRestaurant);

const restaurantCopy = { ...restaurant };
restaurantCopy.name = "Ristorante Roma";
console.log(restaurantCopy.name);
console.log(restaurant.name);

// Rest pattern and Parameters
// SPREAD - right hand side of the operator "="
const arr2 = [1, 2, ...[3, 4]];

// REST - left hand side of the operator "="
{
  const [a, b, ...others] = [1, 2, 3, 4, 5];
  console.log(a, b, others);
}

const [pizza, , risotto, ...otherFood] = [
  ...restaurant.mainMenu,
  ...restaurant.starterMenu,
];
console.log(pizza, risotto, otherFood);

// Objects
const { sat, ...weekdays1 } = restaurant.openingHours;
console.log(weekdays1);

// Functions
function add(...numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) sum += numbers[i];
  console.log(sum);
}
add(2, 3);
add(5, 3, 7, 2);
add(8, 2, 5, 3, 2, 1, 4);

{
  const x = [23, 5, 7];
  add(...x);
}

restaurant.orderPizza("mushroom", "onion", "olives", "spinach");
restaurant.orderPizza("mushroom");

// Use ANY data type, return ANY data type, short-circuiting
// Short circuiting (&& and ||)

console.log("--- OR ---");
console.log(3 || "Israel");
console.log("" || "Israel");
console.log(true || 0);
console.log(undefined || null);
console.log(undefined || 0 || "" || "Hello" || 23 || null);

restaurant.numGuests = 23;
const guests1 = restaurant.numGuests ? restaurant.numGuests : 10;
console.log(guests1);

const guests2 = restaurant.numGuests || 10;
console.log(guests2);

console.log("--- AND ---");
console.log(0 && "Israel");
console.log(7 && "Israel");
console.log("Hello" && 23 && null && "Israel");

// Practical example
if (restaurant.orderPizza) {
  restaurant.orderPizza("mushrooms", "spinach");
}

restaurant.orderPizza &&
  restaurant.orderPizza("mushrooms", "spinach");

// The nullish coalescing operator (??)
restaurant.numGuests1 = 0;
const guests = restaurant.numGuests1 || 10;
console.log(guests);

// Nullish: null and undefined (Not 0 or "")
const guestCorrect = restaurant.numGuests1 ?? 10;
console.log(guestCorrect);

// Logical assignments operators
const rest1 = {
  name: "Capri",
  // numGuests: 20,
  numGuests: 0,
};

const rest2 = {
  name: "La Piazza",
  owner: "Giovanni Rossi",
};

// Or assignment operator
// rest1.numGuests = rest1.numGuests || 10;
// rest2.numGuests = rest2.numGuests || 10;
// rest1.numGuests ||= 10;
// rest2.numGuests ||= 10;

// Nullish assignment operator
rest1.numGuests ??= 10;
rest2.numGuests ??= 10;

// AND assignment operator
// rest1.owner = rest1.owner && "<Anonymous>"
// rest2.owner = rest2.owner && "<Anonymous>"

rest1.owner &&= "<Anonymous>";
rest2.owner &&= "<Anonymous>";

console.log(rest1);
console.log(rest2);

// Coding Challenge #1
// We're building a football betting app (soccer for my American friends 😅)!

// Suppose we get data from a web service about a certain game In this challenge we're gonna work with that data.
// Your tasks:
// 1. Create one player array for each team (variables 'players1' and 'players2').

// 2. The first player in any player array is the goalkeeper and the others are field players. For Bayern Munich (team 1) create one variable ('gk') with the goalkeeper's name, and one array ('fieldPlayers') with all the remaining 10 field players.

// 3. Create an array 'allPlayers' containing all players of both teams (22 players).

// 4. During the game, Bayern Munich (team 1) used 3 substitute players. So create a new array ('players1Final') containing all the original team 1 players plus 'Thiago', 'Coutinho' and 'Perisic'.

// 5. Based on the game 'odds' object, create one variable for each odd (called 'team1', 'draw' and 'team2').

// 6. Write a function ('printGoals') that receives an arbitrary number of player names (not an array) and prints each of them to the console, along with the number of goals that were scored in total (number of player names passed in).

// 7. The team with the lower odd is more likely to win. Print to the console which team is more likely to win, without using an if/else statement or the ternary operator.
// Test data for 6.:
// First, use players 'Davies', 'Muller', 'Lewandowski' and 'Kimmich'.

// Then, call the function again with players from game.scored.

const game = {
  team1: "Bayern Munich",
  team2: "Borussia Dortmund",
  players: [
    [
      "Neuer",
      "Pavard",
      "Martinez",
      "Alaba",
      "Davies",
      "Kimmich",
      "Goretzka",
      "Coman",
      "Muller",
      "Gnarby",
      "Lewandowski",
    ],
    [
      "Burki",
      "Schulz",
      "Hummels",
      "Akanji",
      "Hakimi",
      "Weigl",
      "Witsel",
      "Hazard",
      "Brandt",
      "Sancho",
      "Gotze",
    ],
  ],
  score: "4:0",
  scored: ["Lewandowski", "Gnarby", "Lewandowski", "Hummels"],
  date: "Nov 9th, 2037",
  odds: {
    team1: 1.33,
    x: 3.25,
    team2: 6.5,
  },
};

const [players1, players2] = game.players;
console.log(players1);

const [gk, ...fieldPlayers] = players1;
console.log(gk, fieldPlayers);

const allPlayers = [...players1, ...players2];
console.log(allPlayers);

const players1Final = [...players1, "Thiago", "Coutinho", "Perisic"];
console.log(players1Final);

const { team1, x: draw, team2 } = game.odds;
console.log(team1, draw, team2);

function printGoals(...players) {
  console.log(
    `${players} scored a total of ${players.length} goals!!`,
  );
}

printGoals("Davies", "Muller", "Lewandowski", "Kimmich");

printGoals(...game.scored);

team1 < team2 && console.log(`${game.team1} is more likely to win`);
team2 < team1 && console.log(`${game.team2} is more likely to win`);

// Looping Arrays: The for-of Loop
const menu1 = [...restaurant.starterMenu, ...restaurant.mainMenu];

for (const item of menu1) console.log(item);
for (const [i, el] of menu1.entries()) {
  console.log(`${i + 1}: ${el}`);
}

// Optional Chaining (?.)
// Without optional chaining
// console.log(restaurant.openingHours.mon.open); // error

if (restaurant.openingHours && restaurant.openingHours.mon)
  console.log(restaurant.openingHours.mon.open);

console.log();

// With optional chaining
console.log(restaurant.openingHours.mon?.open);
console.log(restaurant.openingHours?.mon?.open);
console.log(restaurant.openingHours?.fri?.open);

// Example
const days = ["mon", "tue", "wed", "thur", "fri", "sat", "sun"];
for (const day of days) {
  const open = restaurant.openingHours[day]?.open ?? "closed";
  console.log(`On ${day}, we open at ${open}am`);
}

// Methods(Optional Chaining (?.))
console.log(
  restaurant.orderRissoto?.(0, 1) ?? "Method does not exist",
);

// Arrays(Optional Chaining (?.))
const users = [{ name: "Israel", email: "hello@israel.io" }, []];
for (const user of users) {
  console.log(user?.name ?? "User array empty");
}

// Looping Objects: Object Keys, Values and Entries
// Property name/keys
const properties = Object.keys(openingHours);
console.log(properties);

let openStr = `We are open for ${properties.length} days: `;

for (const day of properties) {
  openStr += `${day}, `;
}
console.log(openStr);

// Property values
const values = Object.values(openingHours);
console.log(values);

// Entire object
const entries = Object.entries(openingHours);
console.log(entries);

for (const [key, { open, close }] of entries) {
  console.log(`On ${key} we open at ${open}am and close at ${close}`);
}

// Coding Challenge #2
// Let's continue with our football betting app! Keep using the 'game' variable from before.
// Your tasks:
// 1. Loop over the game.scored array and print each player name to the console, along with the goal number.

// Example: 'Goal 1: Lewandowski'

// 2. Use a loop to calculate the average odd and log it to the console. (We already studied how to calculate averages, you can go check if you don't remember.)

// 3. Print the 3 odds to the console, but in a nice formatted way, exactly like this:
// Odd of victory Bayern Munich: 1.33
// Odd of draw: 3.25
// Odd of victory Borussia Dortmund: 6.5

// Get the team names directly from the game object, don't hardcode them (except for "draw").

// Hint: Notice how the odds and the game objects have the same property names.

// 4. Bonus: Create an object called 'scorers' which contains the names of the players who scored as properties, and the number of goals as the value.

// In this game, it will look like this:
// {
//   Gnarby: 1,
//   Hummels: 1,
//   Lewandowski: 2
// }

for (const [i, n] of game.scored.entries()) {
  console.log(`Goal ${i + 1}: ${n}`);
}

let averageOdd = 0;
for (const avg of Object.values(game.odds)) {
  averageOdd += avg / 3;
}
console.log(averageOdd);

console.log(`Odd of victory ${game.team1}: ${game.odds.team1}`);
console.log(`Odd of draw: ${game.odds.x}`);
console.log(`Odd of victory ${game.team2}: ${game.odds.team2}`);

const scorers = {
  [game.scored[0]]: 2,
  [game.scored[1]]: 1,
  [game.scored[3]]: 1,
};
console.log(scorers);

// Sets
const orderSet = new Set([
  "Pasta",
  "Pizza",
  "Pizza",
  "Risotto",
  "Pasta",
  "Pizza",
]);
console.log(orderSet);

console.log(new Set("Israel"));

console.log(orderSet.size);
console.log(orderSet.has("Pizza"));
console.log(orderSet.has("Bread"));

orderSet.add("Garlic Bread");
orderSet.add("Garlic Bread");
orderSet.delete("Risotto");
// orderSet.clear();
console.log(orderSet);

for (const order of orderSet) {
  console.log(order);
}

// Example
const staff = [
  "Waiter",
  "Chef",
  "Waiter",
  "Manager",
  "Chef",
  "Waiter",
];

const staffUnique = [...new Set(staff)];
console.log(staffUnique);

console.log(
  new Set(["Waiter", "Chef", "Waiter", "Manager", "Chef", "Waiter"])
    .size,
);

console.log(new Set("IsraelOlubiyi").size);

//  New operations to make Sets useful!
const commonFoods = italianFoods.intersection(mexicanFoods);
console.log("Intersection:", commonFoods);

console.log("Array:", [...commonFoods]);

const italianMexicanFusion = italianFoods.union(mexicanFoods);
console.log("Union:", italianMexicanFusion);

const uniqueItalianFoods = italianFoods.difference(mexicanFoods);
console.log("Difference Italian:", uniqueItalianFoods);

const uniqueMexicanFoods = mexicanFoods.difference(italianFoods);
console.log("Difference Mexican:", uniqueMexicanFoods);

const uniqueItalianAndMexicanFoods =
  italianFoods.symmetricDifference(mexicanFoods);
console.log("Symmetric Difference:", uniqueItalianAndMexicanFoods);

console.log("Disjoint ?", italianFoods.isDisjointFrom(mexicanFoods));

console.log(
  "Italian subset ?",
  italianFoods.isSubsetOf(mexicanFoods),
);

console.log(
  "Italian superset ?",
  italianFoods.isSupersetOf(mexicanFoods),
);

// Maps
const rest = new Map();
rest.set("name", "Classico Italiano");
rest.set(1, "Firenze, Italy");
console.log(rest.set(2, "Lisbon, Portugal"));

rest
  .set("categories", ["Italian", "Pizzeria", "Vegetarian", "Organic"])
  .set("open", 11)
  .set("close", 23)
  .set(true, "We are open")
  .set(false, "We are closed!!");

console.log(rest.get("name"));
console.log(rest.get(true));
console.log(rest.get(1));

const time = 8;
console.log(
  rest.get(time >= rest.get("open") && time < rest.get("close")),
);

console.log(rest.has("categories"));
rest.delete(2);

const arr3 = [1, 2];
rest.set(arr3, "Test");
rest.set(document.querySelector("h1"), "Heading");
console.log(rest);
console.log(rest.size);
// rest.clear()

console.log(rest.get(arr3));

const question = new Map([
  ["question", "What is the best programming language in the world"],
  [1, "C"],
  [2, "Java"],
  [3, "JavaScript"],
  ["correct", 3],
  [true, "Correct 🎉"],
  [false, "Try again!"],
]);
console.log(question);

// convert object to map
console.log(Object.entries(openingHours));
const hoursMap = new Map(Object.entries(openingHours));
console.log(hoursMap);

// Quiz app
console.log(question.get("question"));
for (const [key, value] of question) {
  if (typeof key === "number") {
    console.log(`Answer ${key}: ${value}`);
  }
}
// const answer = Number(prompt(`Your answer`));
const answer = 3;
console.log(answer);

question.get("correct") === answer && console.log(`Correct answer`);

question.get("correct") === answer
  ? console.log(`Correct answer`)
  : console.log(`Try again!`);

console.log(question.get(question.get("correct") === answer));

// Convert map to array
console.log([...question]);
// console.log(question.entries());
console.log([...question.keys()]);
console.log([...question.values()]);

// Coding Challenge #3
// Let's continue with our football betting app! This time, we have a map called 'gameEvents' (see below) with a log of the events that happened during the game.

// The values are the events themselves, and the keys are the minutes in which each event happened (a football game has 90 minutes plus some extra time).

// Your tasks:
// Create an array 'events' of the different game events that happened (no duplicates).

// After the game has finished, it was found that the yellow card from minute 64 was unfair. So remove this event from the game events log.

// Compute and log the following string to the console: "An event happened, on average, every 9 minutes" (keep in mind that a game has 90 minutes).

// Loop over 'gameEvents' and log each element to the console, marking whether it's in the first half or second half (after 45 min) of the game, like this:

// [FIRST HALF] 17: ⚽ GOAL

const gameEvents = new Map([
  [17, "⚽ GOAL"],
  [36, "🔁 Substitution"],
  [47, "⚽ GOAL"],
  [61, "🔁 Substitution"],
  [64, "🟨 Yellow card"],
  [69, "🟥 Red card"],
  [70, "🔁 Substitution"],
  [72, "🔁 Substitution"],
  [76, "⚽ GOAL"],
  [80, "⚽ GOAL"],
  [92, "🟨 Yellow card"],
]);

console.log(gameEvents);

const events = [...new Set(gameEvents.values())];
console.log(events);

gameEvents.delete(64);
console.log(gameEvents);

const eventAvgTime = 90 / gameEvents.size;
console.log(
  `An event happens, on average, every ${eventAvgTime} minutes`,
);

for (const [keys, values] of gameEvents) {
  if (keys < 45) {
    console.log(`[FIRST Half] ${keys}: ${values}`);
  } else {
    console.log(`[SECOND Half] ${keys}: ${values}`);
  }
}

// Working with strings
const airline = "Arik Air";
const plane = "Boeing 737";
console.log(plane[0]);
console.log(plane[1]);
console.log(plane[2]);
console.log("Boeing737"[3]);

console.log(airline.length);
console.log("Boeing737".length);

console.log(airline.indexOf("A"));
console.log(airline.lastIndexOf("A"));
console.log(airline.indexOf("Air"));

console.log(airline.slice(4));
console.log(airline.slice(4, 7));
console.log(airline.slice(5, airline.length));

console.log(airline.slice(0, airline.indexOf(" ")));
console.log(airline.slice(airline.lastIndexOf(" ") + 1));

console.log(airline.slice(-2));
console.log(airline.slice(1, -1));

function checkMiddleSeat(seat) {
  // B ans E are middle seats
  const s = seat.slice(-1);
  if (s === "B" || s === "E") {
    console.log(`You got the middle seat 😬😬`);
  } else {
    console.log(`You got lucky 😎`);
  }
}
checkMiddleSeat("11B");
checkMiddleSeat("23C");
checkMiddleSeat("3E");

console.log(new String("Israel"));
console.log(typeof new String("Israel"));

console.log(typeof new String("Israel").slice(1));

console.log(airline.toLowerCase());
console.log(airline.toLowerCase());
console.log("Israel".toUpperCase());

// Fix capitalization in name
// const passenger = "IsRaEL"
// const passengerLower = passenger.toLowerCase()
// const passengerCorrect = passengerLower[0].toUpperCase() + passengerLower.slice(1)
// console.log(passengerCorrect);

function passengerCorrect(passengerName) {
  const passengerLower = passengerName.toLowerCase();
  const passenger =
    passengerLower[0].toUpperCase() + passengerLower.slice(1);
  console.log(passenger);
}
passengerCorrect("IsRaEL");

// Comparing email
const email = "hello@israel.io";
const loginEmail = " Hello@Israel.Io \n";
console.log(loginEmail);

// const lowerEmail = loginEmail.toLowerCase();
// const trimmedEmail = lowerEmail.trim();
// console.log(trimmedEmail);

const normalizedEmail = loginEmail.toLowerCase().trim();
console.log(normalizedEmail);
console.log(email === normalizedEmail);

// replacing
const priceGN = "288,97#";
const priceUS = priceGN.replace("#", "$").replace(",", ".");
console.log(priceUS);

const announcement =
  "All passenegers come to barding door 23. Boarding door 23!";
console.log(
  announcement
    .replaceAll("door", "gate")
    .replace("barding", "boarding"),
);

console.log(
  announcement
    .replace(/door/g, "gate")
    .replace("barding", "boarding"),
);

// Booleans
const plane1 = "Airbus A320neo";
console.log(plane1.includes("A320"));
console.log(plane1.includes("Boeing"));
console.log(plane1.startsWith("Air"));

if (plane1.startsWith("Airbus") && plane1.endsWith("neo")) {
  console.log("Part of new Airbus family");
}

// Practice exercise
function checkBaggage(items) {
  const baggage = items.toLowerCase();
  if (baggage.includes("knife") || baggage.includes("gun")) {
    console.log("You are NOT allowed on board");
  } else {
    console.log("Welcome aboard!");
  }
}
checkBaggage("I have a laptop, some food and a pocket Knife");
checkBaggage("Socks and camera");
checkBaggage("Got some snacks and a gun for protection");

// Split, join
console.log("a+very+nice+string".split("+"));
console.log("Olubiyi Israel".split(" "));

const [firstName, lastName] = "Olubiyi Israel".split(" ");
console.log(firstName, lastName);

const newName = ["Mr.", firstName, lastName.toUpperCase()].join(" ");
console.log(newName);

function capitalizeName(name) {
  const names = name.split(" ");
  console.log(names);
  const namesUpper = [];

  for (const n of names) {
    // namesUpper.push(n[0].toUpperCase() + n.slice(1));
    namesUpper.push(n.replace(n[0], n[0].toUpperCase()));
  }
  console.log(namesUpper.join(" "));
}

capitalizeName("jessica ann smith davis");
capitalizeName("olubiyi israel");

// Padding
const message = "Go to gate 23!";
console.log(message.padStart(20, "+").padEnd(30, "+"));
console.log("Israel".padStart(20, "+").padEnd(30, "+"));

function maskCreditCard(number) {
  const str = number + "";
  const last = str.slice(-4);
  return last.padStart(str.length, "*");
}

console.log(maskCreditCard(64637836));
console.log(maskCreditCard(43378463864647384));
console.log(maskCreditCard("43378463864647384"));

// Repeat
const message1 = "Bad weather... All Departures Delayed... ";
console.log(message1.repeat(5));

function planesInLine(n) {
  console.log(
    `There are ${n} number of planes in lines ${"🛫".repeat(n)} `,
  );
}
planesInLine(5);
planesInLine(3);
planesInLine(12);

// Coding Challenge #4
// Write a program that receives a list of variable names written in underscore_case and convert them to camelCase.

// The input will come from a textarea inserted into the DOM (see code below to insert the elements), and conversion will happen when the button is pressed.
// Test data (pasted to textarea, including spaces):
// underscore_case
//   first_name
// Some_Variable
//   calculate_AGE
// delayed_departure

// Should produce this output (5 separate console.log outputs):
// underscoreCase   ✅
// firstName        ✅✅
// someVariable     ✅✅✅
// calculateAge     ✅✅✅✅
// delayedDeparture ✅✅✅✅✅

// Hints:
// - Remember which character defines a new line in the textarea 🤔
// - The solution only needs to work for a variable made out of 2 words, like a_b.
// - Start with working out the variable name conversion! Tackle that only after you have the variable name conversion working.
// - This challenge is difficult on purpose, so start watching the solution in case you're stuck. Then pause and continue!
// Afterwards, test with your own test data!

// Code to insert the elements into the DOM:

document.body.append(document.createElement("textarea"));
document.body.append(document.createElement("button"));

function underscoreCase(variable) {
  const list = variable.toLowerCase();
  const name = list.split("_");
  const firstVar = name[0];
  const secondVar = name[1][0].toUpperCase() + name[1].slice(1);
  return firstVar + secondVar;
}

document
  .querySelector("button")
  .addEventListener("click", function () {
    const input = document.querySelector("textarea").value;
    const individual = input.split("\n");
    for (const convertEach of individual) {
      console.log(underscoreCase(convertEach));
    }
  });

// String Method Practice
const flights =
  "_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30";

// 🔴 Delayed Departure from FAO to TXL (11h25)
//          Arrival from BRU to FAO (11h45)
//   🔴 Delayed Arrival from HEL to FAO (12h05)
//        Departure from FAO to LIS (12h30)

const getCode = (str) => str.slice(0, 3).toUpperCase();
for (const flight of flights.split("+")) {
  const [type, from, to, time] = flight.split(";");
  const output = `${type.startsWith("_Delayed") ? "🔴" : "" }${type.replaceAll("_", " ")} from ${getCode(from)} to ${getCode(to)} (${time.replace(":", "h")})`.padStart(46);
  console.log(output);
}