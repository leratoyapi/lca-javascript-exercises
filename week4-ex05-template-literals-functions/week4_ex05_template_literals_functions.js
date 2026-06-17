// TODO: Create a multiline string using template literals
let numbers = `
1,
2,
3,
`;
console.log(numbers);

// TODO: Create a function that uses template literals for HTML generation
const product_card = (heading, content) => `
  <div class = "product_card">
    <h2>${heading}</h2>
    <p>${content}</p>
  </div>
`;
console.log(product_card("The Sun", "the Sun is an absolute unit, hey. It’s so massive that you could fit about 1.3 million Earths inside it."));

// TODO: Convert regular functions to arrow functions
// function sum(a,b){
//   return a + b
// }

const sum = (a, b) =>  a+b

// TODO: Use arrow functions with array methods

colors.push("navy");

const colors = ("red", "yellow", "brown", "pink")=> colors.push("navy");


