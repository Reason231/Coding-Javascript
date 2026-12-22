// Hoisting means without declaration ,function , variables and classes output can't be succed successfully. javascripts only hoists declaration but not initilization it means that output would be undefined or error


console.log(xyz)  //output will be undefined becuase the valuue is not declared yet
var xyz=10;  //output undefined


console.log(a)
let a = 10; // output would be error while we use let or const but undefined in var, because var is a global scope

// https://www.javascripttutorial.net/javascript-hoisting/
