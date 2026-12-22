// // we generally used classes instead of prototye. It is class  based
class Admin {
    // Properties (no need to declare them here in modern JS, but added for clarity)
    name;
    address;
    email;
    static role = "With static log";  // Static property, belongs to the class itself
    role="Without static log"

    // Setter for name means it puts/sets the value
    setName(_name) {
        this.name = _name;
    }
    
    // Getter for name means  it gives the value
    getName() {
        return this.name;
    }

    // Setter for address
    setAddress(_address) {
        this.address = _address;
    }
    
    // Getter for address
    getAddress() {
        return this.address;
    }

    setEmail(_email){
        this.email=_email
    }

    getEmail(){
        return this.email
    }
}

// setting
const admin = new Admin();
admin.setName("Rijan Khadgi");
admin.setAddress("Los Angeles");
admin.setEmail("devilineye100@gmail.com")

// getting
console.log(admin);  // Logs the admin object with name and address set
console.log(admin.getName());  // Correctly calls the getName method and logs "Rijan Khadgi"
console.log(admin.getAddress());  // Correctly calls the getAddress method and logs "Los Angeles"

// role accessing of static
console.log(Admin.role);  // Logs the static role property of the Admin class



// -------------------------------------------------------------------------------------------------------------------------------------------------------
// class without using get and set so we using constructor function and use this
// Example 1
class Admin1{
    name;
    address;
    email;
    static role = "admin"   

    constructor (_name,_address,_email){    // we can make only 1 constructor function inside class
        this.name=_name
        this.address=_address
        this.email=_email
    }
    status(_status){                      //we can make another function but it will be under prototype section
        this.status
    }
}
const admin1= new Admin1("Rijan","Bhote","devil100@gmail.com")
const admin2= new Admin1("Warrior","Vagina","who'screeping100@gmail.com")
admin1.status("single")
console.log(admin1)
console.log(admin2)
// we can't do Admin.constructor cause constructor function is called automatically when we use object



// Example 2
// Syntax
// class ClassName {
//     constructor() { ... }
//     method_1() { ... }  . displayDetails() is the method
//     method_2() { ... }
//     method_3() { ... }
//   }

class Person{
    name;
    age;
    country;

    constructor(_name,_age,_country){
        this.name=_name;
        this.age=_age;
        this.country=_country;
    }

    displayDetails(){   // method
        console.log(`Name:${this.name}, Age:${this.age}, Country:${this.country}`)
    }
}

const person1=new Person("Reason","16","Nepal")
const person2=new Person("Speed","24","USA")

person1.displayDetails()

