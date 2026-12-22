// Write a program in order to check if a citizen can vote or not with the precision to check if the input is string or integer.

let age="hello"
// let age=17

// Nan is called 'not a number'
// If we give the age value a string then it will give true.
if(isNaN(age)){
    console.log("Please write a number")
}
else if(age>=18){
    console.log("You can vote")
}
else{
    console.log("You can't vote")
} 

