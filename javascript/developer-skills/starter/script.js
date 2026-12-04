"use strict";

// PROBLEM
// We work for a company building a smart home thermometer. Our most recent task: given an array of temperature of one day, calculate the temperature amplitude. Keep in mind that sometimes there might be a sensor error.

const temperatures = [3, -2, -6, -1, "error", 9, 13, 17, 15, 14, 9, 5];

// - What is temp amplitude? Answer: difference between hughest and lowest temp.
// - How to compute max and min temp(values) in an array?
// - What's a sensor error? and what to do?

// - How to ignore errors?
// - Subracting min from max (amp) then return it

function calcTempAmplitude(temps) {
  let max = temps[0];
  let min = temps[0];

  for (let i = 0; i < temps.length; i++) {
    const currTemp = temps[i];
    if (typeof currTemp !== "number") continue;

    if (currTemp > max) {
      max = temps[i];
    }

    if (currTemp < min) {
      min = temps[i];
    }
  }

  console.log(max, min);
  return max - min;
}
const amplitude = calcTempAmplitude(temperatures);
console.log(amplitude);

// PROBLEM 2:
// Function should now receive two arrays of temps

// How to merge two arrays for a function to receive: array1.concat(array2)

function calcTempAmplitudeNew(t1, t2) {
  const temps = t1.concat(t2);
  console.log(temps);

  let max = temps[0];
  let min = temps[0];

  for (let i = 0; i < temps.length; i++) {
    const currTemp = temps[i];
    if (typeof currTemp !== "number") continue;

    if (currTemp > max) {
      max = temps[i];
    }

    if (currTemp < min) {
      min = temps[i];
    }
  }

  console.log(max, min);
  return max - min;
}

const amplitudeNew = calcTempAmplitudeNew([3, 5, 1], [9, 0, 5]);
console.log(amplitudeNew);

// Debugging and console breakpoint
function measureKelvin() {
  const measurement = {
    type: "temp",
    unit: "celcius",

    // C) FIX
    // Value: Number(prompt("Degree celcius")),
    value: 35,
  };

  // FIND THE BUG
  console.table(measurement);

  // console.log(measurement["Value"])
  // console.warn(measurement["Value"])
  // console.error(measurement["Value"])

  const kelvin = measurement["value"] + 273;
  return kelvin;
}

// A) IDENTIFY
console.log(measureKelvin());

///////////////////////////////////
// Coding challenge #1

/*
Given an array of forecasted maximum temperatures,
the thermometer displays a string with these temperatures.

Example: [17, 21, 23] will print
"... 17°C in 1 days ... 21°C in 2 days ... 23°C in 3 days ..."

Create a function 'printForecast' which takes in an
array 'arr' and logs a string like the above to the
console.

Use the problem-solving framework: Understand the problem
and break it up into sub-problems!


TEST DATA 1: [17, 21, 23]

TEST DATA 2: [12, 5, -5, 0, 4]
*/

// const forMaxTemp = [17, 21, 23];
const Data1 = [17, 21, 23];
const Data2 = [12, 5, -5, 0, 4];
// let forMaxTemp = testData1.concat(testData2)

function printForecast(max) {
  let forecast = ``;

  for (let i = 0; i < max.length; i++) {
    forecast += `... ${max[i]}\u00B0C in ${i + 1} days... `;
  }

  return forecast;
  // return `${max[0]}\u00B0C in 1 day ... ${max[1]}\u00B0C in 2 days ... ${max[2]}\u00B0C in 3 days`;
}

console.log(printForecast(Data1));
console.log(printForecast(Data2));

///////////////////////////////////
// Coding challenge #2
/*
So, let's say that you're building a time tracking application built for freelancers. At some point, in building this app, you need a function that receives daily work hours for a certain week and returns:
1. Total hours worked
2. Average daily hours
3. The day with the most hours worked
4. The number of days worked
5. Whether this current week was a full-time (worked 35 hours or more)

TEST DATA: [7, 5, 8, 6.5, 0, 8.5, 4, 0]
*/

const workHours = [7.5, 8, 6.5, 0, 8.5, 4, 0];

function dailyWorkHours(daily) {
  let totalHours = 0;
  let mostHoursWorked = daily[0];

  for (let i = 0; i < daily.length; i++) {
    totalHours += daily[i];
    if (daily[i] > daily[0]) mostHoursWorked = daily[i];
  }

  if (totalHours >= 35) {
    console.log(`This current week was a full-time`);
  } else {
    console.log(`This current week wasn't a full-time`);
  }

  console.log(totalHours);
  console.log(mostHoursWorked);
  const AverageDailyHours = totalHours / daily.length;
  console.log(AverageDailyHours);
  const numberOfDaysWorked = daily.length;
  console.log(numberOfDaysWorked);
}

dailyWorkHours(workHours);
