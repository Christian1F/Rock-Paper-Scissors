let humanScore = 0;
let computerScore = 0;
function getComputerChoice() {
    let randomNumber = Math.random();

    if (randomNumber < 1 / 3) {
        return "rock";
    } else if (randomNumber < 2 / 3) {
        return "paper";
    } else {
        return "scissors";
    }
}


function getHumanChoice() {
    let choice = prompt("Choose rock, paper, or scissors:");

    if (choice === null) {
        return null;
    }

    choice = choice.toLowerCase().trim();

    if (choice === "rock" || choice === "paper" || choice === "scissors") {
        return choice;
    } else {
        alert("Invalid choice. Please try again.");
        return getHumanChoice();
    }
}


function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice) {
        return "It's a tie!";
    }

    if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        return `You win! ${humanChoice} beats ${computerChoice}`;
    } else {
        computerScore++;
        return `You lose! ${computerChoice} beats ${humanChoice}`;
    }
}

function playGame() {
    humanScore = 0;
    computerScore = 0;

    for (let round = 1; round <= 3; round++) {
        console.log(`Round ${round} of 3`);

        let humanChoice = getHumanChoice();

        if (humanChoice === null) {
            return "Game canceled.";
        }

        let computerChoice = getComputerChoice();

        console.log("Human choice:", humanChoice);
        console.log("Computer choice:", computerChoice);

        console.log(playRound(humanChoice, computerChoice));

        console.log("Human Score:", humanScore);
        console.log("Computer Score:", computerScore);
    }

    if (humanScore > computerScore) {
        return "You win the game!";
    } else if (computerScore > humanScore) {
        return "You lose the game!";
    } else {
        return "The game is a tie!";
    }
}

console.log(playGame());
