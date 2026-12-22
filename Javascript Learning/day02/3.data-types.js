// #string data type

let a = "abcd"
console.log(a);
console.log(typeof a);

// #Number data type
let d = 123
console.log(d);
console.log(typeof d);

let e = 12.3
console.log(e);
console.log(typeof e); //float number type
let f = 1e23
console.log(f);
console.log(typeof f);  //bigint number data type


// #Null data type
let g = null
console.log(typeof g);


// #Boolean data type
let h = true
let i = false
console.log(typeof h, typeof i);


// #undefined data type
let z;
console.log(typeof z)
let j //undefined data type
console.log(typeof j);
let t=undefined
console.log(typeof t)



// #Array data type
let k = [] //array data type are written in []


// #Object data type
// Eg1
let l = {
    name: "luja",
    name: "Updated name "
}

console.log(l);
console.log(typeof l);

// Eg 2
let q = {
    name: "Rijan Khadgi ", class: "10",
}
console.log(q)

// Eg 3 selcting the object values and updating them
let w = {
    name: "Reason Khadgi", class: "9"
};
w.name = "Season khadgi";
console.log(w)



// #Symbol data type

let sym = Symbol();

let obj = {
    [sym]: "Riza symbol"
}

console.log(obj)



// #function can be considered as data type

let m = function () { // We can use m variables as a function 

}
m()  // we can call the function by using m 






