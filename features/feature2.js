// Feature 2 - Timer Logic by Iveta

let timeLeft = 15;
let timer;

function countdown() {
  timeLeft--;
  

  const timerElement = document.getElementById("timer");
  if (timerElement) {
    timerElement.textContent = timeLeft;
  }


  if (timeLeft <= 0) {
    clearInterval(timer);
   
    if (typeof checkAnswer === 'function') {
      checkAnswer(-1); 
    }
  }
}


function startTimer() {
  timeLeft = 15;
  
  const timerElement = document.getElementById("timer");
  if (timerElement) {
    timerElement.textContent = timeLeft;
  }
  
  clearInterval(timer);
  timer = setInterval(countdown, 1000); 
}
