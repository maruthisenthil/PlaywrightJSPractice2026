let num =[
    [1,2,3],
    [10,20,30],
    [11,22,33]
];

// console.log(num[0][0]);
// console.log(num[2][2]);


// for( let i = 0; i<num.length; i++){
//     for(let j = 0; j<num[i].length;j++){
//         console.log(num[i][j]);
//     }
// }
console.log("-------");

for( let i = 0; i<num.length; i++){
    for(let j = 0; j<num[i].length;j++){
        process.stdout.write(`${num[i][j]} `)
    }
    process.stdout.write('\n')
}

console.log("jagged array");

let marks =[
    [1,2,3],
    [10],
    [20,10,30,40],
    [25,50]
];

for(let i =0; i<marks.length;i++){
    for(let j=0;j<marks[i].length; j++){
        process.stdout.write(`${marks[i][j]} `)
    }
    process.stdout.write('\n')
}