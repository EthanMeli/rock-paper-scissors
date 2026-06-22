let humanScore = 0;
let computerScore = 0;

const buttons = document.querySelector("#buttons");
buttons.childNodes.forEach((element) => element.addEventListener("click", () => playRound(element.getAttribute("id"))));

const choices = ["rock", "paper", "scissors"];
function getComputerChoice() {
  return choices[Math.floor(Math.random() * 3)];
}

function playRound(humanChoice) {
  const computerChoice = getComputerChoice();
  if (humanChoice === computerChoice) {
    console.log(`It's a tie! You both chose ${humanChoice[0].toUpperCase() + humanChoice.substring(1)}.`);
  } else if (humanChoice === "rock") {
    if (computerChoice === "paper") {
      console.log("You lose! Paper beats Rock.");
      computerScore++;
    } else {
      console.log("You win! Rock beats scissors.");
      humanScore++;
    }
  } else if (humanChoice === "paper") {
    if (computerChoice === "scissors") {
      console.log("You lose! Scissors beat Paper.");
      computerScore++;
    } else {
      console.log("You win! Paper beats Rock.");
      humanScore++;
    }
  } else if (humanChoice === "scissors") {
    if (computerChoice === "rock") {
      console.log("You lose! Rock beats Scissors.");
      computerScore++;
    } else {
      console.log("You win! Scissors beat Paper.");
      humanScore++;
    }
  }
}