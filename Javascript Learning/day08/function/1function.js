// declaration of function
function username() {
  console.log("This is user 1");
}

// use of function through call]
username();
// from above we can see that first, we declared function in which task is mentioned and just below of that we call the function and the  is done.


//  ## The function without parameter
function naturalNumbers() {
  for (let i = 1; i <= 10; i++) {
    console.log(i);
  }
}
naturalNumbers();


// ## The functions with parameter
function sum(a, b) {
  // sum is the name of function.   a & b are parameters that stores the value
  console.log("The sum of two number is", a + b); // it the task of sum function
}

let c = 10;
let d = 930;
sum(c, d); // c and d are arguments



function printNumber(num) {
  // num is parameter & printNumber is the name of function
  console.log(num);
}
printNumber(29); // 99 is argument and printNumber is that we call the function
