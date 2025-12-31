let firstNumber = document.getElementById("firstNumber");
let secondNumber = document.getElementById("secondNumber");
let gameResult = document.getElementById("gameResult");
let inputUser = document.getElementById("userInput");

function restartButtonElement() {
    let firstNumbers = Math.ceil(Math.random() * 100);
    let secondNumbers = Math.ceil(Math.random() * 100);
    firstNumber.textContent = firstNumbers;
    secondNumber.textContent = secondNumbers;
    gameResult.textContent = "";
    inputUser.value = "";
}
restartButtonElement();


function checkButtonElement() {
    let firstElement = parseInt(firstNumber.textContent);
    let secondElement = parseInt(secondNumber.textContent);
    let total = firstElement + secondElement;
    console.log(total);

    if (total === parseInt(inputUser.value)) {
        gameResult.textContent = "Congratulation! you got it right.";
        gameResult.style.backgroundColor = "#028a0f";
    } else {
        gameResult.textContent = "Please Try Again!";
        gameResult.style.backgroundColor = "#1e217c";
    }
}