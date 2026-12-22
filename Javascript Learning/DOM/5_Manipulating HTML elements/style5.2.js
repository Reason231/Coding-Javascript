// insertAdjacnetHTML
let list = document.querySelector("#list");

list.insertAdjacentHTML("beforebegin", "<h2>Web Technology</h2>");
list.insertAdjacentHTML("afterbegin", "<li>HTML</li>");
list.insertAdjacentHTML("beforeend", "<li>JavaScript</li>");
list.insertAdjacentHTML("afterend", "<p>For frontend developers</p>");


//----------------------------------------------------
// replaceChild
let menu = document.getElementById("menu");

// create a new node
let li = document.createElement("li");
li.textContent = "Replaced Home";

// replace the first list item
menu.replaceChild(li, menu.firstElementChild);

//--------------------------------------------------------------------

// cloneNode

let replacelist=document.getElementById("replacedlist")
let cloneNode=replacelist.cloneNode(true)              // if it is true it will print its descendant i.e child
console.log(cloneNode)                                 // if it is false then only the selected node

//removeNoded
let removedNode=document.getElementById("removedlist")
let childNode=removedNode.removeChild(removedNode.firstElementChild)

// insertNode
let menu1 =document.getElementById("menuly")
let li1 = document.createElement('li');
li1.textContent = 'inserted things';

menu1.insertBefore(li1, menu1.firstElementChild);
console.log(menu1)