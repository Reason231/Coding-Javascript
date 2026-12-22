// Until now we have seen that function declaration is declared by naming the fucntion.

// ##Function Declaration vs. Function Expression



//Function Declaration: A function declaration defines a named function using the function keyword. It can be called before it's defined due to JavaScript's hoisting mechanism. Example:

 function greet(name) {
    return `Hello, ${name}!`;
}
console.log(greet("John")); // Output: Hello, John!


// ---------------------------------------------------------------------------------------------------------------------------

//Function expression: A function expression defines a function as part of an expression, typically by assigning it to a variable. It's not hoisted, so it must be defined before it's called.
// There are many types of function expression/function declaration and function methods.Also there's a difference between function expression and function type


//------------------------------------------------------------------------------------------------------------------
// 1st type of function expression ie anonymous function expression
// Example 1
let greeting= function (word1,word2){
   return word1+" "+word2;  // It is used so that both words can be shown in the output
}

console.log(greeting("Namaste","Nepal"))


// Example 2  
let faith= function(name){
   return "Konnichiwa" +" "+ name;
}
let anotherFaith=faith("Reason")  // assigning same function to a new variable and calling them..
console.log(anotherFaith)
// console.log(faith("Reason"))


//----------------------------------------------------------------------------------------------------------------------------
//2nd type of function expression ie arrow function 

// Example 1
let getExp=(a,b)=>{
   return a**b;
}
console.log(getExp(2,3))

// Example2
let getMutliplication=(x,y)=>(x*y); // shortcut method that is using return in a single statement .. x*y is the return function. We can use it in arrow
console.log(getMutliplication(3,2))


//--------------------------------------------------------------------------------------------------------------------------
// This is not type but just as a method so that we can use function in object that is object of function
const calculate = {
   // function expressions would only work
   addNumbers: function(a, b) {
       const c = a + b;
       return c
   },
   addNumbers1: (a, b) => {
       const c = a + b
       return c;
   }
}

console.log(calculate.addNumbers(1,2))  // 3
console.log(calculate.addNumbers1(2,3)) // 5


let obj={
   age:25,
   profession:"Coder",
    gender : ()=>{
      console.log("I am male")
   }
}
obj.gender()


//---------------------------------------------------------------------------------------------------------------------------
// array of function
let arr = [
   function func1(a,b){
      return a+b;
   },
   function func2(a,b){
      return a-b
   },
   function func3(a,b){
      return a*b
   }
]
let first=arr[0]
let ans = first(95,110)
console.log(ans)
