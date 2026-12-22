// Simple example
let btn1=document.getElementById("btn1")

btn1.addEventListener("click",function(){
    alert("The object is clicked")
})

// Event object
let btn2=document.getElementById("btn2")

btn2.addEventListener("click",function(e){
    console.log(e)           // it prints the event object
})

// Mutliple events
let btn3=document.getElementById("btn3")

btn3.addEventListener("click",()=>{
    alert("The object is clicked")
    console.log(event.type)
})

//Removing events

let btn4=document.getElementById("btn4")

btn4.addEventListener('click',()=>{
    console.log("I am console1")
})

btn4.addEventListener('click',()=>{
    console.log("I am console2")
})
//-----------------------------------------------------
let handler3=()=>{                                // we have to assin event to a variable that need to be remove
    console.log("I am console3")
}
btn4.addEventListener('click',handler3)
// --------------------------------------

btn4.addEventListener('click',()=>{
    console.log("I am console4")
})

btn4.removeEventListener('click',handler3)
