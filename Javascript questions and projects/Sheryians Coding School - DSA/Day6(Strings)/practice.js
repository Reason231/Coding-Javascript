let data="AbcDeF"
let toggle=""

for(let i=0;i<data.length;i++){

    if(data.charCodeAt(i) >=65 && data.charCodeAt(i)<=90){
        toggle+=String.fromCharCode((data.charCodeAt(i)+32))
    } 
    else if(data.charCodeAt(i)>=97 && data.charCodeAt(i)<=122){
        toggle+=String.fromCharCode((data.charCodeAt(i)-32))
    }
}

console.log(toggle)