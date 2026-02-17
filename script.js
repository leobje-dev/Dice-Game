const diceNumber = document.querySelector(".diceNumber");
const throwBtn = document.querySelector("#throwBtn");
const startScreen = document.querySelector("#startScreen");
const gameScreen = document.querySelector("#gameScreen");
const botScoreContainer = document.querySelector(".botScoreContainer");
const botScore = document.querySelector(".botScore");
const addPlayerScore = document.querySelector("#addPlayerScore");
const addBotScore = document.querySelector("#addBotScore");


gameScreen.classList.add("hidden");

const startBtn = document.createElement("button");
startBtn.textContent = "Klicka här för att Spela";
startBtn.classList.add("startBtn");

startScreen.appendChild(startBtn);

startBtn.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
});

function randomNumFunctionPlayer() {
  const randomNum = Math.floor(Math.random() * 6) + 1;
  diceNumber.textContent = randomNum;
}
function randomNumFunctionBot() {
  const randomNum2 = Math.floor(Math.random() * 6) + 1;
  botScore.textContent = randomNum2;
}

const scoreListBot = document.createElement("li");
scoreListBot.textContent = randomNumFunctionBot;
addBotScore.appendChild(scoreListBot);

throwBtn.addEventListener("click", () => {
    randomNumFunctionPlayer();
    randomNumFunctionBot();
});

