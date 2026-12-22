
// 1. Math.floor 
// It rounds down to the lowest close number 
let i=7
let j=5
console.log(Math.floor(i/j)) // 1 as the lowest close to decimal is 1


// 2. Math.ceil 
// It rounds up to the highest close number
let k=7
let l=5
console.log(Math.ceil(k/l)) // 2 as the highest close to decimal is 2


// 3. Math.round()
// It rounds-up to the highest or lowest
console.log(Math.round(10.5))
console.log(Math.round(10.4))
  
// 4. Math.trunc()
// It removes the decimal part only.
// It's similar to the Math.floor
console.log(Math.trunc(8.9))


// 5. Math.pow()
// It powers the number
console.log(Math.pow(2,4)) //2^4


// 6. Math.sqrt()
// Square root
console.log(Math.sqrt(9))


// 7. Math.cbrt()
// Cube root
console.log(Math.cbrt(27))


// 8. Math.abs()
// It converts the negative into positive
console.log(Math.abs(-5))


// 9. Math.max()
// It returns the max value
console.log(Math.max(78,65,12))


// 10. Math.min()
// It returns the min value
console.log(Math.min(5,6,9))


// 11. Math.random()
// It gives the random value from 0 to 1. That's why need to use multiplication
console.log(Math.random()*1000)


// Q. Generate OTP
// Need to add the +1000 so that it always be 4 digit
// It generates the random value from 1K to 10K(9k+1K)
console.log(Math.trunc(Math.random()*9000+1000))


// 12. toFixed()
// It takes the numbers we want after the decimal.
let num1=89.48493
console.log(num1.toFixed(2))


// 13. Math.Pi
console.log(Math.PI)


