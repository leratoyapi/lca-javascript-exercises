// Exercise: Function Basics
// Week 3, Exercise 3

// Task 1: Function that greets a user

function greetUser(name) {
  return `Hello, ${name}! Welcome to JavaScript functions.`;
}
console.log(greetUser("Lerato"));

// Task 2: Function that adds two numbers

function addNumbers(a, b) {
  return a + b;
}
console.log(`5 + 3 = ${addNumbers(5, 3)}`);

// Task 3: Function that calculates the square of a number

function squareNumber(num) {
  return num * num;
}
console.log(`Square of 7 is ${squareNumber(7)}`);

// Task 4: Function that checks if a number is even

function isEven(num) {
  return num % 2 === 0;
}
console.log(`Is 10 even? ${isEven(10)}`);
console.log(`Is 7 even? ${isEven(7)}`);
