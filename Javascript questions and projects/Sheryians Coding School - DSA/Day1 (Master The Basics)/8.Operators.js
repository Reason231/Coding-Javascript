// ## Operators
// 1. Arithmetic Operators
// a. "+"
let a=12
let b=12
console.log(a+b)

// b. "-"
let c=10
let d=8
console.log(c-d)

// c. "/" (divisor)
let e=12
let f=5
console.log(e/f)

// d. "*" 
let mult1=5
let mult2=5
console.log(mult1*mult2)

// e. "%" (Mod)
let g=12
let h=5
console.log(g%h) // Remainder is 2

// Q. How to take-out the last number from any variable
let number1=12345
console.log(number1 % 10)

// Q. How to take-out all the number except the last variable
let number2=891
console.log(Math.floor(number2/10))


// 2. Relational Operator
// == === > < <= >= != !== 


// 3. Logical Operator 
// && || 
console.log(10>6 && 6>4)
console.log(10>6 || 6>7)

// 4. Urinary Operator
// ++(Increment ) --(Decrement) 
// a. ++ (Increment)
// i. Pre increment
let n=10
console.log(++n)

// ii. Post increment
let m=10
console.log(m++)

// ii. -- Decrement
let o = true // 1
o--
console.log(o) // 0

// We can't do this 
let p=10++
console.log(p)

let q=10
let r= ++(q++)
console.log(r)

