// It pickups the highest element from the array
let arr = [10,2,100,55]
let maxElem=arr[0]

for(let i=1;i<arr.length;i++){
    if(arr[i]>maxElem){
        maxElem=arr[i]
    }
}

console.log(maxElem)