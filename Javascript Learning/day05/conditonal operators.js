// conditional / ternary operator
// It is known as single line if/else statement
// it should be in 1 statment and statment can be in many lines
// it should be written in this way
// condition ? expression1(if output) : expression2(else output)

let x = 10
let y=(x<9) ? "yep" : "nope"  // yes is true and nope is false 
console.log(y)  // nope cause it is false

let realAddress1 = "Bhotebahal"
let realAddress2 = "teku"
let address=(realAddress1==realAddress2) ? "It is real address" : "It is not real address"
console.log(address)




// nesting and making 1 statement in multiple line
let a1=6
let b1= 5
let c1 = 7
const d = (a1 < b1) ? "It is greater" : ( // tespachi greater : smaller compare garyo . so tala ko paila compare garcha then this line
  e=(b1>c1) ? "It is greater": "It is smaller" // paila yo statement ko greater ki smaller hercha, result=smaller aayo
)
console.log(d) 



//chatgpt examples
let a = 10;
let b = 20;
let c = 30;

// Example 1
const result1 = (a > b) ? "a is greater" : ((b > c) ? "b is greater" : "c is greater");

// Example 2
const result2 = (a > b) ? ((a > c) ? "a is greater" : "c is greater") : "b is greater";

// Example 3
const result3 = (a > b) ? ((a > c) ? "a is greater" : "c is greater") : ((b > c) ? "b is greater" : "c is greater");

console.log(result1); // Output: c is greater
console.log(result2); // Output: c is greater
console.log(result3); // Output: c is greater


