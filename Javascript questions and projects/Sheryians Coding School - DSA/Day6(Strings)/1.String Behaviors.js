// ## In JavaScript, strings are not arrays, but they behave similarly in some ways

// 1. Strings Behave Like Arrays in Some Ways
let s="Reason"
console.log(s[1])


// 2. Strings Are Immutable
// A string is not an array of characters. Unlike arrays, you cannot modify individual characters directly.
let name = "ReasonName";
name[0] = "T";  // ❌ This will NOT change the string
console.log(name); // Output: "Reason"


// 3. Strings Do Not Have Array Methods That Modify Data
// let s1 = "Hello";
// s1.push("!");  // ❌ TypeError: s.push is not a function


// 4. Converting Strings to Arrays
let s2 = "Reason";
let arr = s2.split("");  
console.log(arr); // Output: ["R", "e", "a", "s", "o", "n"]

arr[0] = "T"; 
console.log(arr.join("")); // Output: "Teason"

