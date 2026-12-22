// after() 
let menu=document.getElementById("menu")

let str1=document.createElement("div")
str1.textContent="Item1"
let str2=document.createElement("div")
str2.textContent="Item2"
menu.after(str1,str2)            // After using this we can see that items are added are in the browser

// append() is same like after but it becames a child of menu while the after becomes sibling it a bit confusion so better to ask sir

// prepend()
let ul=document.getElementById("list")

let li1=document.createElement("li")
li1.textContent="I am at first because of prepend so i became first child of ul parent"
ul.prepend(li1)