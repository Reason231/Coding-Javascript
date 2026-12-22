// ## Reverse a number

let n=1234
var reversed=0

while (n>0){
    var remaining=n%10
    reversed=reversed*10+remaining
    n=Math.floor(n/10)
}

console.log(reversed)