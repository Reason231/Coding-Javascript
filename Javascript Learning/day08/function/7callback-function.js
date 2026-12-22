
// example1
function sayHello(){
    console.log("Hello world")
}

function add(num1,num2,callback){   // here we store the sayHello function in this add function ie (callback) 
    console.log(num1+num2)
    callback();   // it is used to call the callback which has the value of sayHello function
}
let a=10
let b=20
add(a,b,sayHello)

// to summarize above example
// aauta function cha sayhello vanni ra aarko function cha add vanni so total ma dui oota function
// add function ma sayhello function ko lagi aauta parameter banayo which is named as callback
// tespachi tyo callback lai call garyo hami lea cause it needs to call in order to be print
// tespachi hami lea add argument ma sayhello vanni function ma pathayo ra tyo gayera mathi ko parameter ma store vo as call back.
// so this is callback jasma function lai aarko function ma as a parameter pass garna milcha

// ---------------------------------------------------------------------------------------------------------------------

// Example 1.5 that is basic callback
function greet(name, callback) {
    console.log("Hello, " + name + "!");
    callback();  // here we call the callback so this will have the output of saygoodbye
}

function sayGoodbye() {
    console.log("Goodbye!");
}

greet("Alice", sayGoodbye);

// ---------------------------------------------------------------------------------------------------------------------



// example 2 that is multiple callbacks 

function goodbye(){
    console.log("bhaag mula")
}

function greeting(){
    console.log("Konnichiwa")
}

function welcome (good,bad){
    good();
    bad();
}
welcome(goodbye,greeting)


// ---------------------------------------------------------------------------------------------------------------------
// example 3 that is advantage of callback
function user1(){
return "Reason"
}
function user2(){
    return "warrior"
}
function user(words,name1,name2){
    console.log(words +" "+ name1())
    console.log(words+" "+ name2())
    
}
let bhanai="The student of zoro school is:"

user(bhanai,user1,user2)

// from here we can see that user function can be used for both the user1 and user2 function. in other words callback lea garda hami lea user function lai ekcoti matra use dui oota function tesma nai jodyo


// ---------------------------------------------------------------------------------------------------------------------
// exmaple 4 that is creating a function under the argument of another function
function who(who1,who2,who3){
    console.log(who1+" "+who2+" "+who3())  // here we called who3 function
}

let me1="It's me 1"
let me2="It's me 2"
who(me1,me2,function(){return "It's me 3"})  // here we can see that we created another function in the argument of who function. This is anonymous function so   no name