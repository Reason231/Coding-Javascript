// chaining in promise means nesting
let func1=()=>{
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            resolve("Itz Pizza babe")
        },2000)
    })
}

let func2=()=>{
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            resolve("Itz Burger babe")
        },1000)
    })
}

let func3=()=>{
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            resolve("Itz Momo babe")
        },2000)
    })
}

let func4=()=>{
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            reject("Itz chowmein babe")
        },4000)
    })
}
 // this method lets you to stop the execution after the reject in function means no futhur execution would take
func1()
.then((res1)=>{
    console.log(res1)
    return func2();  // it is compulsory for chaining
})
.then((res2)=>{
    console.log(res2)
    return func3();
})
.then((res3)=>{
    console.log(res3)
    return func4();
})
.catch((reject)=>{
    console.log(reject)
})




// If you want the furthur execution if there is error in the middle of any funciton you can solved this by
let func8 = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Itz Pizza babe");
        }, 2000);
    });
}

let func9 = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject("Itz Burger babe");
        }, 2000);
    });
}

let func10 = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject("Itz Momo babe");
        }, 2000);
    });
}

let func11 = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject("Itz chowmein babe");
        }, 4000);
    });
}

func8()
.then((res8) => {
    console.log(res8);
    return func9();
})
.then((res9) => {
    console.log(res9);
    return func10();
})
.catch((error9) => {
    console.log(error9);
    return func10();  // Continue the chain after logging the error
})
.then((res10) => {
    console.log(res10);
    return func11();
})
.catch((error10) => {
    console.log(error10);
    return func11();  // Continue the chain after logging the error
})
.then((res11) => {
    console.log(res11);
})
.catch((error11) => {
    console.log(error11);
});
