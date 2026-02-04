// template literals
// back tick (`) is used to define template literals

let msg = `Hello, welcome to Playwright Jan 2026 Practice!`;
console.log(msg);

// multi-line strings
let multiplelines = ` this is my js code first line 
second line 
third line`;

console.log(multiplelines); 

console.log(`Hi it's a beautiful day! to learn JS `); // using single quote inside template literal
console.log(`The result of 5 + 10 is ${5 + 10}`); // embedding expression inside template literal

console.log(`The current date and time is: ${new Date()}`); // embedding expression inside template literal

let playerName ='Virat Kholi';
console.log(`The best cricketer in the world is ${playerName}`); // embedding variable inside template literal

console.log(`The length of playerName is ${playerName.length}`); // embedding property inside template literal

console.log(`//button[text()='${playerName}']`); // embedding variable inside template literal for xpath usage

let n1=100;
let n2= 200;
console.log(`The sum of n1 and n2 is ${n1 + n2}`); // embedding expression inside template literal
console.log(`Sum of n1:${n1} and n2:${n2} is ${n1+n2}`); // embedding multiple variables and expression inside template literal

let str = `This is senthil here`;
console.log(`The uppercase of str is ${str.toUpperCase()}`); // embedding method call inside template literal
console.log(typeof str)

// '' or " " can be used to define string literals but they do not support embedding expressions or multi-line strings without escape characters. 
// Template literals provide a more convenient and readable way to work with strings in JavaScript, 
// especially when you need to include variables or expressions within the string."

// dynamic string are backtick  --> ``
// ${} placeholder for dynamic content inside template literals
 