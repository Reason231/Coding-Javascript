// Method 1 of exporting as named and default export
// Export 1 i.e named export
export function Multiplication(a, b, c) {
  return a * b ** c;
}

// export 2 i.e default export
class Add {
  constructor(d, e) {
    this.d = d;
    this.e = e;
  }

  addNumbers() {
    return this.d + this.e;
  }
}

const Add1 = new Add(5, 5);       // Pass the values 5 and 5 here
export default Add1;

// export {Add1,Multiplication}   // you can use this instead of default and named export


// Method 2 of exporting as whole file

// function Multiplication(a,b,c){
//   return a*b*c
// }

// export {
//   Multiplication as multiply
// }