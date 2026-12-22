let arr=[1,15,45,100,25,30,50,100,100]
let max=Math.max(arr[0],arr[1])      // From the first and second index, 15 is max
let secMax=Math.min(arr[0],arr[1])   // From the first and second index, 1 is min

for(let i=2;i<arr.length;i++){
    // if the newNumber is greater than the previousMax number
    if(arr[i]>max){
        secMax=max   
        max=arr[i]
    }
    // Mathi ko if lea chai khali aafno highest number ko lagi matra check garcha
    // Yo code lea chai saab elements check garcha for the secondHighest
    // Highest ra secHighest should not be equal
    else if(arr[i]>secMax && max !== arr[i]){
        secMax=arr[i]
    }
}

console.log(max)
console.log(secMax)






