// Exercise: Error Handling and Helper Functions
// Week 4, Exercise 3

// Task 1: Try-catch for error handling

function divideNumbers(a, b) {
  try {
    if (b === 0) {
      throw new Error("Cannot divide by zero");
    }
    return a / b;
  } catch (error) {
    return `Error: ${error.message}`;
  }
}
console.log(divideNumbers(10, 2));

console.log(divideNumbers(10, 0));

// Task 2: Helper function with validation

function calculateAge(birthYear) {
  try {
    const currentYear = new Date().getFullYear();

    if (typeof birthYear !== "number") {
      throw new Error("Birth year must be a number");
    }

    if (birthYear > currentYear) {
      throw new Error("Birth year cannot be in the future");
    }

    const age = currentYear - birthYear;
    return `You are ${age} years old`;
  } catch (error) {
    return `Validation error: ${error.message}`;
  }
}
console.log(calculateAge(2000));

//the invalid type
console.log(calculateAge("two thousand"));

//the future year
console.log(calculateAge(2030));

// Task 3: Finally block example

function processData(data) {
  try {
    if (!data) {
      throw new Error("No data provided");
    }
    console.log(`Processing: ${data}`);
  } catch (error) {
    console.log(`Error: ${error.message}`);
  } finally {
    console.log("Operation completed");
  }
}
processData("User information");
processData(null);
