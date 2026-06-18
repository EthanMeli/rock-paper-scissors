function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  let randomChoice = Math.floor(Math.random() * 3);

  return choices[randomChoice];
}

function getHumanChoice() {
  const humanChoice = prompt("Please enter either rock, paper, or scissors.\nEnsure correct spelling.").toLowerCase();

  return humanChoice;
}