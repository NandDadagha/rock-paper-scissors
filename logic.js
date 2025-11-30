function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3); // only gives 0, 1 or 2
    return choice;
}

let humanScore = 0, computerScore = 0;
const display = document.querySelector("#display");
function playRound(computerChoice, humanChoice) {
    if (computerChoice === humanChoice) {
        display.textContent = "It's a Draw";
    }
    else if (computerChoice == 0 && humanChoice == 1) {
        display.textContent = "You win! Paper beats Rock";
        humanScore++;
    }
    else if (computerChoice == 1 && humanChoice == 2) {
        display.textContent = "You win! Scissors beats Paper";
        humanScore++;
    }
    else if (computerChoice == 2 && humanChoice == 0) {
        display.textContent = "You win! Rock beats Scissors";
        humanScore++;
    }
    else if (computerChoice == 1 && humanChoice == 0) {
        display.textContent = "You lose! Paper beats Rock";
        computerScore++;
    }
    else if (computerChoice == 2 && humanChoice == 1) {
        display.textContent = "You lose! Scissors beats Paper";
        computerScore++;
    }
    else if (computerChoice == 0 && humanChoice == 2) {
        display.textContent = "You lose! Rock beats Scissors";
        computerScore++;
    }

    if (humanScore == 5) {
        result.textContent = "YOU WIN!!!";
    }
    if (computerScore == 5) {
        result.textContent = "YOU LOSE!!!";
    }
}

const result = document.querySelector("#result");
const container = document.querySelector("#container");
const rock = document.createElement("button");
rock.textContent = "ROCK";
const paper = document.createElement("button");
paper.textContent = "PAPER";
const scissors = document.createElement("button");
scissors.textContent = "SCISSORS";

container.append(rock, paper, scissors);

rock.addEventListener("click", () => {
    let humanChoice = 0; // ROCK
    let computerChoice = getComputerChoice();
    playRound(computerChoice, humanChoice);
});

paper.addEventListener("click", () => {
    let humanChoice = 1; // PAPER
    let computerChoice = getComputerChoice();
    playRound(computerChoice, humanChoice);
});

scissors.addEventListener("click", () => {
    let humanChoice = 2; // SCISSORS
    let computerChoice = getComputerChoice();
    playRound(computerChoice, humanChoice);
});


