const board = document.getElementById("board");
const movesText = document.getElementById("moves");
const bestScoreText = document.getElementById("bestScore");

let emojis = ["🍎","🍎","🍌","🍌","🍒","🍒","🍇","🍇"];
let shuffled = emojis.sort(() => 0.5 - Math.random());

let firstCard = null;
let secondCard = null;
let lock = false;
let moves = 0;

// Load best score when page opens
function loadBestScore() {
    let best = localStorage.getItem("bestScore");
    bestScoreText.innerText = best ? best : "No record";
}

loadBestScore();

shuffled.forEach(emoji => {
    let card = document.createElement("div");
    card.classList.add("card");
    card.dataset.value = emoji;
    card.innerText = "";

    card.addEventListener("click", () => {
        if (lock || card.innerText !== "") return;

        card.innerText = emoji;
        card.classList.add("flipped");

        if (!firstCard) {
            firstCard = card;
        } else {
            secondCard = card;
            lock = true;
            moves++;
            movesText.innerText = moves;

            if (firstCard.dataset.value === secondCard.dataset.value) {
                firstCard = null;
                secondCard = null;
                lock = false;

                // Check win
                if (document.querySelectorAll(".flipped").length === emojis.length) {
                    setTimeout(() => {
                        alert("🎉 You Won!");

                        let bestScore = localStorage.getItem("bestScore");

                        if (!bestScore || moves < bestScore) {
                            localStorage.setItem("bestScore", moves);
                            bestScoreText.innerText = moves;
                            alert("🏆 New Best Score!");
                        }
                    }, 300);
                }

            } else {
                setTimeout(() => {
                    firstCard.innerText = "";
                    secondCard.innerText = "";
                    firstCard.classList.remove("flipped");
                    secondCard.classList.remove("flipped");

                    firstCard = null;
                    secondCard = null;
                    lock = false;
                }, 800);
            }
        }
    });

    board.appendChild(card);
});