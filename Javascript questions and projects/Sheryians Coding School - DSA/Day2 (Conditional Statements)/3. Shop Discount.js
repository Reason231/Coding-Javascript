// Write a JavaScript program that takes a costAmount and calculates the payableAmount after applying the discount based on the given structure. Display the final amount payable."

// Note of Discounts
// Amount     Discounts
// 0-5000    - 0%
// 5001-7000 - 5%
// 7001-9000 - 10%
// more than 9k - 20%


const costAmount = 8431;
let discountAmount;
let payableAmount;

if (costAmount >= 0 && costAmount <= 5000) {
    discountAmount = costAmount * (0 / 100);
} else if (costAmount >= 5001 && costAmount <= 7000) {
    discountAmount = costAmount * (5 / 100);
} else if (costAmount >= 7001 && costAmount <= 9000) {
    discountAmount = costAmount * (10 / 100);
} else { 
    discountAmount = costAmount * (20 / 100);
}

payableAmount = costAmount - discountAmount;
console.log(`You will have to pay ${payableAmount}`);

