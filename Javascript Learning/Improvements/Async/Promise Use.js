// Don't use the async like this
function getData(callback){
    setTimeout(() => {
        callback("data")
    }, 1000);
}

getData(function(data){
    console.log(data)
})


// Instead use the promise for async
const getDatas = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const data = "data"; 
            resolve(data);       
        }, 2000);
    });
};

getDatas()
    .then((data) => {
        console.log(data);  
    })
