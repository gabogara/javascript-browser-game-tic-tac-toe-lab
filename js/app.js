/*-------------------------------- Constants --------------------------------*/
const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

/*---------------------------- Variables (state) ----------------------------*/
let board;
let turn;
let winner;
let tie;

/*------------------------ Cached Element References ------------------------*/
const squareEls = document.querySelectorAll(".sqr");
const messageEl = document.getElementById("message");
/*-------------------------------- Functions --------------------------------*/
function init() {
  console.log("[init] starting new game");
  board = ["", "", "", "", "", "", "", "", ""];
  turn = "X";
  winner = false;
  tie = false;
  render();
}

function render() {
  updateBoard();
  updateMessage();
}

function updateBoard() {
  board.forEach((value, index) => {
    squareEls[index].textContent = value;
  });
}

function updateMessage() {
  if (winner === true) {
    messageEl.textContent = `Player ${turn} wins!`;
    return;
  }
  if (tie === true) {
    messageEl.textContent = "It's a tie!";
    return;
  }
  messageEl.textContent = `Player ${turn}'s turn`;
}

const placePiece = (index) => {
  board[index] = turn;
  console.log("[placePiece] placed", turn, "at", index, "board:", board);
};

const handleClick = (event) => {
  const squareIndex = Number(event.target.id);
  console.log("[click] index:", squareIndex, "pre:", board[squareIndex]);

  if (board[squareIndex] === "X" || board[squareIndex] === "O") {
    console.log("[guard] square already taken");
    return;
  }
  if (winner === true) {
    console.log("[guard] game already won");
    return;
  }

  placePiece(squareIndex);
  render();
};
/*----------------------------- Event Listeners -----------------------------*/
squareEls.forEach((sq) => {
  sq.addEventListener("click", (event) => {
    handleClick(event);
  });
});
/*--------------------------------- Start -----------------------------------*/
init();
