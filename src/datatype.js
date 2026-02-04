// data types : types of the data used in the programming

//1.primitive data types: simple | stack | not part of object/reference | fixed memory | No GC  
// number, string, boolean, null, undefined, symbol, bigint
// 1. number 
let a = 10; // integer
console.log(typeof a); // number
    
let b = 10.5;   // float
console.log(typeof b); // number

const PI = 3.14; // constant
console.log(typeof PI); // number
// 2. non-primitive data types: Objects | References | Class | Arrays | Functions | interaces | Dynamic memory | Heap
// object, array, function

// memory size  
// primitive data types: fixed memory size
// 1 byte = 8 bits
// number : 8 bytes (64 bits)
// boolean : 4 bytes (32 bits)
// string : 2 bytes per character
// null : 0 bytes
// undefined : 0 bytes
// symbol : varies
// bigint : varies

// string : '' or ""
let firstName = "Senthil ";
let lastName = "Balarajendiran";
let gender = 'M';
let isExe = 'Y';
let phno= '9876543210';

console.log(typeof firstName); // string
console.log(typeof lastName); // string
console.log(typeof phno); // string

// boolean : true or false
let isActive = true;
let isAdmin = false;
console.log(typeof isActive); // boolean

// non-primitive data types: dynamic memory size

// garbage collection
// primitive data types: no garbage collection
// non-primitive data types: garbage collection