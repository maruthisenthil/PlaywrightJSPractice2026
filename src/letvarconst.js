// data types: type of data:
// number, boolean, string

//var, let, const

// 1. var: used in old JS -- not much used in the modern JS or Tools or PW

console.log("VAR usage: ");
console.log("using VAR we can declare a variable multiple times");

var age = 25;
console.log("Initial age:", age);

var age = 30; // redeclaring the variable
console.log("Redeclared age:", age);

// reassigning the variable 

var y =100;
console.log("Initial y:", y);

y = 200; // reassigning the variable
console.log("Reassigned y:", y);

y=300;
console.log("Reassigned y again:", y);

// 3. hoisting with var
console.log("Value of z before declaration:", z); // undefined due to hoisting
var z = 50;
console.log("Value of z after declaration:", z);

// 4. let : modern way to declare variables
console.log("\nLET usage: ");
let score = 90;
console.log("Initial score:", score);

// reassigning the variable
score = 95;
console.log("Reassigned score:", score);

// redeclaring the let variable in the same scope will throw an error
console.log("Trying to redeclare let variable in the same scope will throw an error:");
console.log("let cannot be redeclared in the same scope.");
// let cannot be redeclared in the same scope
// let score = 100; // This will throw an error


// Hoisting with "let"
// console.log("value of s before declaration:", s); // ReferenceError: Cannot access 's' before initialization
// let s = 10;
// console.log("Value of s after declaration:", s); 

// const : constant variable
console.log("\nCONST usage: ");
const PI = 3.14;
console.log("Value of pi:", PI);

// reassigning the const variable will throw an error
//PI = 3.14159; // This will throw an error

const LOGIN_TITLE = 'User Login Page';
console.log("Login Title:", LOGIN_TITLE);

let DAYS_IN_WEEK = 7;
console.log("Days in a week:", DAYS_IN_WEEK);


const days = 7;

let salary = 100 * days;

console.log("Salary for a week:", salary);

// const duplicate declaration in same scope will throw an error
// const PI = 3.14159; // This will throw an error

// const reassigning the const variable will throw an error
// PI = 3.14159; // This will throw an error

// const declaration without initialization will throw an error
// const TAX_RATE; // This will throw an error

// Summary:
// var: function-scoped, can be redeclared and reassigned, hoisted (initialized as undefined)
// let: block-scoped, cannot be redeclared in the same scope, can be reassigned, not hoisted
// const: block-scoped, cannot be redeclared or reassigned, not hoisted

// same varaible name with different data types
// let data = 42; // number
// console.log("\nData as number:", data);

// var data = 20;  // redeclaring with var