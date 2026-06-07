// Exercise: Number Operations and Type Conversion
// Week 3, Exercise 5

// Task 1: Convert string to number

let strNumber = "42";
let convertedNumber = Number(strNumber);

console.log(
  `String "${strNumber}" converted to number: ${convertedNumber} (Type: ${typeof convertedNumber})`,
);

// Task 2: Round a decimal number

let decimal = 7.8;
let rounded = Math.round(decimal);

console.log(`${decimal} rounded = ${rounded}`);

// Task 3: Find the largest number in an array

const numbersArray = [12, 45, 7, 89, 23, 56];
let largest = Math.max(...numbersArray);

console.log(`Largest number in [12, 45, 7, 89, 23, 56] is ${largest}`);

// Task 4: Generate a random number between 1 and 100

let randomNum = Math.floor(Math.random() * 100) + 1;
console.log(`Random number between 1 and 100: ${randomNum}`);
