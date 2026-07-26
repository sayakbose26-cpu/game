const board = document.getElementById("gameBoard");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

const symbols = ["🍎", "🍌", "🍇", "🍒", "🍎", "🍌", "🍇", "🍒"];

let shuffled = [];
let flippedCards = [];
let matchedCount = 0;


function shuffle(array) {
    return array.sort(() => 0.5 - Math.random());
}


function createBoard() {
    board.innerHTML = "";
    shuffled = shuffle([...symbols]);
    flippedCards = [];
    matchedCount = 0;
    statusText.textContent = "Find all matching pairs!";

    shuffled.forEach((symbol, index) => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.setAttribute("data-index", index);
        card.setAttribute("data-value", symbol);
        card.textContent = "";

        card.addEventListener("click", flipCard);

        board.appendChild(card);
    });
}


function flipCard() {
    if (
        this.classList.contains("flipped") ||
        this.classList.contains("matched") ||
        flippedCards.length === 2
    ) return;

    this.classList.add("flipped");
    this.textContent = this.getAttribute("data-value");

    flippedCards.push(this);

    if (flippedCards.length === 2) {
        checkMatch();
    }
}


function checkMatch() {
    const [card1, card2] = flippedCards;

    const val1 = card1.getAttribute("data-value");
    const val2 = card2.getAttribute("data-value");

    if (val1 === val2) {
        card1.classList.add("matched");
        card2.classList.add("matched");
        matchedCount += 2;

        flippedCards = [];

        if (matchedCount === symbols.length) {
            statusText.textContent = "🎉 You Win!";
        }
    } else {
        setTimeout(() => {
            card1.classList.remove("flipped");
            card2.classList.remove("flipped");
            card1.textContent = "";
            card2.textContent = "";
            flippedCards = [];
        }, 800);
    }
}


restartBtn.addEventListener("click", createBoard);

createBoard();