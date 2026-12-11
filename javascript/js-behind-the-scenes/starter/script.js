"use strict";

// Scoping in practice
function calcAge(birthyear) {
  const age = 2026 - birthyear;

  function printAge() {
    let output = `${firstName}, You are ${age}, born in ${birthyear}.`;
    console.log(output);

    if (birthyear >= 1981 && birthyear <= 1996) {
      var millenial = true; // function scoped
      // Creating new variable with same name as outer scope's variable
      const firstName = "John";

      // Reassigning outer scope's variable
      output = `NEW OUTPUT`;

      const str = `Oh, and you're a millenial, ${firstName}`; // block scoped
      console.log(str);

      function add(a, b) {
        return a + b;
      }
      console.log(add(2, 3));
    }
    // console.log(str)
    console.log(millenial);
    // console.log(add(2, 3));
    console.log(output);
  }

  printAge();

  return age;
}

const firstName = "Israel"; // Global variable
calcAge(1982);
// console.log(age);
// printage();

// Hoisting and TDZ(temporal dead zone) practice
// Variables
console.log(me);
// console.log(job)
// console.log(year)

var me = "Israel";
let job = "freelancer";
const year = 2009;

// Functions
console.log(addDecl(2, 3));
// console.log(addExp(2, 3));
console.log(addArrow);
// console.log(addArrow(2, 3));

function addDecl(a, b) {
  return a + b;
}

const addExp = function (a, b) {
  return a + b;
};

var addArrow = (a, b) => a + b;

// Example
console.log(numProducts);
if (!numProducts) deleteShoppingCart();

var numProducts = 10;

function deleteShoppingCart() {
  console.log(`All products deleted`);
}

var x = 1;
let y = 2;
const z = 3;

console.log(x === window["x"]);
console.log(y === window["y"]);
console.log(z === window["z"]);

// The "this" keyword
console.log(this);

const calcAge1 = function (birthyear) {
  console.log(2037 - birthyear);
  console.log(this);
};
calcAge1(2009);

const calcAgeArrow = (birthyear) => {
  console.log(2037 - birthyear);
  console.log(this);
};
calcAgeArrow(2006);

const israel = {
  year: 2009,
  calcAge2: function () {
    console.log(this);
    console.log(2026 - this.year);
  },
};
israel.calcAge2();

const bella = {
  year: 2012,
};

bella.calcAge3 = israel.calcAge2;
bella.calcAge3();

const f = israel.calcAge2;
// f();

// Regular function vs arrow function (this)
// var firstName0 = "bella";
// console.log(firstName0)

const israel1 = {
  firstName: "Israel",
  year: 2009,
  calcAge4: function () {
    // console.log(this);
    console.log(2026 - this.year);

    // Solution 1
    // const self = this; // self or that
    // function isMillenial() {
    //   console.log(self)
    //   console.log(self.year >= 1981 && self.year <= 1996)
    // }

    // Solution 2
    const isMillenial = () => {
      console.log(this);
      console.log(this.year >= 1981 && this.year <= 1996);
    };
    isMillenial();
  },
  greet: function () {
    console.log(this);
    console.log(`Hey ${this.firstName}`);
  },
};
israel1.greet();
israel1.calcAge4();

// Arguments keyword
const addExp1 = function (a, b) {
  console.log(arguments);
  return a + b;
};
addExp1(2, 5);
addExp1(2, 5, 8, 12);

var addArrow = (a, b) => {
  // console.log(arguments);
  return a + b;
};
addArrow(2, 5, 8);

// Memory management
const jessica = {
  firstName: "Jessica",
  lastName: "Williams",
  age: 27,
};

function marryPerson(originalPerson, newLastName) {
  originalPerson.lastName = newLastName;
  return originalPerson;
}
const marriedJessica = marryPerson(jessica, "Davis");

// const marriedJessica = jessica;
// marriedJessica.lastName = "Davis";

console.log("before:", jessica);
console.log("After:", marriedJessica);

// Object Reference in practice
const jessica1 = {
  firstName: "Jessica",
  lastName: "Williams",
  age: 27,
  family: ["Alice", "Bob"],
};

// Shallow copy
const jessica1Copy = { ...jessica1 };
jessica1Copy.lastName = "Davis";

console.log("Before:", jessica1);
console.log("After:", jessica1Copy);

// jessica1Copy.family.push("Mary", "John");
// jessica1Copy.family.push("Mary");
// jessica1Copy.family.push("John");

// console.log(jessica1, jessica1Copy);

// Deep copy/clone
const jessica1Clone = structuredClone(jessica1);

jessica1Clone.lastName = "Davis"

jessica1Clone.family.push("Mary", "John");

console.log("Original:", jessica1);
console.log("Clone:", jessica1Clone);