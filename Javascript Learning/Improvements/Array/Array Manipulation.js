// We shouldn't manipulate the array like this
var numbers=[1,2,3]
var doubledNumbers=[]

for (let i = 0; i < numbers.length; i++) {
    doubledNumbers.push(numbers[i] * 2)
}
console.log(doubledNumbers)



// Rather we should use this
const tripleNumbers=numbers.map((item)=> item*3)
console.log(tripleNumbers)