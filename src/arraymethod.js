let num= [10,20,30,40];

console.log(num.length);
console.log(num);
num.push(50); // will add after the high index 
console.log(num);

num.unshift(1); // will add before he lower index
console.log(num);


let i = num.pop(); // will remove the high/last index value - last index value
console.log(num);
console.log(i);

num.pop();
console.log(num);
console.log(("--shift --- "));
let j =num.shift(); // remove the first index value :
console.log(j);
console.log(num);

// splice - to remove elements form anywhere .. 
let fruits = ["Apple", "Orange", "Mango","Kiwi"];
console.log(fruits);
fruits.splice(fruits.length-1,0,'berries')
console.log(fruits);


// fruits.splice(0,1,"Lemon");
// console.log(fruits);

fruits.splice(0,fruits.length);
console.log(fruits);

fruits.splice(0,2,['Lemon','Berries']);
console.log(fruits);

fruits.splice(0,0,['Ice','Apple']);
console.log(fruits);

console.log("--------");


let marks =[1,2,3,4,1,4,6,8];

console.log(marks.indexOf(1));
console.log(marks.indexOf(1, marks.indexOf(1)+1));