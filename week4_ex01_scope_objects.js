// Exercise: Scope and Objects
// Week 4, Exercise 1

// Task 1: Global vs local scope

let globalVar = "I am global";

function demonstrateScope() {
  let localVar = "I am local";

  console.log(globalVar); // Can access global
  console.log(localVar); // Can access local
}

demonstrateScope();
// console.log(localVar); // This would cause an error - localVar is not defined globally

// Task 2: Create a person object

const person = {
  firstName: "Lerato",
  lastName: "Yapi",
  age: 22,
  city: "Cape Town",

  // Method inside object
  fullName: function () {
    return `${this.firstName} ${this.lastName}`;
  },
};
console.log(`\nPerson: ${person.fullName()}`);

console.log(`Age: ${person.age}`);

console.log(`City: ${person.city}`);

// Task 3: Access and modify object properties

person.age = 23;
person.country = "South Africa";

console.log(`\nUpdated age: ${person.age}`);

console.log(`Country: ${person.country}`);

// Task 4: Loop through object properties

console.log("\nAll properties:");

for (let key in person) {
  if (typeof person[key] !== "function") {
    console.log(`${key}: ${person[key]}`);
  }
}
