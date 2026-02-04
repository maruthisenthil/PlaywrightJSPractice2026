// addition 
console.log("Addition:");
let num1 = 10;
let num2 = 20;
let additionResult = num1 + num2;
console.log(`The addition of ${num1} and ${num2} is: ${additionResult}`);

console.log(1 + 1 );

console.log(1+"1"); // string concatenation
console.log("1" + "1") // string concatenation
console.log("1" + 1) // string concatenation
console.log(10+"10") // string concatenation


// subtraction
console.log("\nSubtraction:");
let subtractionResult = num2 - num1;
console.log(`The subtraction of ${num2} and ${num1} is: ${subtractionResult}`)

console.log(1 - "1") // subtraction will convert string to number and perform subtraction
console.log("1" - 1) // subtraction will convert string to number and perform subtraction
console.log("1" - "1") // subtraction will convert string to number and perform subtraction
console.log("1" - 1) // subtraction will convert string to number and perform subtraction 

console.log("1" - "Hi") //  subtraction will convert string to number and perform subtraction, but since "Hi" cannot be converted to a number, 
//                      it will result in NaN (Not a Number)
console.log('hi' - 10)  // NaN
console.log('hi' - "hello") // NaN

// multiplication
console.log("\nMultiplication:");
let multiplicationResult = num1 * num2;
console.log(`The multiplication of ${num1} and ${num2} is: ${multiplicationResult}`)

console.log(1+"1"-1) // 10

console.log("1" * "2") // multiplication will convert string to number and perform multiplication
