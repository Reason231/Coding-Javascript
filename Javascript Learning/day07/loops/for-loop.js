for (let i = 0; i < 10;i++) // for loop 0 to 9 ie 10 numbers
    console.log(i)


let name= "Rijan"
for (let a = 0; a < 5; a++)
    console.log(`${name}${a}`)   // for loop with string characters


for (let b = 5; b <51; b*=2)
    console.log(b)  // for compound multiplication

for (let c = 8; c < 81; c += 8)
    console.log(c) // for mulitplication of 8



//---------------------------------------------------------------------------------------------------------------
// for in 
let array=[1,2,3,4,5,6]
for(let total in array)
console.log(total)  // it counts/shows the index of array

let object={
    user1:{name:"rijan",class:"frontend"},
    user2:{name:"warrior",class:"gamer"}
}
for(let keys in object)
    console.log(keys)  // it shows the keys of object


//---------------------------------------------------------------------------------------------------------------
// for of . takes the value/data of array/object
let firstName=["Riza","Ram","Shyam"]
for (let fullName of firstName){
    fullName+=" "+"Khadgi"
    console.log(fullName)
}

let users={
    firstUserProfession:"Teacher",
    secondUserProfession:"Coder"
}
for (let profession of users.firstUserProfession ){
    console.log(profession)
}

let numbers=[10,20,30,40]
for(let i of numbers){    // it takes the value of numbers
    i+=5  
    console.log(i)
}

let alpha= [ "a" , "b","c"]
for(let bets of alpha){   
    console.log(bets)
}

let schoolNames="hello"
for (let names of schoolNames){
    console.log(names)
}

//------------------------------------------------------------------------------------------------------------------
// forEach is same as for of that is used to itterate every element of data

// for each vs for of is that foreach can't be used in strings where as for of can
// let schoolNames1="hello"
// schoolNames1.forEach((element) => {
//     console.log(element)
// });

let places=["teku","kirtipur"]
places.forEach((element,index) => {
    console.log(element+" "+index)  // it prints data as well as index
});