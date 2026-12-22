// selecting parent node
let txt=document.querySelector(".text")
console.log(txt.parentNode)

//selecting child element
let parent=document.querySelector(".parents")
console.log(parent.firstElementChild);
console.log(parent.lastElementChild)

//selecting all child element
let allparent=document.querySelector(".allparents")
console.log(allparent.childNodes)

//selecting next and previous siblings
let second=document.querySelector(".second")
console.log(second.nextElementSibling)
console.log(second.previousElementSibling)