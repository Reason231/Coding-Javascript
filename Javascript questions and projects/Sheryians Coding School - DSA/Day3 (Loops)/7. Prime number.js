let n=17;

// It loops upto the half "n" only cause it's the optimized way
for (var i= 2; i < Math.floor(n/2); i++) {
    var isPrimeNumber=true

    if(n<=1) return isPrimeNumber=false
    if(n==2) return isPrimeNumber=true
    // If "n" is divisible by any number upto the half loop, then it is not the prime number.
    if(n % i === 0){
        isPrimeNumber=false
        // It stops the loop after it finds the number that can divide the "n"
        break;
    }
}
console.log(`${n} ${isPrimeNumber} primeNumber`)