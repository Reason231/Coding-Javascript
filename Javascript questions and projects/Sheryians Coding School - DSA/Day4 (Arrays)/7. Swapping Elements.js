// In this question, we will arrange the "0" elements in the left side and "1" elements in right side
// We are going to use the two-pointer algorithm
// In this method, i placement are swapped with the j placement if the element is "0" . Vanna lea j=2nd ma cha vane "0" 4th ma cha so i will be 4 and j will also be 4.
// If the element is "1" then the i placement will only be increased while j being in the same spot. Vanna lea "1" 5th ma cha so i will be 5 but the j will only be 4
// Video Explanation is at the 58:48


let arr = [1,1,0,1,0,1,1,0,0]

let i=0,j=0

while(i<arr.length){
    // If arr[index] like arr[2] == 0 then the code will run 
    if(arr[i] == 0){
        let temp = arr[i]  // 0 chai aauta temp variable ma store vayo
        arr[i] = arr[j]    // 0[i] chai aaba 1 lea replace vayo [j]
        arr[j] = temp      // temp ma vako 0 variable, aaba j ko thau ma replace vayo
        j++
    }
    i++  // i value increases no matter what.
}

console.log(arr)