// We should avoid this 
const person1={
    name:"John",
    age:"12"
}
console.log(person1.name)
console.log(person1.age)


// Rather we should destruct it for the easier access of data
const person2={
    name:"Reason",
    age:"17"
}
const {name,age}=person2
console.log(name,age)