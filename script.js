let timer;
let isWorking = true;
let timeLeft = 1200; // 1200 seconds = 20 minutes

const statusText = document.getElementById('status-text');
const instruction = document.getElementById('instruction');
const timeDisplay = document.getElementById('time-display');
const startBtn = document.getElementById('start-btn');

startBtn.addEventListener('click', () => {
    startBtn.style.display = 'none'; // Hide button once started
    runTimer();
});

function runTimer() {
    timer = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft <= 0) {
            clearInterval(timer); // Stop the current countdown
            switchModes();        // Flip between work and break
        }
    }, 1000); // Runs every 1 second
}

function updateDisplay() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    // Adds a leading zero if seconds is less than 10
    timeDisplay.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

function switchModes() {
    if (isWorking) {
        // Switch to Break Mode
        isWorking = false;
        timeLeft = 20; // 20 seconds for the break
        statusText.textContent = "🚨 BREAK TIME! 🚨";
        instruction.textContent = "Look at something 20 feet away for 20 seconds!";
        document.body.classList.add('break-mode');
    } else {
        // Switch back to Work Mode
        isWorking = true;
        timeLeft = 1200; // Reset back to 20 minutes
        statusText.textContent = "Back to Work";
        instruction.textContent = "Keep your eyes safe while you code.";
        document.body.classList.remove('break-mode');
    }
    updateDisplay();
    runTimer(); // Start the next countdown automatically
}