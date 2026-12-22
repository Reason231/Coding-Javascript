let arr=new Array(5)

// Single value taker
// arr[0] = Number(prompt("Enter a number for 0 index"))
// alert(arr)


// Multiple value taker
for (let i = 0; i < arr.length; i++) {
    arr[i] = Number(prompt(`Enter the ${i} value`))
}

console.log(arr)


