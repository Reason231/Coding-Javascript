// getElemenntById()
let msg= document.getElementById("message");       // we should write the id name in it
console.log(msg)

// getElementByName()
let input=document.getElementsByName("langauge")
console.log(input)

// getElementByTagName()
let heading=document.getElementsByTagName("h1")
console.log(heading)

//getElementByClassName()
// eg.1
let heading3=document.getElementsByClassName("head3")
console.log(heading3)

// eg.2
let cont=document.getElementById("container")
let msgs=cont.getElementsByClassName("msg")
console.log(msgs)

//queryselector
let que=document.querySelector(".query")    // need to add . infront just like targeting class in css
let idque=document.querySelector("#idquery")
console.log(que)     // it gives only one p while there are there
console.log(idque)

//querySelectorAll
let ques=document.querySelectorAll(".query")
let idques=document.querySelectorAll("#idquery")
let allselect=document.querySelectorAll("p,div")     // it select all tags just by adding comma
console.log(ques)
console.log(idques)
console.log(allselect)

