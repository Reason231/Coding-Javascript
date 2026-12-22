// AbCDeF
// If some letters are small letter, convert it into capital letter
// If some letters are capital letter, convert it into small letter
// Note : Capital letters charValue(skyValue) are from 65-90
// Note : A- 65, a= 97, there is a 32 value difference between small and capital letters

let s="AbCDE"

let toggle=""
for(let i=0;i<s.length;i++){

    // If it's a capital letter, convert to lowercase
    if(s.charCodeAt(i) >=65 && s.charCodeAt(i)<=90){
        toggle = toggle + String.fromCharCode(s.charCodeAt(i)+32)
    }

    // If it's a lowercase letter, convert to uppercase
    else if(s.charCodeAt(i)>=97 && s.charCodeAt(i)<=122){
        toggle = toggle + String.fromCharCode(s.charCodeAt(i)-32)
    }
}

console.log(toggle)