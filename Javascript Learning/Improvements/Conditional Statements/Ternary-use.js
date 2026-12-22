const age=18

// We should avoid these if-else, if we are writing for the simple
if(age >=18){
    console.log("Adult")
}
else {
    console.log("Minor")
}

// Instead use the ternary-operator
console.log(age ? "Adult" : "Child")

