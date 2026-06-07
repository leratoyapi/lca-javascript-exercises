// TODO: Create a function called sum. The function will take in a parameter and calculate all the numbers from 0 -> the parameter. You must check if the parameter is an integer first before any calculation is made. If the parameter is not a number, return a message stating, “The value passed is not a number”. You are NOT allowed to use methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Make sure to test your code effectively.

function sum(n) {
  if (typeof n === "number" && Math.floor(n) === n) {
    let total = 0;
    let start = Math.min(0, n);
    let end = Math.max(0, n);
    for (let i = start; i <= end; i++) {
      total += i;
    }

    return total;
  } else {
    return "The value passed is not a number";
  }
}

// TODO: Create a function called ‘factorial’ that takes in a number as a parameter. The function will print the factorial of the entered number, e.g. factorial(4) ->4*3*2*1 //output 24

function factorial(num) {
  if (typeof num !== "number" || num < 0 || Math.floor(num) !== num) {
    console.log("Please provide a non‑negative integer.");
    return;
  }

  let result = 1;
  for (let i = 2; i <= num; i++) {
    result *= i;
  }

  console.log(`factorial(${num}) -> ${result}`);
  return result;
}

// TODO: Create a function called funkyMath . If this function is called with2 arguments the function will subtract the first from the second. If the function is called with 3 arguments it will add all 3 numbers together. If the function is called with 4 arguments it will add together argument 1 and 2 , 3 and 4 separately. Then divide them accordingly, eg funkyMath(8,2,3,5) -> 8+2 divided by 3+5 -> 10/8 //output 1,25
//

function funkyMath(a, b, c, d) {
  const argCount = arguments.length;
  if (argCount === 2) {
    return b - a;
  } else if (argCount === 3) {
    return a + b + c;
  } else if (argCount === 4) {
    return (a + b) / (c + d);
  } else {
    console.log("funkyMath accepts 2, 3, or 4 arguments only.");
    return NaN;
  }
}

// TODO: Create a loop that will remove all the odd numbers from the array and add them to a new array. Use the current array [1, 2 , 33, 45, 6,44]. Bonus: Make sure to arrange them from smallest to biggest.()
const originalArray = [1, 2, 33, 45, 6, 44];
const oddNumbers = [];

// Loop through original array
for (let i = 0; i < originalArray.length; i++) {
  const num = originalArray[i];

  // Check if number is odd (remainder 1 when divided by 2)

  if (num % 2 !== 0) {
    oddNumbers.push(num);
  }
}

// Sort the odd numbers from smallest to biggest (ascending)
oddNumbers.sort((x, y) => x - y);

console.log("Original array:", originalArray);
console.log("Odd numbers removed and sorted:", oddNumbers);

// TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car

const me = {
  firstName: "Kanya",
  lastName: "Yapi",
  age: 22,
  favouriteColour: "blue",
  dreamCar: "Ford Ranger",
};

console.log("Original 'me' object:", me);

// TODO: Create and add a new property and value of ‘favourite food’ to the object. // TODO: . Now delete the age property from the object.
me.favouriteFood = "mac_and_cheese";

delete me.age;

console.log("Updated 'me' object (after adding food and deleting age):", me);
