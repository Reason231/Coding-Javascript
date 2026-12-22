var fullname ="Rijan"
// var 1full name "This is mistake"
console.log(fullname)

var address; //giving container space to put value
address = "Bhotebahal";
console.log(address)

var a=10;
var a=20;// var can redeclare the values 
console.log(a) // output would be 20

let b=110 //let can't  be redeclare but value can be changed
b=130 //but it can be updated
console.log(b)


//The example of var as a global scope
    var x=10;
    console.log(x)
    {  // starting of scope
         x=30;
        console.log(x)  //output 30
    }  //ending of scope
    console.log(x)  // output 30 because it get redeclare


    // The example of let as blocked scope
    let y=200;
    console.log(y)
    {
         y=250;  //value god updated
        console.log(y)  //output=250 
    }
    console.log(y) // output 250 


    //
        var a=10
    console.log(a)  // 10

    {
        let a=13
        console.log(a) //13
    }

    console.log(a) //10
    
    // 
    let x=100
console.log(x)

{
    let x=200
    console.log(x)
}

console.log(x)