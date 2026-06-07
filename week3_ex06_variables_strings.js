// Exercise: Variables and String Manipulation
// Week 3, Exercise 6

// Task 1: Declare variables of different types

let studentName = "Lerato";
let studentAge = 22;
let isStudent = true;
let favouriteColor = "Blue";

console.log(`Name: ${studentName} (Type: ${typeof studentName})`);

console.log(`Age: ${studentAge} (Type: ${typeof studentAge})`);

console.log(`Is student: ${isStudent} (Type: ${typeof isStudent})`);

console.log(`Favourite color: ${favouriteColor}`);

// Task 2: String concatenation vs template literals

let firstName = "Lerato";
let lastName = "Yapi";
let fullNameConcatenation = firstName + " " + lastName;
let fullNameTemplate = `${firstName} ${lastName}`;

console.log(`\nConcatenation: ${fullNameConcatenation}`);

console.log(`Template literal: ${fullNameTemplate}`);

// Task 3: Get string length

let message = "Hello, JavaScript!";

console.log(`\nMessage: "${message}"`);
console.log(`Length: ${message.length}`);

// Task 4: Convert string to uppercase and lowercase

let mixedCase = "JaVaScRiPt Is FuN";

console.log(`\nOriginal: ${mixedCase}`);

console.log(`Uppercase: ${mixedCase.toUpperCase()}`);

console.log(`Lowercase: ${mixedCase.toLowerCase()}`);
