function getComputerChoice() {
    let choice = Math.floor((Math.random() * 100) % 3); // only gives 0, 1 or 2
    return choice;
}
function getHumanChoice() {
    let choice = prompt("Enter choice:");
    if(choice == 0 || choice == 1 || choice == 2) {
        return choice;
    }
    else {
        console.log("Invalid choice");
        return;
    }
}
console.log(getComputerChoice());
console.log(getHumanChoice());