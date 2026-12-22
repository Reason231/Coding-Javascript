// Example 1
// Write a JavaScript function getDayName(dayNumber) that takes a number (1-7) as input and returns the corresponding day of the week. Use a switch statement to implement this. If the number is out of range, return "Invalid day number".


function getDayName(dayNumber){
    switch(dayNumber){
        case 1:console.log("Today is sunday")
        break;

        case 2:console.log("Today is monday")
        break;

        case 3:console.log("Today is tuesday")
        break;

        case 4:console.log("Today is wednesday")
        break;

        case 5:console.log("Today is thursday")
        break;

        case 6:console.log("Today is friday")
        break;

        case 7:console.log("Today is saturday")
        break;

        default:console.log("Invalid day number")
    }
}

getDayName(7)


// Example 2
// Write a function calculate(num1, num2, operator) that takes two numbers and an operator ("+", "-", "*", "/") as input. Use a switch statement to perform the corresponding mathematical operation and return the result. If an invalid operator is provided, return "Invalid operator".

function calculate(num1,num2,operator){
    switch(operator){
        case "+":return num1+num2
        
        
        case "-": return num1-num2
        

        case "*": return num1*num2
        

        case "/": return num2/num1
        

        default:console.log("Invalid operator")

    }
}


console.log(calculate(10,5,"+"))
console.log(calculate(10,5,"-"))