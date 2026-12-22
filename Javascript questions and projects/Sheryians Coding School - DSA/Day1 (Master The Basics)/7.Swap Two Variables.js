// Swap Two Variables via 3 methods
// 1. Swap with extra variable
let swap1=10
let swap2=20
let copiedSwap1=swap1 // It has the previous data of swap1

swap1=swap2          // It updates the value (swap1=20)
swap2=copiedSwap1   // It updates the value from the oldSwap1 value (swap2=10)
console.log(swap1,swap2)

// 2. Swap with the calculations
let c=10
let d=20

c= c+d  // 30
d= c-d  // 10 (30-20)
c= c-d  // 20 (30-20)
console.log(c,d)

// 3. Swap using the destructuring method
let e=10;
let f=20;

[e,f] = [f,e]
console.log(e,f)