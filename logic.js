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
console.log(getComputerChoice());
console.log(getHumanChoice());
console.log(humanScore);
console.log(computerScore);