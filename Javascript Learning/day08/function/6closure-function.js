// Lexical scoping
let name = 'John';  

function greeting() { 
    let message = 'Hi';
    console.log(message + ' '+ name);
}
greeting()
// In this example:

// The variable (name) is a global variable. It is accessible from anywhere including within the greeting() function.
// The variable (message) is a local variable that is accessible only within the greeting() function.
// If you try to access the message variable outside the greeting() function, you will get an error.



// -------------------------------------------------------------------------------------------------------------------------

//  closure that is function under function
function user(){
    function username(){
        console.log("Reason Khadgi")
    }
    username();
    console.log("First user")
}
user();


function caste(){
    var caste1="Khadgi";
    function jaat(){
        let reasonCaste="Shahi"
        console.log(reasonCaste)
    }
    jaat()
    caste1="Maharjan"  //At here caste1 is changed. It is only possible because it is top of console.log so it got reassign
    console.log(caste1)
}
caste()

function function1(a,b){
    const sum=a+b
    function function2(c,d){
        multiplication=c*d
        console.log(`The multiplicaton is: ${multiplication}`,)
    }
    console.log(`The sum is: ${sum}`)
    function2(5,10)
}

function1(10,10)