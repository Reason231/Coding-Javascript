// ? -> Optional chaining -> avoid crashing
// ?? -> Nullish coalching operator -> checks statement 
const data={userList:null}

// There is no userList, but we are still trying to get the "name" from the userList
// const userName=data.user.name
// console.log(userName)   // Error



// We can use the optional chaining to see if the user data exists or not.
const userName1=data?.userList?.name ?? "UserList not Found"
console.log(userName1)