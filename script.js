// Initialize scores
let yourScore = 0;
let computerScore = 0;

// Computer choices
let computerChoice = ["rock", "paper", "scissor"];

// DOM elements
let choice = document.querySelectorAll(".choice");
let myScore = document.querySelectorAll(".myScore-text");
let compScore = document.querySelectorAll(".compScore-text");
let result = document.querySelectorAll("#msg");
let resultBox = document.querySelectorAll("#result");

// Flag to detect draw
let drawFlag = false;

/* Function to check if someone reached 10 points */
let gameWinner = () => {
  if (yourScore === 10) {
    alert("Congratulations! You reached 10 points and won the game!");
    resetGame();
  } else if (computerScore === 10) {
    alert("Game Over! The computer reached 10 points and won the game.");
    resetGame();
  }
};

/* Reset Game Scores */
let resetGame = () => {
  yourScore = 0;
  computerScore = 0;
  myScore[0].innerHTML = yourScore;
  compScore[0].innerHTML = computerScore;
  result[0].innerHTML = "Pick your move";
  resultBox[0].style.backgroundColor = "white";
  result[0].style.color = "black";
};

/* Display Draw Message */
let drawGame = (drawFlagg) => {
  if (drawFlagg) {
    result[0].innerHTML = "It's a Draw";
    drawFlag = false;
  }
};

/* Display Winner Message and Update Scores */
let showWinner = (userWin, userChoice, randomeChoice) => {
  if (!userWin) {
    result[0].innerHTML = `You lose! ${randomeChoice} beats your ${userChoice}`;
    resultBox[0].style.backgroundColor = "red";
    result[0].style.color = "white";
    computerScore++;
    compScore[0].innerHTML = computerScore;
    gameWinner();
  } else {
    result[0].innerHTML = `You win! Your ${userChoice} beats ${randomeChoice}`;
    yourScore++;
    myScore[0].innerHTML = yourScore;
    resultBox[0].style.backgroundColor = "green";
    result[0].style.color = "white";
    gameWinner();
  }

  if (drawFlag) {
    resultBox[0].style.backgroundColor = "black";
    result[0].style.color = "white";
  }
};

/* Generate Random Computer Choice */
let genComputerChoice = () => {
  let option = ["rock", "paper", "scissor"];
  let randomInx = Math.floor(Math.random() * 3);
  computerChoice = option[randomInx];
  return computerChoice;
};

/* Main Game Logic */
let playgame = (userChoice) => {
  let randomeChoice = genComputerChoice();

  if (userChoice === randomeChoice) {
    drawFlag = true;
    drawGame(drawFlag);
  } else {
    result[0].innerHTML = "Pick your move";
    let userWin = true;

    if (userChoice === "rock") {
      userWin = randomeChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = randomeChoice === "scissor" ? false : true;
    } else {
      userWin = randomeChoice === "rock" ? false : true;
    }

    showWinner(userWin, userChoice, randomeChoice);
  }
};

/* Event Listeners for User Choices */
choice.forEach((choices) => {
  choices.addEventListener("click", () => {
    let userChoice = choices.getAttribute("id");
    playgame(userChoice);
  });
});
