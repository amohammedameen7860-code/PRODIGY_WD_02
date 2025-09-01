let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
let mode = "pvp"; // default
const statusDisplay = document.getElementById("status");

function setMode(selectedMode) {
  mode = selectedMode;
  resetGame();
  statusDisplay.textContent = `Mode: ${mode === "pvp" ? "Player vs Player" : "Player vs AI"}`;
}

function renderBoard() {
  const boardElement = document.getElementById("board");
  boardElement.innerHTML = "";
  board.forEach((cell, index) => {
    const cellElement = document.createElement("div");
    cellElement.classList.add("cell");
    if (cell !== "") {
      cellElement.classList.add("taken", cell.toLowerCase());
      cellElement.textContent = cell;
    }
    cellElement.addEventListener("click", () => handleCellClick(index));
    boardElement.appendChild(cellElement);
  });
}

function handleCellClick(index) {
  if (!gameActive || board[index] !== "") return;

  board[index] = currentPlayer;
  renderBoard();

  if (checkWin()) {
    statusDisplay.textContent = `${currentPlayer} Wins! 🎉`;
    gameActive = false;
    return;
  }

  if (!board.includes("")) {
    statusDisplay.textContent = "It's a Draw! 🤝";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusDisplay.textContent = `${currentPlayer}'s Turn`;

  if (mode === "ai" && currentPlayer === "O") {
    setTimeout(aiMove, 500);
  }
}

function aiMove() {
  let availableCells = board
    .map((val, idx) => (val === "" ? idx : null))
    .filter((val) => val !== null);

  let randomIndex = availableCells[Math.floor(Math.random() * availableCells.length)];
  board[randomIndex] = "O";
  renderBoard();

  if (checkWin()) {
    statusDisplay.textContent = "O Wins! 🤖";
    gameActive = false;
    return;
  }

  if (!board.includes("")) {
    statusDisplay.textContent = "It's a Draw! 🤝";
    gameActive = false;
    return;
  }

  currentPlayer = "X";
  statusDisplay.textContent = "X's Turn";
}

function checkWin() {
  const winningCombos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  return winningCombos.some(combo => {
    return board[combo[0]] !== "" &&
           board[combo[0]] === board[combo[1]] &&
           board[combo[1]] === board[combo[2]];
  });
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  renderBoard();
  statusDisplay.textContent = "X's Turn";
}

renderBoard();