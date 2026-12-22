// ## Factors of numbers
// Method 1 (Unoptimized way cause it need to loop upto the "n" last number)
function findFactors(n) {
    let factors = [];
    for (let i = 1; i <= n; i++) {
        if (n % i === 0) {
            factors.push(i);
        }
    }
    return `${factors.join(",")} are the factors of ${n}`;
}

console.log(findFactors(12)); 



// Method 2 (Optimized way cause it has to loop upto "n" half only)
function findFactor(n) {
    let factors = [];
    // Half vanda mathi kunai number lea pani "n" lai divide garna sakdaina
    for (let i = 1; i <=Math.floor(n/2); i++) {
        if (n % i === 0) {
            factors.push(i);
        }
    }
    // Atlast the "n" should be put, cause the loop executes upto its half only
    factors.push(n)
    return `${factors.join(",")} are the factors of ${n}`;
}

console.log(findFactor(36)); 


