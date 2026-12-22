// A Strong Number is a number where the sum of the factorials of its digits is equal to the number itself.
// Example : 145 is a strong number

var n=145
var sum=0
var copyN=n

while(n>0){
    var remaining=n%10; // Extracts the last digit

    // After the sum, it again declares the factorial=1 for the new factorial
    var factorials=1;   
    for(var i=1;i<=remaining;i++){
        factorials=factorials*i
    }
    sum=sum+factorials // It sums the previous and current factorials
    n=Math.floor(n/10) // Removes the last digit
}

if(copyN === sum){
    console.log(`${copyN} is the strong number as ${copyN} == ${sum}`)
}
else{
    console.log(`${copyN} is not strong number as ${copyN} != ${sum}`)
}

