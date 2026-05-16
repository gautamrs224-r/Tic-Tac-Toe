// // Tic Tac Toe Game

// const cells = document.querySelectorAll(".cell");
// const playerText = document.getElementById("player");
// const resetBtn = document.querySelector(".reset-btn");

// let currentPlayer = "X";
// let gameOver = false;

// // WINNING COMBINATIONS
// const winningPatterns = [
//   [0, 1, 2],
//   [3, 4, 5],
//   [6, 7, 8],

//   [0, 3, 6],
//   [1, 4, 7],
//   [2, 5, 8],

//   [0, 4, 8],
//   [2, 4, 6],
// ];

// // CLICK EVENT ON EVERY CELL
// cells.forEach((cell) => {
//   cell.addEventListener("click", function () {
//     // STOP IF CELL ALREADY FILLED
//     // OR GAME IS OVER
//     if (cell.innerText !== "" || gameOver) {
//       return;
//     }

//     // PUT CURRENT PLAYER
//     cell.innerText = currentPlayer;

//     // CHECK WINNER
//     checkWinner();

//     // SWITCH PLAYER
//     if (!gameOver) {
//       currentPlayer = currentPlayer === "X" ? "O" : "X";
//       playerText.innerText = currentPlayer;
//     }
//   });
// });

// // CHECK WINNER FUNCTION
// function checkWinner() {
//   winningPatterns.forEach((pattern) => {
//     const firstCell = cells[pattern[0]].innerText;
//     const secondCell = cells[pattern[1]].innerText;
//     const thirdCell = cells[pattern[2]].innerText;

//     // CHECK ALL VALUES MATCH
//     if (
//       firstCell !== "" &&
//       firstCell === secondCell &&
//       secondCell === thirdCell
//     ) {
//       gameOver = true;

//       playerText.innerText = `${firstCell} Wins!`;
//     }
//   });

//   // CHECK DRAW
//   let allFilled = true;

//   cells.forEach((cell) => {
//     if (cell.innerText === "") {
//       allFilled = false;
//     }
//   });

//   if (allFilled && !gameOver) {
//     gameOver = true;
//     playerText.innerText = "Draw!";
//   }
// }

// // RESET BUTTON
// resetBtn.addEventListener("click", function () {
//   cells.forEach((cell) => {
//     cell.innerText = "";
//   });

//   currentPlayer = "X";
//   gameOver = false;

//   playerText.innerText = currentPlayer;
// });

// SELECT ELEMENTS
const cells = document.querySelectorAll(".cell");
const playerText = document.getElementById("player");
const resetBtn = document.querySelector(".reset-btn");
const board = document.querySelector(".board");

// CREATE WIN LINE
const winLine = document.createElement("div");
winLine.classList.add("win-line");
board.appendChild(winLine);

// CURRENT PLAYER
let currentPlayer = "X";
let gameOver = false;

// WINNING PATTERNS + LINE POSITIONS
const winningPatterns = [
  {
    pattern: [0, 1, 2],
    line: "horizontal top",
  },

  {
    pattern: [3, 4, 5],
    line: "horizontal middle",
  },

  {
    pattern: [6, 7, 8],
    line: "horizontal bottom",
  },

  {
    pattern: [0, 3, 6],
    line: "vertical left",
  },

  {
    pattern: [1, 4, 7],
    line: "vertical middle",
  },

  {
    pattern: [2, 5, 8],
    line: "vertical right",
  },

  {
    pattern: [0, 4, 8],
    line: "diagonal left",
  },

  {
    pattern: [2, 4, 6],
    line: "diagonal right",
  },
];

// CLICK EVENTS
cells.forEach((cell) => {
  cell.addEventListener("click", function () {
    if (cell.innerText !== "" || gameOver) {
      return;
    }

    cell.innerText = currentPlayer;

    checkWinner();

    if (!gameOver) {
      currentPlayer = currentPlayer === "X" ? "O" : "X";
      playerText.innerText = currentPlayer;
    }
  });
});

// CHECK WINNER
function checkWinner() {
  winningPatterns.forEach((item) => {
    const pattern = item.pattern;

    const first = cells[pattern[0]].innerText;
    const second = cells[pattern[1]].innerText;
    const third = cells[pattern[2]].innerText;

    if (first !== "" && first === second && second === third) {
      gameOver = true;

      playerText.innerText = `${first} Wins!`;

      showLine(item.line);
    }
  });

  // DRAW CHECK
  let allFilled = true;

  cells.forEach((cell) => {
    if (cell.innerText === "") {
      allFilled = false;
    }
  });

  if (allFilled && !gameOver) {
    playerText.innerText = "Draw!";
    gameOver = true;
  }
}

// SHOW WIN LINE
function showLine(type) {
  winLine.style.display = "block";

  // RESET
  winLine.style.width = "";
  winLine.style.height = "";
  winLine.style.top = "";
  winLine.style.left = "";
  winLine.style.transform = "";

  // HORIZONTAL
  if (type === "horizontal top") {
    winLine.style.width = "390px";
    winLine.style.height = "5px";
    winLine.style.top = "60px";
    winLine.style.left = "0";
  }

  if (type === "horizontal middle") {
    winLine.style.width = "390px";
    winLine.style.height = "5px";
    winLine.style.top = "190px";
    winLine.style.left = "0";
  }

  if (type === "horizontal bottom") {
    winLine.style.width = "390px";
    winLine.style.height = "5px";
    winLine.style.top = "320px";
    winLine.style.left = "0";
  }

  // VERTICAL
  if (type === "vertical left") {
    winLine.style.width = "5px";
    winLine.style.height = "390px";
    winLine.style.top = "0";
    winLine.style.left = "60px";
  }

  if (type === "vertical middle") {
    winLine.style.width = "5px";
    winLine.style.height = "390px";
    winLine.style.top = "0";
    winLine.style.left = "190px";
  }

  if (type === "vertical right") {
    winLine.style.width = "5px";
    winLine.style.height = "390px";
    winLine.style.top = "0";
    winLine.style.left = "320px";
  }

  // DIAGONAL
  if (type === "diagonal left") {
    winLine.style.width = "550px";
    winLine.style.height = "5px";
    winLine.style.top = "190px";
    winLine.style.left = "-80px";
    winLine.style.transform = "rotate(45deg)";
  }

  if (type === "diagonal right") {
    winLine.style.width = "550px";
    winLine.style.height = "5px";
    winLine.style.top = "190px";
    winLine.style.left = "-80px";
    winLine.style.transform = "rotate(-45deg)";
  }
}

// RESET GAME
resetBtn.addEventListener("click", function () {
  cells.forEach((cell) => {
    cell.innerText = "";
  });

  currentPlayer = "X";
  gameOver = false;

  playerText.innerText = currentPlayer;

  winLine.style.display = "none";
});