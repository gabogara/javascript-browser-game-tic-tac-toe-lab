/*-------------------------------- Constants --------------------------------*/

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
init();

function render() {}
/*----------------------------- Event Listeners -----------------------------*/
