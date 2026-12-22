// Unit          Price
// upto 100      Rs 4.2/unit
// 101-200       Rs 6/unit
// 201-400       Rs 8/unit
// more than 400 Rs 13/unit

let consumedUnits=700
let price;

if(consumedUnits>400){
    // 700-400=>300 * 13 (excedding price)
    price= (consumedUnits-400) * 13  
    consumedUnits=400   // updates the unit for the next one
}

if(consumedUnits>=201 && consumedUnits<=400){
    // previousPrice + 400-200=> 200 * 8
    price=price + (consumedUnits-200) * 8 
    consumedUnits=200 
    console.log(price)
    
}

if(consumedUnits>=101 && consumedUnits <=200){
    price=price + (consumedUnits-100) * 6 
    consumedUnits=100
    console.log(price)
    
}

if(consumedUnits<=100){
    price=price + (consumedUnits) * 4.2
    consumedUnits=0
    console.log(price)
}

console.log(price)