// Two pointer method
let s="madam"
let isPalindrome=true;

let i=0, j=s.length-1
while(i<j){
    // Method 1
    // if(s.charAt(i) !=s.charAt(j)){

    // Method 2 
    if(s[i] != s[j]){
        isPalindrome=false
        break
    }

    i++
    j--
}

if(isPalindrome) console.log(`${s} is palindrome`)
else console.log(`${s} isn't palindrome`)