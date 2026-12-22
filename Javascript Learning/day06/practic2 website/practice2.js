const getInputValue = () => {
  const Input = document.getElementById("Input");
  const unitsCosumed = Input.value
  let price = 0;

  if (unitsCosumed <= 20) {
    price = 80;
    console.log(price);
  } else if (unitsCosumed <= 20 + 20) {
    price = 80 + (unitsCosumed - 20) * 5;
    console.log(price);
  } else if (unitsCosumed <= 20 + 20 + 30) {
    price = 80 + 20 * 5 + (unitsCosumed - 20 - 20) * 7.5;
    console.log(price);
  } else if (unitsCosumed <= 20 + 20 + 30 + 50) {
    price = 80 + 20 * 5 + 30 * 7.5 + (unitsCosumed - 70) * 10;
  } else if (unitsCosumed <= 20 + 20 + 30 + 50 + 100) {
    price = 80 +
      20 * 5 +
      30 * 7.5 +
      50 * 10 +
      (unitsCosumed - (20 + 20 + 30 + 50)) * 15;
    console.log(price);
  } else {
    price =
      80 +
      20 * 5 +
      30 * 7.5 +
      50 * 10 +
      100 * 15 +
      (unitsCosumed - (20 + 20 + 30 + 50 + 100)) * 20;
  }
  const Display=document.getElementById("priceDisplay")
  priceDisplay.textContent = `The price is ${price}  Rupees`;
};
