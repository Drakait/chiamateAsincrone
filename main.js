let countdown;
let remainingSeconds = 0;
let isPaused = false;

let input = document.querySelector('#secondsInput');
let display = document.querySelector('#display');
let startBtn = document.querySelector('#startBtn');
let pauseBtn = document.querySelector('#pauseBtn');
let resetBtn = document.querySelector('#resetBtn');

startBtn.addEventListener('click', () => startTimer());
pauseBtn.addEventListener('click', () => pauseTimer());
resetBtn.addEventListener('click', () => resetTimer());

// Start
let startTimer = () => {
  if (!isPaused) {
    remainingSeconds = parseInt(input.value, 10);
  }
  if (isNaN(remainingSeconds) || remainingSeconds <= 0) return;

  clearInterval(countdown);
  countdown = setInterval(() => {
    if (remainingSeconds <= 0) {
      clearInterval(countdown);
      display.textContent = '00:00';
      display.classList.remove('glow');
      return;
    }
    remainingSeconds--;
    updateDisplay();
  }, 1000);

  display.classList.add('glow');
  isPaused = false;
};

// Pause
let pauseTimer = () => {
  clearInterval(countdown);
  display.classList.remove('glow');
  isPaused = true;
};

// Reset
let resetTimer = () => {
  clearInterval(countdown);
  input.value = '';
  remainingSeconds = 0;
  isPaused = false;
  display.textContent = '00:00';
  display.classList.remove('glow');
};

// Display update
let updateDisplay = () => {
  let minutes = Math.floor(remainingSeconds / 60);
  let seconds = remainingSeconds % 60;
  display.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};