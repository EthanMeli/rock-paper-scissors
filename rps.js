let humanScore = 0;
let computerScore = 0;

const buttons = document.querySelector("#buttons");
buttons.childNodes.forEach((element) => element.addEventListener("click", () => playRound(element.getAttribute("id"))));

const resultString = document.querySelector(".result > p");
const humanScoreDOM = document.querySelector(".playerScore");
const computerScoreDOM = document.querySelector(".computerScore");

const choices = ["rock", "paper", "scissors"];
function getComputerChoice() {
  return choices[Math.floor(Math.random() * 3)];
}

function playRound(humanChoice) {
  const computerChoice = getComputerChoice();
  if (humanChoice === computerChoice) {
    resultString.textContent = `It's a tie! You both chose ${humanChoice[0].toUpperCase() + humanChoice.substring(1)}.`;
  } else if (humanChoice === "rock") {
    if (computerChoice === "paper") {
      resultString.textContent = "You lose! Paper beats Rock.";
      computerScore++;
    } else {
      resultString.textContent = "You win! Rock beats scissors.";
      humanScore++;
    }
  } else if (humanChoice === "paper") {
    if (computerChoice === "scissors") {
      resultString.textContent ="You lose! Scissors beat Paper.";
      computerScore++;
    } else {
      resultString.textContent ="You win! Paper beats Rock.";
      humanScore++;
    }
  } else if (humanChoice === "scissors") {
    if (computerChoice === "rock") {
      resultString.textContent ="You lose! Rock beats Scissors.";
      computerScore++;
    } else {
      resultString.textContent ="You win! Scissors beat Paper.";
      humanScore++;
    }
  }

  humanScoreDOM.textContent = humanScore;
  computerScoreDOM.textContent = computerScore;

  if (humanScore >= 5 || computerScore >= 5) {
    toggleButtons();
    endGame();
  }
}

function endGame() {
  const gameOver = document.createElement("h1");
  gameOver.textContent = "GAME OVER";
  gameOver.classList.add("gameOver");
  document.body.appendChild(gameOver);

  if (humanScore > computerScore) {
    const congrats = document.createElement("p");
    congrats.textContent = "Congratulations, you win!";
    congrats.classList.add("ending");
    document.body.appendChild(congrats);
  } else {
    const losingText = document.createElement("p");
    losingText.textContent = "You lose!";
    losingText.classList.add("ending");
    document.body.appendChild(losingText);
  }

  const restartBtn = document.createElement("button");
  restartBtn.textContent = "Play again?";
  restartBtn.classList.add("restart");
  restartBtn.addEventListener("click", restartGame);
  document.body.appendChild(restartBtn);
}

function restartGame() {
  humanScore = 0;
  computerScore = 0;
  resultString.textContent = "";
  humanScoreDOM.textContent = "0";
  computerScoreDOM.textContent = "0";

  document.querySelector(".gameOver").remove();
  document.querySelector(".ending").remove();
  document.querySelector(".restart").remove();

  toggleButtons();
}

function toggleButtons() {
  if (buttons.firstChild.disabled === true) {
    buttons.childNodes.forEach(button => button.disabled = false);
  } else {
    buttons.childNodes.forEach(button => button.disabled = true);
  }
}