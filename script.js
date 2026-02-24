const allElements = document.getElementById("body");
const buttonElements = document.getElementById("buttons");
const choice1 = document.getElementById("Choice1");
const choice2 = document.getElementById("Choice2");
const choice3 = document.getElementById("Choice3");


function deleteButtons() {
    allElements.removeChild(buttonElements)
}

function saveToLocal(button) {
    localStorage.setItem(button, true)
}

