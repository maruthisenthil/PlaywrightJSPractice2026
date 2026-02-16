

let num =[10,20,30,40];

console.log(num[0]);
console.log(num[3]);
console.log(num[4]);
console.log(num[40]);

// lenght = 4
// li=0
// hi= length-1
console.log(num.length);

num[4]=50;
console.log(num.length);

num[10]=100;
console.log(num[10]);
console.log(num[9]);// 
console.log(num[8]);//
console.log(num);

num[8]=80;
console.log(num);
console.log("===========");
let studentName=[`Senthil`,`Naveen`];
console.log(studentName);
studentName[0] = 'Hari';
console.log(studentName);
studentName[5] = 'Siva';
console.log(studentName);


console.log("-------");
// hetrogeneous -- diiferent type ...
let empData =['Senthil', 30, 'SDET', 'IBM',12.33,true];
console.log(empData);
console.log(typeof(empData));

const p=[10,20,30];
//p[0]=200;
console.log(p);
p[3]=40;
console.log(p);

// p=[100,200]; // assignemnt to a constant variable. and replacing a whole value is not allowed.
// console.log(p);

console.log("----let array -----");
// string array - homogenious array 
let products =['macbook','imac','samsung'];
console.log(typeof(products));

let nm = Array.of(1,2,3);
console.log(nm);

let pro = Array.from("Senthil")
console.log(pro);










