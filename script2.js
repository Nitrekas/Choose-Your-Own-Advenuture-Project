const allElements = document.getElementById("body");
const buttonElements = document.getElementById("buttons");
const mainText = document.getElementById("mainText");
const additionalText = document.getElementById("additionalText");
const choice1 = document.getElementById("Choice1");
const choice2 = document.getElementById("Choice2");
const choice3 = document.getElementById("Choice3");

let section = 1;
let buttonNames = [
    "Last button", "New button", "LOLSY",
    "new row", "button good", "sexy",
    "nigga"
];
let mainTexts = [
    "",
    "You wake up. You think of what to start your routine with.",
    "You go back to sleep since it was destiny that told you to...",
    "You decide that coffee will up your energy so you",
    "You think that calling Dainius Salcius is very smart",

]
let additionalTexts = [
    "",
    "What will you do?",
    "Where will you go?"
]
let index = 0;
let num = 1;

function deleteButtons(amount) {
    for (let i = 0; i < amount; i++) {
        buttonElements.removeChild(buttonElements.firstElementChild);
    }
}

function saveToLocal(button) {
    localStorage.setItem(button, true);
}

function sectionUpdate(section, additionalSection) {
    for (let i = 0; i < section; i++) {
        mainText.textContent = mainTexts.at(section);
        additionalText.textContent = additionalTexts.at(additionalSection)
    }
}

function buttonUpdate(amount, index) {
    for (let i = 0; i < amount; i++) {
        allButtons = "choice" + num;
        console.log(allButtons)
        allButtons.textContent = buttonNames.at(index);
        index++;
        num++;
    }
}

if (section >= 1) {
    choice1.addEventListener("click", function(){
        sectionUpdate(section, 0);
        buttonUpdate(3, 0);
        section = section + 1;
    })
}





// fix the button creation system by instead of creating buttons you just update them by the defined section
// try to make a update section instead that will change the text and button name

// for button creation if ever needed

// function createButtons(amount, Index) {
//     idName = 1;
//     for (let i = 0; i < amount; i++) {
//         const button = document.createElement("button");
//         button.textContent = buttonNames.at(Index);
//         button.id = "Choice" + idName;
//         buttonElements.appendChild(button);
//         Index++;
//         idName++;
//     }
// }

// function updateSection(section, nameIndex) {
//     choice1.textContent = buttonNames.at(nameIndex);
//     nameIndex++;
//     choice2.textContent = buttonNames.at(nameIndex);
//     nameIndex++;
//     choice3.textContent = buttonNames.at(nameIndex);
// }