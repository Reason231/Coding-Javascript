async function fetchData() {
    try {
        let data1 = await new Promise((resolve, reject) => {
            setTimeout(() => resolve("Data 1 fetched!"), 1000);
        });

        console.log(data1);  // Logs: "Data 1 fetched!" after 1 second

        let data2 = await new Promise((resolve, reject) => {
            setTimeout(() => resolve("Data 2 fetched!"), 1000);
        });

        console.log(data2);  // Logs: "Data 2 fetched!" after another 1 second
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

fetchData();

// Explanation
// async function fetchData(): Declares an asynchronous function that will use await to handle promises.
// await: Pauses the execution of the fetchData function until the promise resolves. This makes the code easier to follow as it behaves in a synchronous manner, despite being asynchronous.




// Difference between async and sync function

// sync function
function syncFunction() {
    console.log("Start");

    // A simple synchronous task (like a mathematical calculation)
    let result = 1 + 2;
    console.log("Result:", result);

    console.log("End");
}

syncFunction();
// The code executes in order: "Start" is logged, then the calculation is performed and logged, and finally "End" is logged.
// No waiting: Each line waits for the previous one to complete before executing


// async function
// In an asynchronous function, some operations (like fetching data from an API or reading a file) do not block the code execution. Instead, they allow other code to run while waiting for the operation to complete.
function asyncFunction() {
    console.log("Start");

    // Simulate an asynchronous task with setTimeout (e.g., waiting for a server response)
    setTimeout(() => {
        console.log("Asynchronous Task Complete");
    }, 2000);  // 2 seconds delay

    console.log("End");
}

asyncFunction();
// The code begins execution: "Start" is logged first.
// The setTimeout function simulates an asynchronous operation (like waiting for a server response). Instead of waiting, the function moves on and logs "End".
// After 2 seconds, the asynchronous task completes, and "Asynchronous Task Complete" is logged.
// Non-blocking: The code does not wait for the setTimeout to finish; it continues executing other lines of code.
