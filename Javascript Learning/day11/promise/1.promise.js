// example 1
const ticket = new Promise((resolve, reject) => {
  const isBoarded = false;
  if (isBoarded==true) {
    console.log("You are success because the operation is fullfilled so it is resolve");
    resolve("Message");
  } else {
    console.log(
      "You are failed because the operation is rejected so it is reject"
    );
    reject("catch takes the data and gives output");
  }
});

ticket
  .then((data) => {
    console.log("Output", data); // data lea chai mathi lekheko resolve vanni called ko data lincha
  })

  .catch((data) => {
    console.log("Output", data);
  })
  .finally(() => {
    console.log("It is executed, no matter it is resolved or rejected");
  });
// output would be of reject caused the fullfillment is not done/false.

//-------------------------------------------------------------------------------------------------------------------------

// Example2
function getFood(food1, food2) {
  return new Promise((resolve, reject) => {
    if (food1 == "pizza" && food2 == "burger") {
      resolve("Yes menu contains your favourite food");
    } else {
      reject("No,menu doesn't contain your favourite food");
    }
  });
}

let foods = getFood("pizza", "burger");
foods
  .then((resData) => {
    console.log(resData); // here it takes resdata and gives output of that data
  })
  .catch((rejData) => {
    console.log(rejData);
  });
// Output would be of resolved cause the fullfillment is succeded.

//-------------------------------------------------------------------------------------------------------------------------

// example 3 from now on it is async
function delay(a,b){
    return new Promise((resolve, reject) => {
        let add = a+b
        if (add==10){
setTimeout(() => {
    resolve("The sum is 10")
}, 3000);
        }
        else{
            reject("The sum is not 10")
        }
    }
)
}
let resultDelay=delay(5,5)
resultDelay
.then((resData)=>{
    console.log(resData)
})
.catch((rejData)=>{
    console.log(rejData)
})


// example 4 that is only resolve promise
const promiseThatResolves = new Promise((resolve) => {
  // Resolve the promise with a value
  resolve("This promise is resolved");
});

promiseThatResolves.then((value) => {
  console.log(value); // "This promise is resolved"
});
