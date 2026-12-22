// Example 1
console.log(add(49,49))
function add(a,b){
    let additon= a+b
    return additon
}

// here we call function before declaration . This is called function hositing that is using function before declaration



// Example 2
// Trying to call the function before its declaration
try {
    sayGoodbye();
} catch (e) {
    console.log(e); // Output: TypeError: sayGoodbye is not a function
}

const sayGoodbye=function () {
    console.log("Goodbye!");
};

// Calling the function after its declaration
sayGoodbye(); // Output: "Goodbye!"



// Note:
// assigment variable can't be hoisted means let and const can't be called before declaration
// Function expressions(assigment variable function) and arrow functions are not hoisted, only their variable declarations are, which are initially set to undefined.

