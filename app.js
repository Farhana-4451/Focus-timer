

let time = 25 * 60; // 25 minutes
let timerRunning = false;
let timerInterval;

const timerDisplay = document.getElementById("timer");
const message = document.getElementById("message");

const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");

// Function to update timer display
function updateTimerDisplay() {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

// Start timer
startBtn.addEventListener("click", () => {
  if (!timerRunning) {
    timerRunning = true;
    message.textContent = "Stay focused! 🔥";
    timerInterval = setInterval(() => {
      if (time > 0) {
        time--;
        updateTimerDisplay();
      } else {
        clearInterval(timerInterval);
        message.textContent = "Time’s up! Take a 5-minute break ☕";
        playSound();
        timerRunning = false;
      }
    }, 1000);
  }
});

// Pause timer
pauseBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerRunning = false;
  message.textContent = "Paused ⏸️";
});

// Reset timer
resetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerRunning = false;
  time = 25 * 60;
  updateTimerDisplay();
  message.textContent = "Ready to focus?";
});

// Play sound when time’s up
function playSound() {
  const audio = new Audio("https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3");
  audio.play();
}

// Initial display
updateTimerDisplay();
