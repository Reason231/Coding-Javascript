// ## Factorial  of "n" natural numbers
// ## Method 1
// var pr=prompt("Enter a number")

// // If the user cancels the prompt
// if(pr===null){
//     alert("You have cancelled the prompt")
// }

// else {
//     var n=Number(pr)

// // If the user doesn't put the number
// if(isNaN(n)){
//     alert("Please write a number, we don't accept the string")
// }
// else{
//     if(n>0){
//         var factorial=1
//         for(var i=1;i<=n;i++){
//             factorial*=i;
//         }
//         console.log(factorial)
//     }
//     else{
//         alert("Number should be positive and more than 0")
//     }
// }
// }

// ## Method2 (Recursive function) =>  A function is called recursive when it calls itself to solve a smaller instance of the same problem.
function factorial(n){
    return (n==0 || n==1) ? 1 : n*factorial(n-1)
}

console.log(factorial(5))

// # How it works
// factorial(5) = 5 * factorial(4)
// factorial(4) = 4 * factorial(3)
// factorial(3) = 3 * factorial(2)
// factorial(2) = 2 * factorial(1)
// factorial(1) = 1  (Base case)
