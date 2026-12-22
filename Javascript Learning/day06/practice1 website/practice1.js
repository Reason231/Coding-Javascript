function getInputValue() {
    const inputElement = document.getElementById("myInput");

    const inputValue = inputElement.value;

    console.log("Input Value:", inputValue);

    const displayElement = document.getElementById("displayValue");
    displayElement.textContent = "You entered: " + inputValue;

    // Calculate the percentage
    const totalmarks = 500;
    const percentage = (inputValue / totalmarks) * 100;
    console.log(percentage);

    // Determine and display the division based on the percentage
    if (percentage >= 80) {
        console.log("First distinction");
        alert("First division, hurray!");
    } else if (percentage >= 60) {
        console.log("First division");
    } else if (percentage >= 45) {
        console.log("Second division");
    } else if (percentage >= 35) {
        console.log("Third division");
    } else {
        console.log("Failed division");
    }
}
