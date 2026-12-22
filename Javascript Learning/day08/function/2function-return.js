// ## The use of return in function

// Example 1
// Without return it would be undeifned
function avgNumbers(a,b){
    // Hami lea ya return use garena so avg ko value task perform gare pachi ko value avg call gareko thau ma jadaina, means the value will not be return to the down caller . In other words avg ko task perform garera 60 aayo rea value ra tyo value lai avg ma rakhyo ra tala pass garyo caller lai, so we use return function.
    avg = (a+b)/2;
}
let e=100
let f=20
let avgs = avgNumbers(e,f)
console.log(avgs)  // Output:Undefined cause tyo avg ko task perform gare pachi feri tala caller ma aayena
// console.log("The average number is",avgNumbers(e,f))


// With return
function averageNumbers(a,b){
    average = (a+b)/2;
    return average;
    // We need return when we assign this to the vairables like the average in the upper example
}

let g=100
let h=20
let avges = averageNumbers(g,h)
console.log(avges)
// console.log("The average number is",avgNumbers(e,f))




// Example 2
// Without return
function say(message) {
    console.log(message);
}

let result = say('Hello');
console.log('The result is:', result);


// With return
function say1(message1) {
    console.log(message1);
return message1;                              
}

let result1 = say1('Hello');  // here it gives output hello cause the above has console
console.log('The result is :', result1); // here it gives undefined cause result ko value feri result lai return gareko chaina ni



// Example 3
// return  ends the function execution
function division(num1,num2){
    let div = num1/num2
    return div    // After this , tala jati lekhe pani kaam gardaina
    let num3=10
    let num4=20
}


function multiplication(mult1,mult2){
    return mult1*mult2
}
console.log((multiplication(7,7)))