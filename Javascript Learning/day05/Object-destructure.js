// Object destructure
// It means extracting the data from object and assigning that data to another variable.
// Object data same huncha kei ni change hudaina khali copy garerea aarko variable ma extract gardeko


const hero = {
    name: 'Batman',
    realName: 'Bruce Wayne'
  };
  
  const { name } = hero;  //From here we can see that object hero ko name nikalera const variable ma extract gare
  
  console.log(name); // => 'Batman




//Extracting multiple properties
const hero1 = {
    name: 'Batman',
    realName: 'Bruce Wayne'
  };
  
  const { name1, realName } = hero1;
  
  console.log(name1);     // => 'Batman',
console.log(realName); // => 'Bruce Wayne'




//Extracting the object data and assigning to new named varaible
let user = {
    caste:"Khadgi",
    age:"20"
}
let {caste:caste1,age:age1} = user; // here we extract the data and assgin the data to new named vairabel that caste1
console.log(caste1); //Output : Khadgi




//The use of rest property
const hero2 = {
    name3: 'Batman',
    realName: 'Bruce Wayne',
    company: 'WayneCorp'
  };
  
  const { name3, ...rest } = hero2; //rest means baki vako property haru "It is written in ...rest"
  
  console.log(rest); // => { realName: 'Bruce Wayne', company: 'WayneCorp' 
  

  
// The use of spready operator
  
let first = [1,2,3]
let second = [ 4,5,6]
console.log(...first, second)  //The spread operator is used to copy the thing and paste it.spread means charnu

const odd = [1,3,5];
const combined = [2,4,6, ...odd];
console.log(combined);



