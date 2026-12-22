// 1. Length  => returns the string length
// Note: Length doesn't contain the Parenthesis()
let a="Reason"
console.log("The length of String (Reason) is "+a.length)

// 2. slice(start,end)  => Extract substring (means extracting the little part of string)
let b="Sheriyans"
console.log(b.slice(5,9))         // From the front 
console.log(b.slice(-4,b.length)) // From the back


// 3. substring(start,end)
// It is same like the slice one, but it takes only the positive one
let c="Mrigashira"
console.log(c.substring(1,4))


// 4. toUpperCase()
let d="small"
console.log(d.toUpperCase())


// 5. concat()
let e="front"
console.log(e.concat(" ", "and"," ", "back"))


// 6. trim()
// It removes spaces from both sides, but not in the middle
let f="   no      Space         "
console.log(f.trim())
 

// 7. indexOf(substring)
// Returns the first index of substring

// 8. lastIndexOf(substring)
// Returns the last index of substring


// 9. includes(substring)
// checks if substring exists
let data="hello"
console.log(data.includes("h"))

// 10. startsWith(substring)
// checks if string starts with substring

// 11. endsWith(substring)
// check if string ends with the substring

// 12. replace(old,new)
// It replaces the strings

// 13. replaceAll(old,new)


// 14. split(separator)
// splits string into an array

// 15. charAt(index)
// returns character at index
let y="data"
console.log(y[2])
console.log(y.charAt(2)  )


// 16. charCodeAt(index)
// returns unicode value of character 
// It is needed in the web development, ask to chatgpt for why
let z="Abcd"
console.log(z.charCodeAt(1))


// 17. String.fromCharCode(index)
// It converts the ASCII value into string
// zi => alphabet ASCII value
let zi=97
console.log(String.fromCharCode(zi))  


// 18. Formatting Date
const date=new Date()
const formattedDate=date.toLocaleDateString()
const formattedTime=date.toLocaleTimeString()
console.log(`The formatted date is ${formattedDate} and the time is ${formattedTime}`)


// 19. Converting into JSON string for the localStorage because localStorage requires string only
// It is required for storing an array in localStorage
const arrays = [1, 2, 3]; 
localStorage.setItem("Data", JSON.stringify(arrays)); // Convert to string and store 
// Output => "[1,2,3]"



// 20. Converting JSON string into object
// It is required for retrieving and parsing the array from localStorage
const storedData = localStorage.getItem("Data"); // Get the stored string
const parsedData = JSON.parse(storedData); // Convert back to an array
console.log(parsedData); // Output: [1, 2, 3]


