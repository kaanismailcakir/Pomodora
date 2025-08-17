let timer;
let isRunning = false;
let timeLeft = 25 * 60; // 25 dakika

const timerDisplay = document.getElementById('timer');
const startButton = document.getElementById('startButton');
const resetButton = document.getElementById('resetButton');
const stopButton = document.getElementById("stopButton");

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function startTimer() {
    if (isRunning) return;
    isRunning = true;
    timer = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateDisplay();
        } else {
            clearInterval(timer);
            isRunning = false;
            alert('Zaman doldu! Mola zamanı!');
            timeLeft = 5 * 60; // 5 dakika
            updateDisplay();
            startTimer();
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timer)
    isRunning = false

}


function resetTimer() {
    stopTimer()
    timeLeft = 25 * 60; // 25 dakika
    updateDisplay();
}




startButton.addEventListener('click', startTimer);
resetButton.addEventListener('click', resetTimer);
stopButton.addEventListener('click',stopTimer);


updateDisplay();
