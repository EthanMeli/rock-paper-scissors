function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  let randomChoice = Math.floor(Math.random() * 3);

  return choices[randomChoice];
}

function getHumanChoice() {
  const humanChoice = prompt("Please enter either rock, paper, or scissors.\nEnsure correct spelling.").toLowerCase();

  return humanChoice;
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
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

  confirm("Welcome to Rock, Paper, Scissors!\nPress OK to get started.");

  for (let i = 0; i < 5; i++) {
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
  }

  const header = document.body.appendChild(document.createElement("h1"));
  const paragraph = document.body.appendChild(document.createElement("p"));
  header.innerHTML = "GAME OVER";
  paragraph.innerHTML = `Player Score: ${humanScore}. Computer Score: ${computerScore}`;
}

playGame();