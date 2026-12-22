// ## Sum of n elements in array

// If we visit each element one by one then it is called the traversing element.
let arr=[1,2,2,2,2,2,2,2,2,2,2,2,2,2]
let sum=0

for (let i = 0; i < arr.length; i++) {
        sum+=arr[i]
}

console.log(sum)
