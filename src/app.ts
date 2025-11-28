// https://compat-table.github.io/compat-table/es6/

/**
 * "let" and "const"
 */

const userName = "Max";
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
