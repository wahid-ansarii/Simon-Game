let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];

let started = false;
let level = 0;

let h2 = document.querySelector("#level-title");
let startBtn = document.querySelector("#startBtn");

//Common start function
function startGame() {
    if (!started) {
        started = true;
        startBtn.style.display = "none";

        h2.innerText = "Get Ready!";

        setTimeout(function () {
            levelUp();
        }, 1000);
    }
}

//Laptop keyboard support
document.addEventListener("keydown", function () {
    startGame();
});

//Mobile button support 
startBtn.addEventListener("click", function () {
    startGame();
});

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 150);
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 150);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

function checkAns(idx) {
    let highScore = localStorage.getItem("highScore") || 0;
    highScore = Number(highScore);
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        if (level > highScore) {
            highScore = level;
            localStorage.setItem("highScore", highScore);
        }
        h2.innerHTML = `Game Over! Your score was <b> ${level}</b> <br>
         Your High Score <b>${highScore}`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);
        reset();
    }
}

function btnPress() {
    if (!started) return;
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
}
function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;

    // h2.innerText = "Game Over! Press Start to Play Again";
    startBtn.innerText = "Restart Game";
    startBtn.style.display = "inline-block";
}

let howToPlay = document.querySelector("#howToPlay");
let instructions = document.querySelector("#instructions");

howToPlay.addEventListener("click", function () {
    if (instructions.style.display === "block") {
        instructions.style.display = "none";
        howToPlay.innerText = "How to Play Simon Game";
    } else {
        instructions.style.display = "block";
        howToPlay.innerText = "Hide Instructions";
    }
});