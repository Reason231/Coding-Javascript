// Find the content in the array
const lists=[
    {
        id:1,
        name:"Reason",
        class:11
    },
    {
        id:2,
        name:"Riza",
        class:12
    }
]
const name="Reason"

const findList=lists.find((filteredList) => filteredList.name == name)
console.log(findList)