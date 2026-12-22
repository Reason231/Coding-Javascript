// It provides the number of letter occurs
// Example => "hello", h-1, e-1, l-2,o-1 times occur


// Approach of solving
// 1. Take the ASCII value of character, like a-97 value
// 2. Create the 97th index, and add the 1 value
// 3. If the "a" letter comes again, then the 97th index value again increases by +1 => total value will be 2 now

// Method 1 
let s="hello"

// The ASCII value is upto the 128 including the small and capital letters, so it creates the 128th indexes.
// Initial value of all index is 0 
let arr=new Array(128).fill(0)

for(let i=0;i<s.length;i++){
    // Step 1
    let index=s.charCodeAt(i)
    // Step 2 & 3
    arr[index] = arr[index] + 1
}

// Retriving the data
for(let i=0;i<arr.length;i++){
    // Yesle chai aaba kun kun letters ko index value bareko cha tyo matra filter garera dincha
    if(arr[i]>0){
        // It converts ASCII value to strings
        console.log(String.fromCharCode(i)+" appears at " + arr[i]+" times")
    }
}

console.log("--------")


// Method 2
let value = "hello";

// The ASCII value is up to 128, so create an array of size 128
let arr1 = new Array(128).fill(0);

// Count occurrences of each character
for (let i = 0; i < value.length; i++) {
    let index = value.charCodeAt(i);
    arr1[index] += 1;
}

// Retrieve and print character counts in the order they appear
// printed is a Set that stores characters that have already been printed.
// Since a Set only stores unique values, it helps to avoid printing duplicate characters.
let printed = new Set();
for (let i = 0; i < value.length; i++) {
    let index = value.charCodeAt(i);


// Read the readme file for the explanation
    // Print only if the character hasn't been printed before
    if (!printed.has(value[i])) {
        console.log(value[i] + " appears at " + arr1[index] + " times");
        printed.add(value[i]);
    }
}


