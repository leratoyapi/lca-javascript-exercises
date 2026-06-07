// Exercise: Loops
// Week 3, Exercise 4

// Task 1: Print numbers 1 to 10 using a for loop

console.log("Numbers 1 to 10:");

for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// Task 2: Print even numbers from 2 to 20 using a while loop

console.log("\nEven numbers 2 to 20:");
let num = 2;

while (num <= 20) {
  console.log(num);
  num += 2;
}

// Task 3: Sum of numbers in an array using a for loop

const numbers = [5, 10, 15, 20, 25];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}
console.log(`\nSum of [5, 10, 15, 20, 25] = ${sum}`);

// Task 4: Print each fruit in an array using forEach

const fruits = ["Apple", "Banana", "Orange", "Mango"];
console.log("\nFruit list:");

fruits.forEach(function (fruit) {
  console.log(fruit);
});
