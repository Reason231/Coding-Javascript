// Method 1 of importing as named and default export
import { Multiplication } from "./export2.mjs";       // named export
import Add1 from "./export2.mjs";                     // default export

const result = Multiplication(2, 2, 2);
console.log(`The result is of Multiplication function: ${result}`);

const result1 = Add1.addNumbers();
console.log(`The result of addition: ${result1}`);



// Method 2 of importign as whole file
// import * as export2 from './export2.mjs'

// const result3=export2.multiply(5,5,5)
// console.log(result3)