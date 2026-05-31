const board = document.querySelector(".board");
const blockheight = 25;
const blockwidth = 25;
const startButton = document.querySelector(".btn-start")
const restartButton = document.querySelector(".btn-restart")
const modal = document.querySelector(".modal")
const startGameModal = document.querySelector(".startgame")
const gameoverModal = document.querySelector(".gameover")
const scoreElm = document.querySelector("#score")
const timeElm = document.querySelector("#time")
const highscoreElm = document.querySelector("#highscore")

const cols = Math.floor(board.clientWidth / blockwidth);
const rows = Math.floor(board.clientHeight / blockheight);

const blocks = []
let snake = [{ x: 10, y: 23 }]

let intervalid = null;
let timeintervalid = null;
let direction = "right";

let highscore = localStorage.getItem("highscore") || 0;
let score = 0;
let time = `00-00`;
gamespeed = 1000 - (600 + score * 25);

let food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement('div');
        block.classList.add("block");
        board.appendChild(block);
        // block.innerText = `${row}-${col}`;
        blocks[`${row}-${col}`] = block;
    }
}

function render() {
    let head = null;
    let atefood = false;

    blocks[`${food.x}-${food.y}`].classList.add("food");

    if (score > highscore) {
        highscore = score;
        localStorage.setItem("highscore", highscore.toString());
    }
    scoreElm.innerText = score;

    if (direction === "left") {
        head = { x: snake[0].x, y: snake[0].y - 1 }
        // snake.unshift(head);
    }
    else if (direction === "right") {
        head = { x: snake[0].x, y: snake[0].y + 1 };
        // snake.unshift(head);
    }
    else if (direction === "up") {
        head = { x: snake[0].x - 1, y: snake[0].y };
        // snake.unshift(head);
    }
    else if (direction === "down") {
        head = { x: snake[0].x + 1, y: snake[0].y };
        // snake.unshift(head);
    }


    if (head) {
        if (head.x === food.x && head.y === food.y) {
            // alert("snake ate food");
            score = score + 10;
            blocks[`${food.x}-${food.y}`].classList.remove("food");
            food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
            atefood = true;
        }
        if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
            // alert("gameover");
            clearInterval(intervalid);
            clearInterval(timeintervalid);
            modal.style.display = "flex"
            startGameModal.style.display = "none"
            gameoverModal.style.display = "flex";
            return;
        }
        if (!atefood) {
            let growstop = snake.pop();
            blocks[`${growstop.x}-${growstop.y}`].classList.remove("fill");
        }
        snake.forEach(segment => {
            if (segment.x === head.x && segment.y === head.y) {
                clearInterval(intervalid);
                clearInterval(timeintervalid);
                modal.style.display = "flex"
                startGameModal.style.display = "none"
                gameoverModal.style.display = "flex";
                return;
            }
        })
        snake.unshift(head);

    }
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add("fill")
    })
}

function startgame() {
    modal.style.display = "none";
    highscoreElm.innerText = highscore;
    intervalid = setInterval(() => {
        render();
    }, 200);
    timeintervalid = setInterval(() => {
        timeElm.innerText = time;
        let [min, sec] = time.split("-").map(Number);
        if (sec == 59) {
            min = min + 1;
            sec = 0;
        } else {
            sec = sec + 1;
        }
        time = `${min}-${sec}`;
        timeElm.innerText = time;
    }, 1000)
}

function restartgame() {

    blocks[`${food.x}-${food.y}`].classList.remove("food");
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill")
    });

    modal.style.display = "none";
    direction = "down";
    snake = [{ x: 10, y: 23 }];
    food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };

    highscoreElm.innerText = highscore;
    score = 0;
    time = `00-00`
    timeElm.innerText = time;

    intervalid = setInterval(() => {
        render();
    }, 200);
    timeintervalid = setInterval(() => {
        timeElm.innerText = time;
        let [min, sec] = time.split("-").map(Number);
        if (sec == 59) {
            min = min + 1;
            sec = 0;
        } else {
            sec = sec + 1;
        }
        time = `${min}-${sec}`;
        timeElm.innerText = time;
    }, 1000)
}

startButton.addEventListener("click", startgame)

restartButton.addEventListener("click", restartgame)

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") direction = "left";
    else if (e.key === "ArrowRight") direction = "right";
    else if (e.key === "ArrowUp") direction = "up";
    else if (e.key === "ArrowDown") direction = "down";
})