// ## Sum of digit of all the numbers


var number=456
var sum=0
// Math.floor(456 / 10) = 45 remaining
// Math.floor(45 / 10) = 4 remaining
// Math.floor(4 / 10) = 0 remaining 
// So, it will continue to run the code, until the last 0

while (number>0){
    var remaining = number % 10 // Extracts the last digit
    sum+=remaining              // Add the last digit to sum
    number = Math.floor(number / 10) // Removes the last digit
}
console.log(sum)