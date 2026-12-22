// class inheritance is a way for one class property to extend another class.
//extend keyword is used to extend another class
// super keyword is used in child class which is used to call parent constructor or parent class method.you can understand from exmaple 5
// Note: See the js OOP practice to understand clear about the class



//Example 1
class animal{
    name;
    type;
    country;

    constructor (_name,_type,_country){
        this.name=_name
        this.type=_type
        this.country=_country
    }
}

class kurieBhadar extends animal{                     // Here it takes all the function and properties of animal class.In other words animal ko saab property haru aafno ma paste garyo
    
}

let specsAnimals=new animal("Monkey","mamalia","Nepal")
console.log(specsAnimals)
let specsKurieBhadar=new kurieBhadar("EnglihMonkey","mamalia","USA")
console.log(specsKurieBhadar)



//-----------------------------------------------------------------------------------------------------------------------------
// Example 2
class Database{
    connection=()=>{
        console.log("I am in connection")
    }
}

class User extends Database{
    register=()=>{
        this.connection()
    }
}
const userObj=new User()
userObj.register()



//----------------------------------------------------------------------------------------------------------------------------
//Example 3
class Database{
    connection;
    
    constructor(){
        console.log(this.connection="connected")
    }
}

getConnection=()=>{
    return this.connection
}

class User extends Database{
    getConnection=()=>{
        return this.getConnection
    }
}

const userObj1=new User()
userObj1.getConnection()



//-----------------------------------------------------------------------------------------------------------------------------
//Example 4 that is overriding class methods through the use of super keyword

class UserForm{
    name;
    address;
    contact;

    constructor(_name,_address,_contact){
        this.name=_name
        this.address=_address
        this.contact=_contact
    }

    signUpReward(){                                                            // These are functions/methods of class
        console.log("Thank you for signing up to our platform")
    }

    termsandCondition(msg){
              console.log(msg)
    }
}


class user1 extends UserForm{
    constructor(_name, _address, _contact) {                     // if you want to get the function of userform in this class
        super(_name, _address, _contact);                        
        this.signUpReward();
        this.termsandCondition("Bot you are now under. Who said you to fill up the form without reading terms and condition");
    }
}

// userForm.signUpReward()  you can't directly call the function in classes. if you want then write static in front of signup at top
let users=new user1("Reaosn","Bhotebahal","9813164789")
console.log(users)

// Upto here we have done "TOP DOWN APPROACH ASSIGMENT"
// A ==>B ==>C ==>D   // means the methods are passing from top to bottom ie parents to child




//-----------------------------------------------------------------------------------------------------------------------------
// Accesibility is "BOTTOM TOP APPRACH"
// A <==B <==C <==D   i.e from child to parent throught the use of super



// example 5 use of super that is calling the constructor of parents from child

class car{
    constructor(){
        console.log("parent class")
    }
}

class Model extends car{
    constructor(){
        super();                              // here we have access the parent constructor
        console.log("child class")
    }
}
let mycar= new Model();                       // by calling only model child we can access the parent constructor through super



// example 6 that is passing the argument

class bike{
    constructor(model1){
        console.log(model1)
        
        
    }
}

class Model extends bike{
    constructor(model1){
        super(model1);
        console.log(model1)                              
    }
}
let mybike= new Model("duke 200");  


// example 7 that is calling the same function of both parent and child

class parents{
    show(){
        console.log("this can't be used if you want to call the parent function")
    }
}

class child extends parents{
    super(){
        super.show()                // here we acces the parents function having the same function
    }
}
let childOutput = new child()
childOutput.show()