// Objects can be access in two ways


let animals = {
    name:"Lion",
    age:"21",
     class:"strict"
}
console.log(animals['name']) // Method 1 similar to array
console.log(animals.age)  // Method 2 




// #Problem of array solved in 0bjects

let index1={
    name:"Reason",
    age:"alive",
    role:"Berojgar"
}

const index2={
    name:"Season",
    age:"alive",
    role:"Non-berojgar"
}

if(index1.age === index2.age){
    console.log("The objects are same")
}
else{
    console.log("The objects are not same")
}
 
// While we compare these two , they are equal due to the presence of keys. In array, index values are comapred but in object keys are compares so the keys of two data are same



// #Object under object
let index3 = {
    name: {
        first_name: "zoro",
        middle_name: "",
        last_name:"kawasaki"
    },
    role:"Katana"
}
console.log(index3.name.first_name)
// consolge.log(index3)   You can see this output too in replacement of up+ 


// Array of object

let allusers = [
    { name1: "nana", class: "mage" },
    { name2: "dragon", class: "fighter" }
];
console.log(allusers[0].name1)