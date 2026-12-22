
// promise.all
// example 1
let p1=new Promise((resolve, reject) => {
    resolve("Data school")
})

let p2=new Promise((resolve, reject) => {
    resolve("Data hospital")
})
let p3=new Promise((resolve, reject) => {
    resolve("Data airpot")
})
// let p4=new Promise((resolve, reject) => {
//     reject("Data teacher")                   // Note it will show output only if all are resolved else it wil throw error
// })

let allpromises=Promise.all([p1,p2,p3])
allpromises.then((res)=>{
    console.log(res)   
})


// example2
let p5=new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("It will be display at once after 3 sec if all both functions are resolved")
    }, 3000);
}) 
let p6=new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("It will be display at once after 3 sec")
    }, 3000);
})

let alldelays=Promise.all([p5,p6])
alldelays.then((res)=>{
    console.log(res)
})

//---------------------------------------------------------------------------------------------------------------------
// promise.allsettled

const p8 = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log('The first promise has resolved');
        resolve(10);
    }, 1 * 1000);

});

const p9 = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log('The second promise has rejected');
        reject(20);
    }, 2 * 1000);
});

Promise.allSettled([p8, p9])
    .then((result) => {
        console.log(result);
    });