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
  console.log("[render] winner:", winner, "tie:", tie, "turn:", turn);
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

const checkForWinner = () => {
  for (let i = 0; i < winningCombos.length; i++) {
    const a = winningCombos[i][0];
    const b = winningCombos[i][1];
    const c = winningCombos[i][2];

    console.log(
      "[winner?] testing combo",
      winningCombos[i],
      "=>",
      board[a],
      board[b],
      board[c]
    );

    if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
      winner = true;
      console.log(
        "[winner!] Win the player",
        board[a],
        "with combo",
        winningCombos[i]
      );
      return;
    }
  }
};

const checkForTie = () => {
  if (winner === true) return;
  const hasEmpty = board.includes("");
  console.log("[tie?] hasEmpty:", hasEmpty);
  if (!hasEmpty) {
    tie = true;
    console.log("[tie] no moves left");
  }
};

const switchPlayerTurn = () => {
  if (winner === true) return;
  const prev = turn;
  turn = turn === "X" ? "O" : "X";
  console.log("[turn]", prev, "→", turn);
};

const handleClick = (event) => {
  const squareIndex = Number(event.target.id);
  if (board[squareIndex] === "X" || board[squareIndex] === "O") return;
  if (winner === true) return;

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
    console.log("[reset] clicked");
    init();
  });
}
/*--------------------------------- Start -----------------------------------*/
init();
