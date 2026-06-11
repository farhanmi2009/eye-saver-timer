let timer;
let isWorking = true;
let timeLeft = 1200;

const statusText = document.getElementById('status-text');
const instruction = document.getElementById('instruction');
const timeDisplay = document.getElementById('time-display');
const startBtn = document.getElementById('start-btn');

startBtn.addEventListener('click', () => {
    startBtn.style.display = 'none';
    runTimer();
});

function runTimer() {
    timer = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft <= 0) {
            clearInterval(timer);
            switchModes();
        }
    }, 1000);
}

function updateDisplay() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    timeDisplay.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

function switchModes() {
    if (isWorking) {
        isWorking = false;
        timeLeft = 20;
        statusText.textContent = "🚨 BREAK TIME! 🚨";
        instruction.textContent = "Look at something 20 feet away for 20 seconds!";
        document.body.classList.add('break-mode');
    } else {
        isWorking = true;
        timeLeft = 1200;
        statusText.textContent = "Back to Work";
        instruction.textContent = "Keep your eyes safe while you code.";
        document.body.classList.remove('break-mode');
    }
    updateDisplay();
    runTimer();
}
