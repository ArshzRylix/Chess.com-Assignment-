
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});




const chessboard = document.getElementById("chessboard");
const boardStatus = document.getElementById("boardStatus");
const demoMoveBtn = document.getElementById("demoMoveBtn");
const resetBoardBtn = document.getElementById("resetBoardBtn");

// Starting pieces for an 8x8 board (empty string = empty square)
const initialBoard = [
    ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
    ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
    ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"]
];

const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
let selectedSquare = null;

// Function to draw the chessboard
function createBoard(boardData) {
    chessboard.innerHTML = ""; // Clear existing board

    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const square = document.createElement("div");
            square.classList.add("square");

            // Alternate light and dark squares
            if ((row + col) % 2 === 0) {
                square.classList.add("light");
            } else {
                square.classList.add("dark");
            }

            // Place piece inside square
            const piece = boardData[row][col];
            square.textContent = piece;

            // Calculate chess notation (e.g., e4, a1)
            const coordinate = files[col] + (8 - row);

            // Click event to highlight square and show info
            square.addEventListener("click", function () {
                if (selectedSquare) {
                    selectedSquare.classList.remove("selected");
                }
                square.classList.add("selected");
                selectedSquare = square;

                if (piece !== "") {
                    boardStatus.textContent = "Selected square " + coordinate + " with piece " + piece;
                } else {
                    boardStatus.textContent = "Selected empty square " + coordinate;
                }
            });

            chessboard.appendChild(square);
        }
    }
}

// Draw initial board when page loads
createBoard(initialBoard);

// Demo Move Button: Plays e2 -> e4 and e7 -> e5
demoMoveBtn.addEventListener("click", function () {
    // Make a copy of the initial board
    const demoBoard = initialBoard.map(function (row) {
        return row.slice();
    });

    // Move White King's Pawn (row 6, col 4 -> row 4, col 4)
    demoBoard[6][4] = "";
    demoBoard[4][4] = "♙";

    // Move Black King's Pawn (row 1, col 4 -> row 3, col 4)
    demoBoard[1][4] = "";
    demoBoard[3][4] = "♟";

    createBoard(demoBoard);
    boardStatus.textContent = "Played King's Pawn Opening: 1. e4 e5!";
});

// Reset Board Button
resetBoardBtn.addEventListener("click", function () {
    createBoard(initialBoard);
    boardStatus.textContent = "Board reset to starting position.";
});

const playNowBtn = document.getElementById("playNowBtn");
const playBotBtn = document.getElementById("playBotBtn");

playNowBtn.addEventListener("click", function () {
    alert("Searching for an online opponent... Get ready to play!");
});

playBotBtn.addEventListener("click", function () {
    alert("Starting a practice match against the Computer (Difficulty: Beginner).");
});

function featureAlert(featureName) {
    alert("Opening " + featureName + " section! Sign up to save your progress.");
}


const authModal = document.getElementById("authModal");
const modalTitle = document.getElementById("modalTitle");
const modalSubmitBtn = document.getElementById("modalSubmitBtn");
const closeModal = document.getElementById("closeModal");
const authForm = document.getElementById("authForm");

const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const ctaSignupBtn = document.getElementById("ctaSignupBtn");

function openModal(mode) {
    authModal.style.display = "flex";
    if (mode === "login") {
        modalTitle.textContent = "Log In";
        modalSubmitBtn.textContent = "Log In";
    } else {
        modalTitle.textContent = "Sign Up";
        modalSubmitBtn.textContent = "Create Account";
    }
}

loginBtn.addEventListener("click", function () {
    openModal("login");
});

signupBtn.addEventListener("click", function () {
    openModal("signup");
});

ctaSignupBtn.addEventListener("click", function () {
    openModal("signup");
});

closeModal.addEventListener("click", function () {
    authModal.style.display = "none";
});

// Close modal if user clicks outside the popup box
window.addEventListener("click", function (event) {
    if (event.target === authModal) {
        authModal.style.display = "none";
    }
});

// Handle form submission
authForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevents page from reloading
    const username = document.getElementById("username").value;
    alert("Welcome to ChessZone, " + username + "!");
    authForm.reset();
    authModal.style.display = "none";
});