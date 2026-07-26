const choices = document.querySelectorAll(".icon");
const userScoreSpan = document.getElementById("score");
const computerScoreSpan = document.getElementById("computer-score");

let userScore = 0;
let computerScore = 0;

const gameChoices = ["stone", "paper", "scissor"];

choices[0].addEventListener("click", () => playGame("stone"));
choices[1].addEventListener("click", () => playGame("paper"));
choices[2].addEventListener("click", () => playGame("scissor"));

function playGame(userChoice) {
	const computerChoice =
		gameChoices[Math.floor(Math.random() * gameChoices.length)];

	let result = "";

	if (userChoice === computerChoice) {
		result = "It's a Draw!";
	} else if (
		(userChoice === "stone" && computerChoice === "scissor") ||
		(userChoice === "paper" && computerChoice === "stone") ||
		(userChoice === "scissor" && computerChoice === "paper")
	) {
		userScore++;
		result = "You Win!";
	} else {
		computerScore++;
		result = "Computer Wins!";
	}

	userScoreSpan.innerHTML = userScore;
	computerScoreSpan.innerHTML = computerScore;

	showResult(result, userChoice, computerChoice);
}

function showResult(result, userChoice, computerChoice) {
	const oldMessage = document.querySelector(".result-message");

	if (oldMessage) {
		oldMessage.remove();
	}

	const message = document.createElement("div");
	message.classList.add("result-message");

	message.innerHTML = `
		<h2>${result}</h2>
		<p>You chose <b>${userChoice}</b></p>
		<p>Computer chose <b>${computerChoice}</b></p>
	`;

	document.querySelector(".hero").appendChild(message);
}