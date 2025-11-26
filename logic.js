function getComputerChoice() {
    let choice = Math.floor((Math.random() * 100) % 3); // only gives 0, 1 or 2
    return choice;
}

function getHumanChoice() {
    let choice = prompt("Enter choice:").trim().toUpperCase();
    switch(choice) {
        case "ROCK": return 0;
        case "PAPER": return 1;
        case "SCISSORS": return 2;
        default: return;
    }
}

let humanScore = 0, computerScore = 0;

const computerChoice = getComputerChoice();
const humanChoice = getHumanChoice();

function playRound(computerChoice, humanChoice) {
    if(computerChoice === humanChoice) {
        console.log("It's a DRAW");
    }
    else if(computerChoice == 0 && humanChoice == 1) {
        console.log("You win! Paper beats Rock");
        humanScore++;
    }
    else if(computerChoice == 1 && humanChoice == 2) {
        console.log("You win! Scissors beats Paper");
        humanScore++;
    }
    else if(computerChoice == 2 && humanChoice == 0) {
        console.log("You win! Rock beats Scissors");
        humanScore++;
    }
    else if(computerChoice == 1 && humanChoice == 0) {
        console.log("You lose! Paper beats Rock");
        computerScore++;
    }
    else if(computerChoice == 2 && humanChoice == 1) {
        console.log("You lose! Scissors beats Paper");
        computerScore++;
    }
    else if(computerChoice == 0 && humanChoice == 2) {
        console.log("You lose! Rock beats Scissors");
        computerScore++;
    }
}
playRound(computerChoice, humanChoice);
console.log(humanScore);
console.log(computerScore);