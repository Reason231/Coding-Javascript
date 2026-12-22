// createElement
let div=document.createElement("div")     // it creates the html tag for js only
div.innerHTML="<p>Konnichiwa</p>"         // it add the tags inside the div
document.body.appendChild(div)            // it adds the js own created html tag to the browser
div.id="ticket"
console.log(div)

//appendChild
let menu=document.getElementById("menu")
let list=document.createElement("li")             // it created the list
list.innerHTML="Contact"
menu.appendChild(list)                            // it adds list i.e li at last

// textContent
let theTexts=document.getElementById("texts")
console.log(theTexts.textContent)            // it doesn't follow css so we see project
console.log(theTexts.innerText)              // it follows css so we don't see project
theTexts.textContent="Added text"            // text can be added 

// innerHTML
// Retriving html content
let html=document.getElementById("HTML1").innerHTML;
console.log("Retrive html content:",html)

// adding new html content
let html2=document.getElementById("HTML2")
html2.innerHTML="<h4>New html content from js </h4>"