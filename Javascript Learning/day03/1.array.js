//  #Without using array

// Suppose that we have to store the data of 100 employees where the data contains the information such as name, adddress , email and phone number 

let employees_name = "Luja"
let employees_address = "teku"
let employees_email = "@gmal.com"
let employees_number = "0809393"
console.log(employees_name, employees_address)

// From here we can see that to store the data of a single employee, we need to create 4 variables to store the information, so what if we need to store data of 100 employee, we need to create 400 varaibles which is alot




// # With using array

let employee1 = ["luja" , "teku" , "@gmail.com" , "0809393" ]

// from here we can see that a single array variable can store 4 data in a single line of code without needing to create 4 variables.




// # selecting the index value to print what we want
let employee2 = ["rijan" , "Bhotebahal", "@gmail.com" , "9808906708"
]
console.log(employee2[1]) // accesing the elements that we want through index 1




// # Types of array

//single dimensional array
let employee3 = ["ruja" , "teku" , "@gmail.com" , "0809393" ]

//multi dimensional array. It contains multiple array and  objects in a single array
let deep_employees = [
    ["employee1-name1", "@gmail.com", "kirtipur", "9800"],
    ["employee1-name2", "@gmail.com", "kirtipur", "9800"],
    ["employee1-name3", "@gmail.com", "kirtipur", "9800"],
    { name: "Name", class: "jdfd", roll: "fjdfjsdjf" } // Object is defined directly, not within an array
];

console.log(deep_employees[3])
console.log(deep_employees[2][0])
console.log(deep_employees[3].name)





// #Array problem

let index1 = ["Name", "class", "Roll"]
let index2 = ["class", "Roll", "class"]
if(index1[1]===index2[1]){
    console.log("The arrays are equal")
}
else{
    console.log("The arrays are not equal due to the index value")
}
// Since the value of index1 and index2 are same but since they are in different index value, it creates a problems in data structure, also array is a auto index maker so index value can't be modify . Thus to resolve this problem object can be used
