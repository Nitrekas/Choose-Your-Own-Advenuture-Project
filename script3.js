const allElements = document.getElementById("body");
const buttonElements = document.getElementById("buttons");
const mainText = document.getElementById("mainText");
const additionalText = document.getElementById("additionalText");
const storyImg = document.getElementById("storyImg");
const choice1 = document.getElementById("Choice1");

let section = 1;
let buttonNames = [
    "Near The Forest", "In The Park",
    "Continue", "Erase Data",
    "Daughter Friends", "Older Kids",
];

function deleteButtons(amount) {
    for (let i = 0; i < amount; i++) {
        buttonElements.removeChild(buttonElements.firstElementChild);
    }
}

function saveToSession(keyname) {
    sessionStorage.setItem(keyname, true);
}

function deleteData() {
    sessionStorage.clear();
    location.reload();
}

function createButtons(amount, idName, Index) {
    for (let i = 0; i < amount; i++) {
        const button = document.createElement("button");
        button.textContent = buttonNames.at(Index);
        button.id = "Choice" + idName;
        buttonElements.appendChild(button);
        Index++;
        idName++;
    }
}

choice1.addEventListener("click", function(){
    section++;
    mainText.innerHTML = "You have a dream. It has a weird figure standing in the dark. It has glowing white eyes. You remember seing it before.. Something clicks. It's your daughter.. that was missing for 2 weeks...";
    additionalText.innerHTML = "";
    storyImg.setAttribute("src", "Scene 1.png");
    choice1.innerHTML = "Continue";
    if (section == 3) {
        mainText.innerHTML = "You wake up. Sweaty, nervous, heart pumping your blood as if you were running. You look around. But all you see is your lonely room. Your body calms down.";
        storyImg.setAttribute("src", "Scene 2.png");
    } else if (section == 4) {
        storyImg.setAttribute("src", "");
        mainText.innerHTML = "As you get up from the bed, something catches your eye: <br> A photo of your daughter.. the pain is back. You tough it up and get on with the day";
    } else if (section == 5) {
        storyImg.setAttribute("src", "");
        mainText.innerHTML = "You still think about her. About that day. You decide to open up a laptop and check if any progress has been made on the case. Nothing. The police deamed her dead a day ago. But you refuse to believe that. After thinking for a moment, you decide to investigate by yourself.";
    } else if (section == 6) {
        storyImg.setAttribute("src", "");
        mainText.innerHTML = "You have 2 clues onto where she might have been at that day. Maybe checking those places and searching might help.";
        deleteButtons(1);
        createButtons(2, 2, 0);
        const choice2 = document.getElementById("Choice2");
        const choice3 = document.getElementById("Choice3");
        // FOREST ROUTE
        choice2.addEventListener("click", function(){
            section++;
            saveToSession("Near The Forest");
            deleteButtons(2);
            createButtons(1, 1, 2);
            storyImg.setAttribute("src", "");
            mainText.innerHTML = "Searching near the forest seems logical.";
            const choice1 = document.getElementById("Choice1");
            choice1.addEventListener("click", function(){
                section++
                if (section == 8) {
                    storyImg.setAttribute("src", "");
                    mainText.innerHTML = "People have reported seeing her playing with some friends before dissapearing.";
                } else if (section == 9) {
                    storyImg.setAttribute("src", "");
                    mainText.innerHTML = "You arrive at said location. It feels eerie.";
                } else if (section == 10) {
                    storyImg.setAttribute("src", "");
                    mainText.innerHTML = "We should investigate..<br>You heared that some older kids were not far from them as they were playing. You see both her friends and older kids minding their own business.";
                    deleteButtons(1);
                    createButtons(2, 2, 4);
                    const choice2 = document.getElementById("Choice2");
                    const choice3 = document.getElementById("Choice3");
                    // DAUGHTER FRIEND ROUTE
                    choice2.addEventListener("click", function(){
                        saveToSession("Daughter Friend");
                        deleteButtons(2);
                        createButtons(1, 1, 2);
                        storyImg.setAttribute("src", "");
                        mainText.innerHTML = "You come up to them and ask:<br>- Hello!";
                        const choice1 = document.getElementById("Choice1");
                        choice1.addEventListener("click", function(){
                            section++;
                            if (section == 11) {
                                storyImg.setAttribute("src", "");
                                mainText.innerHTML = "One of them answers:<br><b>- Oh, hi Mr.<b>";
                            } else if (section == 12) {
                                storyImg.setAttribute("src", "");
                                mainText.innerHTML = "- When you were playing with my daughter, where did she go that day?";
                            } else if (section == 13) {
                                storyImg.setAttribute("src", "");
                                mainText.innerHTML = "<b>- Emmm, she said she had to go and then we saw her going to a forest with some guy.<b>";
                            } else if (sessionStorage.getItem("Near The Forest")) {
                                storyImg.setAttribute("src", "");
                                mainText.innerHTML = "<b>ENDING 1 - DETECTIVE MASTER<b>"
                                additionalText.innerHTML = "You called the police and showed em the guy who one of daughter freinds said she went with that day. Police knew him, as he was already accused of assault on people. He got arrested and your daughter was found in his house.";
                                choice1.innerHTML = "RESET PROGRESS?";
                                choice1.addEventListener("click", function(){
                                    deleteData();
                                })
                            }
                        });
                    })
                    // OLDER KIDS ROUTE
                    choice3.addEventListener("click", function(){
                        saveToSession("Older Kids");
                        deleteButtons(2);
                        createButtons(1, 1, 2);
                        storyImg.setAttribute("src", "");
                        mainText.innerHTML = "You think that older kids might know something.";
                        const choice1 = document.getElementById("Choice1");
                        choice1.addEventListener("click", function(){
                            section++;
                            if (section == 11) {
                                storyImg.setAttribute("src", "");
                                mainText.innerHTML = "You come up to them and say:<br>- Hello there. Would you know something about my daughters dissapearence?";
                            } else if (section == 12) {
                                storyImg.setAttribute("src", "");
                                mainText.innerHTML = "<b>- Sorry, we weren't there that day.<b>";
                            } else if (section == 13) {
                                storyImg.setAttribute("src", "");
                                mainText.innerHTML = "I though they were strange when answering but I didn't want any more problems.<br>- Understood, have a great day.";
                            } else if (section == 14) {
                                storyImg.setAttribute("src", "");
                                mainText.innerHTML = "As I was walking away, some kind of footsteps were heard. And then <b>BOOM<b>";
                            } else if (sessionStorage.getItem("Older Kids")) {
                                storyImg.setAttribute("src", "");
                                mainText.innerHTML = "<b>ENDING 2 - ANOTHER VICTIM<b>";
                                additionalText.innerHTML = "You were kidnapped. By them. The older kids who you just finished talking to. You awaken in some kind of locked room. But you're not alone. Your daughter is here, aswell as other victims. You reunite with her. Plotting to escape......";
                                choice1.innerHTML = "RESET PROGRESS?";
                                choice1.addEventListener("click", function(){
                                    deleteData();
                                })
                            }
                        })
                    })
                }
                })
        })
        // PARK ROUTE
        choice3.addEventListener("click", function(){
            section++;
            saveToSession("In The Park");
            mainText.innerHTML = "The Park is where you think she was that day before going missing.";
            deleteButtons(2);
            createButtons(1, 1, 2);
            const choice1 = document.getElementById("Choice1");
            choice1.addEventListener("click", function(){
                section++;
                if (section == 8) {
                    mainText.innerHTML = "You look around the park. Searching for some kind of clue. And then you see her scarf on the ground near the bench.";
                } else if (section == 9) {
                    mainText.innerHTML = "Examining the scarf it just seems similar to hers. Someone else left it..";
                } else if (sessionStorage.getItem("In The Park")) {
                    mainText.innerHTML = "<b>ENDING 3 - CLUELESS INVESTIGATION<b>"
                    additionalText.innerHTML = "After hours and hours. It's already dark. No clue. You sit down on a bench. Thinking where she could be. You finaly go home. Feelings are awful. Going to sleep and trying again is what plan to do over and over.";
                    choice1.innerHTML = "RESET PROGRESS?";
                    choice1.addEventListener("click", function(){
                        deleteData();
                    })
                }
            })
        })
    }
})

// choice2.addEventListener("click", function(){
//     section++;
// })

// choice3.addEventListener("click", function(){
//     section++;
// })