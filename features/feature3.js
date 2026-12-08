// Feature 3
// Owner: Iveta 
// What this feature does: Timer for the quiz
// Write your code below. Only change this file and your own section in index.html.
// Keep any data (word lists, questions, recipes) inside this file.

// Timer Variables
let timeLeft = 15;
let timerInterval;

// Countdown Function
function countdown() {
  timeLeft—;
  
  const timerElement = document.getElementById(«timer»);
  if (timerElement) {
    timerElement.textContent = timeLeft;
  }

  if (timeLeft <= 0) {
    clearInterval(timerInterval);
    // Call checkAnswer function when time is up (if it exists)
    if (typeof checkAnswer === ‘function’) {
      checkAnswer(-1);
    }
  }
}

// Start Timer Function
function startTimer() {
  timeLeft = 15;
  
  const timerElement = document.getElementById(«timer»);
  if (timerElement) {
    timerElement.textContent = timeLeft;
  }
  
  clearInterval(timerInterval); // Clear any existing timers
  timerInterval = setInterval(countdown, 1000);
}
