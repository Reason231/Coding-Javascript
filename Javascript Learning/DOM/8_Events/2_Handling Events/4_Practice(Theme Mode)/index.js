let currentMode = "light";
const body = document.querySelector("body");

// Without css method
// document.getElementById("theme").addEventListener("click", () => {
//     if (currentMode === "light") {
//         currentMode = "dark";
//         body.style.backgroundColor = "black";
//         body.style.color = "white"; // ensure text is readable
//     } else {
//         currentMode = "light";
//         body.style.backgroundColor = "white";
//         body.style.color = "black"; // ensure text is readable
//     }
//     console.log(currentMode);
// });

// with css method
document.getElementById("btn2").addEventListener("click", () => {
    if (currentMode === "light") {
        currentMode = "dark";
        body.classList.add("dark");
        body.classList.remove("light");
    } else {
        currentMode = "light";
        body.classList.add("light");
        body.classList.remove("dark");
    }
    console.log(currentMode);
});