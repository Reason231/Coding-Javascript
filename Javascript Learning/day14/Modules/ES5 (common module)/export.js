const userObj={
name:"Reason khadgi"
}

class User{
    roll;

    constructor(_roll){
        this.roll=_roll
    }
}
let user1=new User("Student")
console.log(user1)

const getUser=(a,b)=>{
let add=a+b
console.log(add)
}
getUser(5,5)


// es5 export
// module.exports=userObj;    // if you want to export only one thing that is object in this case
module.exports={               // if you want to export many things
userObj,User,getUser
}

// The code after writing export won't work