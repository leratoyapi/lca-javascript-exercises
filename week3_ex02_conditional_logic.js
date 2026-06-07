// Exercise: Conditional Logic
// Week 3, Exercise 2

// Task 1: Check if a number is positive, negative, or zero
function checkNumber(num) {
  if (num > 0) {
    return `${num} is positive`;
  } else if (num < 0) {
    return `${num} is negative`;
  } else {
    return `${num} is zero`;
  }
}

// Test the function
console.log(checkNumber(10));
console.log(checkNumber(-5));
console.log(checkNumber(0));

// Task 2: Check if a user is old enough to vote (age 18 or older)
function canVote(age) {
  if (age >= 18) {
    return `Age ${age}: You can vote`;
  } else {
    return `Age ${age}: You are too young to vote`;
  }
}

// Test the function
console.log(canVote(20));
console.log(canVote(16));

// Task 3: Determine grade based on score
function getGrade(score) {
  if (score >= 90) return "A";
  else if (score >= 80) return "B";
  else if (score >= 70) return "C";
  else if (score >= 60) return "D";
  else return "F";
}

// Test the function
console.log(`Score 95: Grade ${getGrade(95)}`);
console.log(`Score 82: Grade ${getGrade(82)}`);
console.log(`Score 67: Grade ${getGrade(67)}`);
console.log(`Score 45: Grade ${getGrade(45)}`);
