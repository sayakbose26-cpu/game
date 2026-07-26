const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart-btn");

let currentPlayer = "X";
let gameActive = true;
const humanPlayer = "X";
const computerPlayer = "O";

let gameState = ["", "", "", "", "", "", "", "", ""];

const winningConditions = [
	[0, 1, 2],
	[3, 4, 5],
	[6, 7, 8],
	[0, 3, 6],
	[1, 4, 7],
	[2, 5, 8],
	[0, 4, 8],
	[2, 4, 6]
];

cells.forEach(cell => {
	cell.addEventListener("click", handleCellClick);
});

restartBtn.addEventListener("click", restartGame);

function handleCellClick() {
	const clickedCell = this;
	const clickedIndex = clickedCell.getAttribute("data-index");

	
	if (gameState[clickedIndex] !== "" || !gameActive) {
		return;
	}

	
	makeMove(clickedIndex, humanPlayer);

	
	if (gameActive) {
		setTimeout(computerMove, 500);
	}
}

function makeMove(index, player) {
	gameState[index] = player;
	cells[index].textContent = player;

	checkWinner(player);
}

function computerMove() {
	
	let emptyCells = [];

	for (let i = 0; i < gameState.length; i++) {
		if (gameState[i] === "") {
			emptyCells.push(i);
		}
	}


	const randomIndex =
		emptyCells[Math.floor(Math.random() * emptyCells.length)];

	makeMove(randomIndex, computerPlayer);
}

function checkWinner(player) {
	let roundWon = false;

	for (let i = 0; i < winningConditions.length; i++) {
		const condition = winningConditions[i];

		const a = gameState[condition[0]];
		const b = gameState[condition[1]];
		const c = gameState[condition[2]];

		if (a === "" || b === "" || c === "") {
			continue;
		}

		if (a === b && b === c) {
			roundWon = true;
			break;
		}
	}

	if (roundWon) {
		statusText.textContent = `You Win! 🎉`;
		gameActive = false;
		return;
	}

	if (!gameState.includes("")) {
		statusText.textContent = "Game Draw! 🤝";
		gameActive = false;
		return;
	}

	// Show next turn
	currentPlayer = player === "X" ? "O" : "X";
	statusText.textContent = `Your Turn`;
}

function restartGame() {
	currentPlayer = "X";
	gameActive = true;

	gameState = ["", "", "", "", "", "", "", "", ""];

	statusText.textContent = `Your Turn`;

	cells.forEach(cell => {
		cell.textContent = "";
	});
}