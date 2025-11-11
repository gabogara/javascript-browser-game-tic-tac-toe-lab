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
const squareEls = document.querySelectorAll(".square");
const messageEl = document.querySelector(".message");

/*-------------------------------- Functions --------------------------------*/
function init() {
  console.log("The play has started");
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

init();

function render() {}
/*----------------------------- Event Listeners -----------------------------*/
