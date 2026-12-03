// ===== 1. Get elements from the HTML =====
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart-button");

// ===== 2. Game data =====
let board = ["", "", "", "", "", "", "", "", ""]; // one slot per cell
let currentPlayer = "X";
let gameActive = true;

// All 8 ways to win (using cell index numbers)
const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

// ===== 3. Handle a player's move =====
function handleMove(event) {
  const cell = event.target;
  const index = Number(cell.dataset.index);

  // Stop if the cell is taken or the game is over
  if (board[index] !== "" || !gameActive) {
    return;
  }

  // Save the move and show it on screen
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase()); // adds "x" or "o"
  cell.disabled = true;

  // Check for a winner first, then a draw, otherwise continue
  const winningCells = checkWinner();

  if (winningCells) {
    highlightCells(winningCells);
    endGame("🎉 Player " + currentPlayer + " wins!");
  } else if (checkDraw()) {
    endGame("🤝 It's a draw!");
  } else {
    switchPlayer();
  }
}

// ===== 4. Check winning combinations =====
// Returns the winning three indexes, or null if nobody has won
function checkWinner() {
  for (let i = 0; i < winningCombinations.length; i++) {
    const [a, b, c] = winningCombinations[i];

    if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
      return winningCombinations[i];
    }
  }
  return null;
}

// Add the highlight style to the winning cells
function highlightCells(indexes) {
  for (let i = 0; i < indexes.length; i++) {
    cells[indexes[i]].classList.add("winner");
  }
}

// ===== 5. Check for a draw =====
// True when there are no empty slots left
function checkDraw() {
  return !board.includes("");
}

// ===== 6. Switch between players =====
function switchPlayer() {
  if (currentPlayer === "X") {
    currentPlayer = "O";
  } else {
    currentPlayer = "X";
  }
  statusText.textContent = "Player " + currentPlayer + "'s turn";
}

// Show the final message and lock the board
function endGame(message) {
  gameActive = false;
  statusText.textContent = message;
  statusText.classList.add("game-over");

  for (let i = 0; i < cells.length; i++) {
    cells[i].disabled = true;
  }
}

// ===== 7. Restart the game =====
function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player X's turn";
  statusText.classList.remove("game-over");

  for (let i = 0; i < cells.length; i++) {
    cells[i].textContent = "";
    cells[i].disabled = false;
    cells[i].classList.remove("x", "o", "winner");
  }
}

// ===== 8. Event listeners =====
for (let i = 0; i < cells.length; i++) {
  cells[i].addEventListener("click", handleMove);
}
restartButton.addEventListener("click", restartGame);
