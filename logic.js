const display = document.querySelector("#display");
const result = document.querySelector("#result");
const container = document.querySelector("#container");
const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissors = document.querySelector("#scissors");
const btn = document.querySelector(".btn");
const hScoreDisplay = document.querySelector("#humanScore");
const cScoreDisplay = document.querySelector("#computerScore");
const restart = document.querySelector("#restart");

function getComputerChoice() {
    return Math.floor(Math.random() * 3); // only gives 0, 1 or 2
}

function disableButtons() {
    rock.disabled = true;
    paper.disabled = true;
    scissors.disabled = true;
}

function enableButtons() {
    rock.disabled = false;
    paper.disabled = false;
    scissors.disabled = false;
}

let humanScore = 0;
let computerScore = 0;
restart.disabled = true;

function updateScore() {
    cScoreDisplay.textContent = computerScore;
    hScoreDisplay.textContent = humanScore;
}

function checkWinner() {
    if (humanScore == 5) {
        result.textContent = "YOU WIN!!!";
        disableButtons();
        restart.disabled = false;
        restart.focus();
        return true;
    }
    if (computerScore == 5) {
        result.textContent = "YOU LOSE!!!";
        disableButtons();
        restart.disabled = false;
        restart.focus();
        return true;
    }
    return false;
}

function reset() {
    humanScore = 0;
    computerScore = 0;
    display.textContent = "Make a move!";
    result.textContent = "";
    updateScore();
    enableButtons();
    restart.disabled = true;
}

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

    checkWinner();
    updateScore();
}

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

restart.addEventListener("click", reset);


