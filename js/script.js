// PET STATS
let hunger = 50;
let happiness = 50;

// PET ELEMENTS
const petFace = document.getElementById("petFace");
const petMessage = document.getElementById("petMessage");

const hungerDisplay = document.getElementById("hunger");
const happinessDisplay = document.getElementById("happiness");


// UPDATE THE GAME DISPLAY
function updatePet() {
    if (hunger < 0) {
        hunger = 0;
    }
    if (hunger > 100) {
        hunger = 100;
    }
    if (happiness < 0) {
        happiness = 0;
    }
    if (happiness > 100) {
        happiness = 100;
    }

    hungerDisplay.textContent = hunger;
    happinessDisplay.textContent = happiness;
}

// FEED YOUR PET
function feedPet() {
    hunger += 10;

    petFace.textContent = "(^_^)";

    petMessage.textContent = "Yummy! Thank you for feeding me!";

    updatePet();
}


// PLAY WITH YOUR PET
function playPet() {
    hunger += 5;

    happiness += 10;

    petFace.textContent = "(✧ω✧)";

    petMessage.textContent = "Yay! I love playing with you!";

    updatePet();

}

// GIVE YOUR PET LOVE
function lovePet() {
    happiness += 10;

    petFace.textContent = "(♥ω♥)";

    petMessage.textContent = "I love you too!";

    updatePet();
}
// Let Your Pet Sleep

function sleepPet() {
    petFace.textContent = "(－ω－) zzz";

    petMessage.textContent = "Mochi is sleeping. Good night! Don't wake him up!";

    happiness += 5;

    updatePet();
}

// CONNECT BUTTONS TO FUNCTIONS

document.getElementById("feedBtn").addEventListener("click", feedPet);
document.getElementById("playBtn").addEventListener("click", playPet);
document.getElementById("loveBtn").addEventListener("click", lovePet);
document.getElementById("sleepBtn").addEventListener("click", sleepPet);

// DECREASE FOOD and LOVE OVER TIME
setInterval(function () {

    hunger -= 2;

    if (hunger < 0) {
        hunger = 0;
    }
    if (hunger <= 20) {
        happiness -= 5;
    }

    if (happiness < 0) {
        happiness = 0;
    }
    if (hunger > 100) {
        hunger = 100;
    }

    if (happiness > 100) {
        happiness = 100;
    }
    updatePet();
}, 1000);

// START THE GAME
updatePet();