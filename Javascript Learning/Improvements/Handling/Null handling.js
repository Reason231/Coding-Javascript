var user={
    name:undefined
}

// Don't handle the null or undefined like this
if (user.name !== null && user.name !== undefined && user !== undefined){
    console.log(user.name)
}


// Use the optional chaining instead
console.log(user?.name)


