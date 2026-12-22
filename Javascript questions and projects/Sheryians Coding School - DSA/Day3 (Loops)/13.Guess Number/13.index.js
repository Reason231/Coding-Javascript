let random=Math.trunc(Math.random()*100 + 1)
console.log(random)

let guess;
// It will loop until the user doesn't give the correct number
while(guess!==random){
    guess=Number(prompt("Guess the number"))
    if(isNaN(guess) || guess<1 || guess>100){
        console.log("Try again between 1 and 100 & with number")
        continue
    }
    else if(guess>random){
        console.log("Too high, Try again")
    }
    else if(guess < random){
        console.log("Too Low, Try again")
    }
    else{
        console.log("Congratulation 😒😒 and number was ", guess)
    }
}
