// ## Method 1 with Extra Space (Not optimized)

let arr = [10,20,30,40,50]
let temp=new Array(arr.length)

let j=0
for (let i = arr.length-1; i >=0; i--) {
    temp[j] = arr[i]
    j++
}

console.log(temp)



// ## Method 2 (Two-Pointer Algorithm)
// Video Explanation is at the 52:00
let arr1= [100,200,300,400,500,600]
let i=0, k =arr1.length-1  // k is last one 


while (i < k){
    // Temp lea chai first item backup lincha
    let temp=arr1[i]

    // Yesle chai first item lai last lea replace garcha
    arr1[i] = arr1[k]

    // last item chai first item backup lea replace garcha
    arr1[k] = temp
    i++
    k--
}
console.log(arr1)