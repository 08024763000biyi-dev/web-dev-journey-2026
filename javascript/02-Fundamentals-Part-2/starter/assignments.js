"use strict";

// Functions
function describeCountry(country, population, capitalCity) {
  return `${country} has ${population} people and its capital city is ${capitalCity}.`;
}

const describeNigeria = describeCountry("Nigeria", 400000000, "Abuja");
const describeGermany = describeCountry("Germany", 83000000, "Berlin");
const describeFinland = describeCountry("Finland", 6000000, "Helsinki");
console.log(describeNigeria);
console.log(describeGermany);
console.log(describeFinland);

// // Function declaration vs expressions
{
  function percentageOfWorld(population) {
    const worldPopulation = 7900000000;
    const country = "Nigeria";
    const percentage = (population / worldPopulation) * 100;
    return `${country} has ${population} people, so it's about ${percentage}% of the world's population.`;
  }

  const countryPercentage = percentageOfWorld(400000000);
  console.log(countryPercentage);
}

// Arrow functions
{
  const percentageOfWorld = (country, population) => {
    const worldPopulation = 7900000000;
    const percentage = (population / worldPopulation) * 100;
    return `${country} has ${population} people, so it's about ${percentage}% of the world's population.`;
  };

  const countryPercentage = percentageOfWorld("Nigeria", 400000000);
  console.log(countryPercentage);
}

// Function calling other functions
function percentageOfWorld(population) {
  const worldPopulation = 7900000000;
  return (population / worldPopulation) * 100;
}

function describePopulation(country, population) {
  const percentage = percentageOfWorld(population);
  return `${country} has ${population} people, which is about ${percentage} of the world`;
}
console.log(describePopulation("Nigeria", 400000000));

// Arrays
const populations = [240, 83, 33, 10];
console.log(populations.length === 4);

function percentageOfWorld1(population) {
  const worldPopulation = 7900;
  return (population / worldPopulation) * 100;
}

const percentages = [
  percentageOfWorld1(populations[0]),
  percentageOfWorld1(populations[1]),
  percentageOfWorld1(populations[2]),
  percentageOfWorld1(populations[populations.length - 1]),
];

console.log(percentages);

// Basic array operations (Methods)
const neighbours = ["Benin", "Niger", "Chad"];
neighbours.push("Cameroon");
console.log(neighbours);

neighbours.pop();
console.log(neighbours);

if (!neighbours.includes("Germany")) console.log("Probably not a central African country");

console.log(neighbours[0]);
neighbours[0] = "Republic of benin";
console.log(neighbours[0]);

// Objects
{
  const myCountry = {
    country: "Nigeria",
    capital: "Abuja",
    language: "English",
    population: 240,
    neighbours: ["Benin", "Niger", "Chad"],
  };

  console.log(myCountry);

  // Dot vs. bracket notation
  console.log(
    `${myCountry["country"]} has ${myCountry["population"]} ${myCountry["language"]}-speaking people, ${myCountry["neighbours"]} neighbouring countries and a capital called ${myCountry["capital"]}`,
  );

  myCountry["population"] += 2;
  console.log(myCountry);

  myCountry["population"] -= 2;
  console.log(myCountry);
}

// Object methods
const myCountry = {
  country: "Nigeria",
  capital: "Abuja",
  language: "English",
  population: 240,
  neighbours: ["Benin", "Niger", "Chad"],

  describe: function () {
    return `${this["country"]} has ${this["population"]} million ${this["language"]}-speaking people, ${this["neighbours"]} neighbouring countries and a capital called ${this["capital"]}`;
  },

  checkIsland: function () {
    if (this["neighbours"].length === 0) {
      return (this["isIsland"] = true);
    } else {
      return (this["isIsland"] = false);
    }
  },
};

console.log(myCountry["describe"]());
console.log(myCountry["checkIsland"]());

// Iteration: the for loop
for (let voter = 1; voter <= 50; voter++) {
  console.log(`Voter number ${voter} is currently voting`);
}

// Looping Arrays, Breaking and Continuing
{
  const populations = [240, 83, 33, 10];
  // const worldPopulation = 7900;
  const percentages2 = [];

  // for (let i = 0; i < populations.length; i++){
  //   percentages2.push((populations[i] / worldPopulation) * 100)
  // }

  // console.log(percentages2);

  function percentageOfWorld1(population) {
    const worldPopulation = 7900;
    return (population / worldPopulation) * 100;
  }

  for (let i = 0; i < populations.length; i++) {
    const perc = percentageOfWorld1(populations[i]);
    percentages2.push(perc);
  }

  console.log(percentages2);
}

// // Looping backwards and loops in loops
const listOfNeighbours = [["Canada", "Mexico"], ["Spain"], ["Norway", "Sweden", "Russia"]];

for (let i = 0; i < listOfNeighbours.length; i++) {
  for (let y = 0; y < listOfNeighbours[i].length; y++) {
    console.log(`${y} Neighbour: ${listOfNeighbours[i][y]}`);
  }
}

// The while loop
{
  const populations = [240, 83, 33, 10];
  const percentages3 = [];

  function percentageOfWorld1(population) {
    const worldPopulation = 7900;
    return (population / worldPopulation) * 100;
  }

  let i = 0;
  while (i < populations.length) {
    const perc = percentageOfWorld1(populations[i]);
    percentages3.push(perc);
    i++;
  }

  console.log(percentages3);
}