// Seeing the attributes of HTML through JS

let attri=document.getElementById("username")
console.log(attri.attributes)                        // it shows all attributes 

//getAttribute() method
let attri1=document.getElementById("username1")
console.log(attri.getAttribute("placeholder"))        // it gives us the value of placeholder

//setAttribute method
let attri2=document.getElementById("username2")
attri2.setAttribute("selfattribute","added attribute")
console.log(attri2)

//hasAttribute method
let attri3=document.getElementById("username3")
console.log(attri3.hasAttribute("placeholder"))    // true cause we have placeholder attri
console.log(attri3.hasAttribute("class"))          // false cause we don't have class attri

//removeAttribute
let attri4=document.getElementById("username4")
attri4.removeAttribute("placeholder")    // it removes placeholder atttribute