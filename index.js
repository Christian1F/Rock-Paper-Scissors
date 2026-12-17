
// Global game variables
let humanScore = 0;
let computerScore = 0;
let currentRound = 0;
const maxRounds = 3;

// Connect JavaScript to HTML elements
const humanScoreDisplay = document.getElementById("human-score");
const computerScoreDisplay = document.getElementById("computer-score");
const humanChoiceDisplay = document.getElementById("human-choice");
const computerChoiceDisplay = document.getElementById("computer-choice");
const roundCounter = document.getElementById("round-counter");
const resultDisplay = document.getElementById("result");
const gameWinner = document.getElementById("game-winner");
const restartButton = document.getElementById("restart-btn");
const choiceButtons = document.querySelectorAll(".choice-btn");

// Choice symbols
const symbols = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};

// Generate computer choice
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

// Determine round winner
function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice) {
        resultDisplay.className = "tie";
        return "It's a tie!";
    }

    if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        resultDisplay.className = "win";
        return `You win! ${humanChoice} beats ${computerChoice}`;
    } else {
        computerScore++;
        resultDisplay.className = "lose";
        return `You lose! ${computerChoice} beats ${humanChoice}`;
    }
}

// Update scoreboard
function updateScoreboard() {
    humanScoreDisplay.textContent = humanScore;
    computerScoreDisplay.textContent = computerScore;
}

// Play the game
function playGame(humanChoice) {
    if (currentRound >= maxRounds) {
        return;
    }

    const computerChoice = getComputerChoice();

    currentRound++;

    humanChoiceDisplay.textContent = symbols[humanChoice];
    computerChoiceDisplay.textContent = symbols[computerChoice];

    const result = playRound(humanChoice, computerChoice);

    resultDisplay.textContent = result;

    updateScoreboard();

    console.log(`Round ${currentRound}: ${result}`);

    if (currentRound === maxRounds) {
        endGame();
    } else {
        roundCounter.textContent =
            `Round ${currentRound + 1} of ${maxRounds}`;
    }
}

// Declare overall winner
function endGame() {
    roundCounter.textContent = "Game completed!";

    if (humanScore > computerScore) {
        gameWinner.textContent = "You win the game!";
        gameWinner.className = "win";
    } else if (computerScore > humanScore) {
        gameWinner.textContent = "You lose the game!";
        gameWinner.className = "lose";
    } else {
        gameWinner.textContent = "The game is a tie!";
        gameWinner.className = "tie";
    }

    choiceButtons.forEach(function(button) {
        button.disabled = true;
    });

    console.log(gameWinner.textContent);
}

// Restart game
function restartGame() {
    humanScore = 0;
    computerScore = 0;
    currentRound = 0;

    updateScoreboard();

    humanChoiceDisplay.textContent = "?";
    computerChoiceDisplay.textContent = "?";

    roundCounter.textContent = "Round 1 of 3";

    resultDisplay.textContent = "Choose your weapon!";
    resultDisplay.className = "";

    gameWinner.textContent = "";
    gameWinner.className = "";

    choiceButtons.forEach(function(button) {
        button.disabled = false;
    });
}

// Listen for player button clicks
choiceButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const humanChoice = button.dataset.choice;
        playGame(humanChoice);
    });
});

// Listen for restart button click
restartButton.addEventListener("click", restartGame);
