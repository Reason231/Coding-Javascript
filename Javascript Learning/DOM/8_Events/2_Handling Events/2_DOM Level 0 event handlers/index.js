let btn=document.querySelector("#btn")

btn.onclick=function(e){    // e represents the event object
    alert("cliked")
    console.log(e.type)
    console.log(e.clientX)  // it represents in which x axis mouse is clicked
};