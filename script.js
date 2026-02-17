const diceNumber = document.querySelector(".diceNumber");
const throwBtn = document.querySelector("#throwBtn");
const startScreen = document.querySelector("#startScreen");
const gameScreen = document.querySelector("#gameScreen");
const botScoreContainer = document.querySelector(".botScoreContainer");
const botScore = document.querySelector(".botScore");


// Göm spelet från början
gameScreen.classList.add("hidden");

// Skapa startknapp INUTI startScreen
const startBtn = document.createElement("button");
startBtn.textContent = "Klicka här för att Spela";
startBtn.classList.add("startBtn");

startScreen.appendChild(startBtn);

// När man klickar start
startBtn.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
});

// Slumptal 1–6
function randomNumFunction() {
  const randomNum = Math.floor(Math.random() * 6) + 1;
  diceNumber.textContent = randomNum;
}

throwBtn.addEventListener("click", randomNumFunction);


