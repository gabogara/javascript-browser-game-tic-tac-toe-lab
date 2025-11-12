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
const resetBtnEl = document.getElementById("reset");
const boardEl = document.querySelector(".board");
/*-------------------------------- Functions --------------------------------*/
function init() {
  board = ["", "", "", "", "", "", "", "", ""];
  turn = "X";
  winner = false;
  tie = false;

  squareEls.forEach((el) => {
    el.classList.remove("won");
    el.textContent = "";
  });

  messageEl.classList.remove("win");
  render();
}

function render() {
  updateBoard();
  updateMessage();
  if (winner || tie) boardEl.classList.add("over");
  else boardEl.classList.remove("over");
}

function updateBoard() {
  board.forEach((value, index) => {
    squareEls[index].textContent = value;
  });
}

function updateMessage() {
  if (winner === true) {
    messageEl.textContent = `Player ${turn} wins!`;
    messageEl.classList.add("win");
    return;
  }
  if (tie === true) {
    messageEl.textContent = "It's a tie!";
    return;
  }
  messageEl.classList.remove("win");
  messageEl.textContent = `Player ${turn}'s turn`;
}

const placePiece = (index) => {
  board[index] = turn;
};

const checkForWinner = () => {
  for (let i = 0; i < winningCombos.length; i++) {
    const a = winningCombos[i][0];
    const b = winningCombos[i][1];
    const c = winningCombos[i][2];

    if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
      winner = true;
      squareEls[a].classList.add("won");
      squareEls[b].classList.add("won");
      squareEls[c].classList.add("won");
      return;
    }
  }
};

const checkForTie = () => {
  if (winner === true) return;
  const hasEmpty = board.includes("");
  if (!hasEmpty) {
    tie = true;
  }
};

const switchPlayerTurn = () => {
  if (winner === true) return;
  turn = turn === "X" ? "O" : "X";
};

const handleClick = (event) => {
  if (winner === true || tie === true) return;
  const target = event.currentTarget;
  const squareIndex = Number(event.target.id);
  if (board[squareIndex] === "X" || board[squareIndex] === "O") return;

  placePiece(squareIndex);
  checkForWinner();
  checkForTie();
  switchPlayerTurn();
  render();
};
/*----------------------------- Event Listeners -----------------------------*/
squareEls.forEach((sq) => {
  sq.addEventListener("click", (event) => {
    handleClick(event);
  });
});
if (resetBtnEl) {
  resetBtnEl.addEventListener("click", () => {
    init();
  });
}
/*--------------------------------- Start -----------------------------------*/
init();
