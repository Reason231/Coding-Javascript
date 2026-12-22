// Write a JavaScript function that takes a number as input, generates an array of numbers from 1 to a + 1, and then removes the value a from the array.

function arr(a) {
  let array = [];

  console.log(a);
  for (let i = 1; i <= a + 1; i++) {
    array.push(i);
    array
    
  }

  const newArray = array.filter((value) => value.valueOf() !== a);
  console.log(newArray);
}
arr(5);

// 
