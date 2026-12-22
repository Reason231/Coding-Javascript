//set interval is used to delay the output of a function. also it is asynchoronous cause it do not depend upon others.
// setInterval(function, delay, ...arguments);  syntax
// function is used because tyo fucntion bhitra hami lekhchau ki k chai operaton garni ho ra teslai tespachi kati samma delay garni..


// declaring setinterval using anonymous arrow function
setInterval(() => {
    console.log("Hello world")
}, 1000);

// declaring setinterval through anonymous declaration
setInterval((function (){
    console.log("this is date")
}),3000)


// decalaring setinterval thorugh declared function
function name(){
    let array=[1,2,3,4,5]
    console.log(array)
}
setInterval(name, 4000);


// chaining timeout
setTimeout(function() {
    console.log("First message after 1 second.");
  
    setTimeout(function() {
      console.log("Second message after 3 seconds.");
  
      setTimeout(function() {
        console.log("Third message after 5 seconds.");
      }, 2000); // Executes 2 seconds after the previous one
  
    }, 2000); // Executes 2 seconds after the first one
  
  }, 1000); // Executes after 1 second
  

  
  
// stoping the setInterval after some time

  let enddelay = () => {
    console.log("haha");
  };
  
  // Start the interval to run every 2 seconds
  const intervalId = setInterval(enddelay, 2000);
  
  // Stop the interval after 4 seconds
  setTimeout(() => {
    clearInterval(intervalId);
    console.log("Interval stopped.");
  }, 8000);  

  