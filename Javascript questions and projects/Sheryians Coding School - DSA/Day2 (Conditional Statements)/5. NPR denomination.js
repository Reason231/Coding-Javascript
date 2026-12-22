// Suppose that we have the Rs 2550
// In the Nepal we have the Rs 1000,500,100,50,20,10,5 notes
// Now that we have to find how much multiple of notes require to match the Rs 2550
// For example: The answer of Rs 1500 will be Rs 1000*2,500 and 50



let amt=2554

// We shouldn't use the if/else cause we need to run all the if conditions
if(amt>=1000){
    console.log("1000 multiple of notes: " + Math.floor(amt/1000)) // Multiple of notes
    amt = amt % 1000  // Remaining balance
}
if(amt>=500){
    console.log("500 multiple of notes: " + Math.floor(amt/500)) // Multiple of notes
    amt = amt % 500  // Remaining balance
}
if(amt>=100){
    console.log("100 multiple of notes: " + Math.floor(amt/100)) // Multiple of notes
    amt = amt % 100  // Remaining balance
}
if(amt>=50){
    console.log("50 multiple of notes: " + Math.floor(amt/50)) // Multiple of notes
    amt = amt % 50  // Remaining balance
}
if(amt>=20){
    console.log("20 multiple of notes: " + Math.floor(amt/20)) // Multiple of notes
    amt = amt % 20  // Remaining balance
}
if(amt>=10){
    console.log("10 multiple of notes: " + Math.floor(amt/10)) // Multiple of notes
    amt = amt % 10  // Remaining balance
}
if(amt>=5){
    console.log("5 multiple of notes: " + Math.floor(amt/5)) // Multiple of notes
    amt = amt % 5  // Remaining balance
}

if(amt<5){
    console.log("1 multiple of notes: " + amt)
}


