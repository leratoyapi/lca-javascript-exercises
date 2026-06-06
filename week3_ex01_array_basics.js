// Exercise: Array Basics
// Week 3, Exercise 1

// Task 1: Create an array of 5 fruits
const fruits = ["apple", "banana", "orange", "grape", "mango"];

// Task 2: Access and display the first and last fruit
console.log("First fruit:", fruits[0]);
console.log("Last fruit:", fruits[fruits.length - 1]);

// Task 3: Add a new fruit to the end of the array
fruits.push("strawberry");
console.log("After push:", fruits);

// Task 4: Remove the last fruit
fruits.pop();
console.log("After pop:", fruits);

// Task 5: Loop through the array and display each fruit
console.log("All fruits:");
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}
