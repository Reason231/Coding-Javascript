
// 1. If-else Statement
// ##Note: "If" can run solo but "else" can't 

// else{
//     console("It can't run solo")
// }

if(12){
    console.log("It is running because it's always return true first")
}



if(12>13){
    console.log("It is true")
}
else{
    console.log("It is false")
}


// 2. Switch Case
// Use switch-case when you have multiple fixed values to compare against a single variable, making it cleaner than multiple if-else statements.

// Example 1
let day=2

// It takes the constant values
switch(day){

    // It compares the "1" value to the day value("2")
    case 1:console.log("Sunday")
    break

    case 2:console.log("Monday")
    // break is required to stop the code, after the statement is true
    // If we don't put the break, then it will run all the statement(called fall-through condition)
    break 


    // If all the values are incorrect then it will show the error
    default:console.log("Invalid number")
}


// Example 2
switch(true){
    // It will console which is first true
    case 19>6:
        console.log("19>6 is true")
        break

    case 10<9:
        console.log("10<9 is t")
}





