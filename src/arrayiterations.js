let num =[10,20,30,40]; // range = 0-3, lenght = 4
// to print all the values of array: use for loop

for (let i=0; i<=num.length;i++){
    console.log(num[i]);
}

console.log("---for..of for values---");
// for..of loop - to iterate value 
for (let e of num){
    console.log(e);
}

console.log("---for..in for index----");
// for..in loop: - to iterate the index
for(let k in num){
    // console.log(k);
    console.log(k + " = " +num[k]);
}
console.log(typeof(num));

console.log("-------");
let empData =['Senthil', 30, 'SDET', 'IBM',12.33,true];
for(let e of empData){
    console.log(e);
    if(e === "SDET"){
        console.log("10% hike");
        break;
    }
}

console.log("-----for -reverse ");

for(let i = empData.length-1; i >=0 ;i--){
    console.log(empData[i]);
}

/// Assignemnt - print reverse the array - usin for..of