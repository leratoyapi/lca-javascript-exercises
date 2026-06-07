// Exercise: Functions Advanced
// Week 4, Exercise 2

// Task 1: Function expression

const multiply = function (a, b) {
  return a * b;
};
console.log(`Multiply 4 × 5 = ${multiply(4, 5)}`);

// Task 2: Arrow function

const divide = (a, b) => {
  if (b === 0) return "Cannot divide by zero";
  return a / b;
};
console.log(`Divide 10 ÷ 2 = ${divide(10, 2)}`);
console.log(`Divide 10 ÷ 0 = ${divide(10, 0)}`);

// Task 3: Function with default parameters

function greet(name = "Guest", greeting = "Hello") {
  return `${greeting}, ${name}!`;
}
console.log(greet("Lerato", "Welcome"));

console.log(greet()); // Uses defaults

// Task 4: Higher-order function (function that returns another function)

function createMultiplier(multiplier) {
  return function (number) {
    return number * multiplier;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(`Double 7 = ${double(7)}`);

console.log(`Triple 7 = ${triple(7)}`);
