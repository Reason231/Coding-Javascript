// We shouldn't loop over arrays like this

const array=[1,2,3]

for (let i = 0; i < array.length; i++) {
    console.log(array[i])
}


// Instead follow this => 
    array.forEach((item)=> console.log(item))