// ## Sum of "n" natural numbers
var pr=prompt("Enter a number")

// If the user cancels the prompt
if(pr===null){
    alert("You have cancelled the prompt")
}

else {
    var n=Number(pr)

// If the user doesn't put the number
if(isNaN(n)){
    alert("Please write a number, we don't accept the string")
}
else{
    if(n>0){
        var sum=0
        for(var i=1;i<=n;i++){
            sum+=i;
        }
        console.log(sum)
    }
    else{
        alert("Number should be positive and more than 0")
    }
}
}
