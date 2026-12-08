// Feature 2 - Timer Logic by Iveta

// Переменные для таймера
let timeLeft = 15;
let timer;

// Функция обратного отсчета
function countdown() {
  timeLeft--;
  
  // Обновляем цифру на экране
  const timerElement = document.getElementById("timer");
  if (timerElement) {
    timerElement.textContent = timeLeft;
  }

  // Если время вышло
  if (timeLeft <= 0) {
    clearInterval(timer);
    // Вызываем функцию проверки (она написана в другом файле, поэтому проверяем, существует ли она)
    if (typeof checkAnswer === 'function') {
      checkAnswer(-1); 
    }
  }
}

// Функция для запуска таймера (будет вызываться в главном файле)
function startTimer() {
  timeLeft = 15;
  
  const timerElement = document.getElementById("timer");
  if (timerElement) {
    timerElement.textContent = timeLeft;
  }
  
  clearInterval(timer); // Очищаем старый таймер, если был
  timer = setInterval(countdown, 1000); // Запускаем новый (1 секунда)
}
