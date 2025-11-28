// https://compat-table.github.io/compat-table/es6/
// https://academind.com/tutorials/

/**
 * "let" and "const"
 */

const userName = 'Max';
// userName = "Maximilian"; // Cannot assign to 'userName' because it is a constant.
let age = 30;

age = 29;

// var:
// we should NOT use var anymore
// var has a global and function scope

var result; // global scope

function add(a: number, b: number) {
  // var result; // function scope
  result = a + b;
  return result;
}

// console.log(result); // Cannot find name 'result'.  => result is available only inside add function
console.log(result);

// let work the same as var; it also has global & function scope, BUT it also has block scope

if (age > 20) {
  var isOld = true;
}

// we get an error in TypeScript, but we actually would not get one in JavaScript
// console.log(isOld); // Variable 'isOld' is used before being assigned.

// let & const are block scope

// {
//   let a;
//   const b = 1;
// }

/**
 * Arrow Functions
 */
const add2 = (a: number, b: number) => {
  return a + b;
};

console.log(add2(2, 5));

// advantages:
// shorter syntax:
const add3 = (a: number, b: number) => a + b;

const printOutput: (a: number | string) => void = output => console.log(output);

const button = document.querySelector('button');

if (button) {
  button.addEventListener('click', event => console.log(event));
}

printOutput(add3(40, 2));

/**
 * Default Function Parameters
 */

// Important note: default parameter/s should be last in the list, because defalt arguments are NOT skipped when you call the function
const add4 = (a: number, b: number = 1) => a + b;

printOutput(add4(5));

/**
 * The Spread Operator (...)
 */
const hobbies = ['Sports', 'Cooking'];
const activeHobbies = ['Hiking', ...hobbies];

// activeHobbies.push(hobbies[0], hobbies[1]);
// activeHobbies.push(...hobbies); // string[]

console.log(activeHobbies);

const person = {
  name: 'Max',
  age: 30,
};

// We're copying the pointer at this person object in memory into this copiedPerson constant,
// but we aren't actually creating a copy of this object
// const copiedPerson = person;

const copiedPerson = { ...person };
