// For Loop
// ## Snytax
// for (start;end;change){}

for (var i=1;i<=3;i++){
    console.log(i+". Hello I")
}

// ## Variable updated after the loop finished 
let j=1
for(;j<=3;j++){
    console.log(j + ". Hello J")
}
console.log(j+" outside of condition J")



// ## Variable is not updated for outside if you use let, but var can.
for(var m=1;m<=2;m++){
    console.log(m+". Hello m")
}

console.log(m + ". from outside m")


// for (let l = 5; l >=3 ; l--) {
//         console.log(l + ". Hello L")
// }

// Here the "l" is not global variable so it will give error
// console.log(l)


// ## Loop is valid but it will go infinite
// for (var k=1;k<=3;){
//     console.log(k)
// }

// for (var k=1;;){
//     console.log(k)
// }


