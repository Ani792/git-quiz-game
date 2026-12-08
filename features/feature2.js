// Feature 2 - Timer Logic by Iveta
let currentQuestion = 0;
let score = 0;
let streak = 0;
let timeLeft = 15;
let timer;
let answered = false;
let selectedQuestions = [];

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  streak = 0;

  selectedQuestions = getRandomQuestions();

  document.getElementById("feature1").hidden = true;
  document.getElementById("feature3").hidden = true;
  document.getElementById("feature2").hidden = false;

  showQuestion();
}

function showQuestion() {
  clearInterval(timer);

  answered = false;
  timeLeft = 15;

  const q = selectedQuestions[currentQuestion];

  document.getElementById("question-number").textContent =
    "Question " + (currentQuestion + 1) + " / 10";

  document.getElementById("difficulty").textContent = q.difficulty;

  document.getElementById("question").textContent = q.question;

  document.getElementById("timer").textContent = timeLeft;

  document.getElementById("explanation").textContent = "";

  document.getElementById("streak-message").textContent = "";

  document.getElementById("progress-bar").style.width =
    (currentQuestion / 10 * 100) + "%";

  const answers = document.getElementById("answers");

  answers.innerHTML = "";

  q.answers.forEach(function(answer, index) {
    const button = document.createElement("button");

    button.textContent = answer;
    button.className = "answer-btn";

    button.addEventListener("click", function() {
      checkAnswer(index);
    });

    answers.appendChild(button);
  });

  nextBtn.hidden = true;

  nextBtn.textContent =
    currentQuestion === 9 ? "See Results" : "Next Question";

  timer = setInterval(countdown, 1000);
}

function countdown() {
  timeLeft--;

  document.getElementById("timer").textContent = timeLeft;

  if (timeLeft <= 0) {
    clearInterval(timer);
    checkAnswer(-1);
  }
}

function checkAnswer(selected) {
  if (answered) return;

  answered = true;

  clearInterval(timer);

  const q = selectedQuestions[currentQuestion];

  const buttons = document.querySelectorAll(".answer-btn");

  buttons.forEach(function(button, index) {
    button.disabled = true;

    if (index === q.correct) {
      button.classList.add("correct");
    } else if (index === selected) {
      button.classList.add("wrong");
    }
  });

  if (selected === q.correct) {
    score += 10;
    streak++;

    if (streak === 3) {
      document.getElementById("streak-message").textContent =
        "🔥 Amazing! 3 correct answers in a row!";
    }
  } else {
    streak = 0;
  }

  document.getElementById("explanation").textContent =
    selected === -1
      ? "Time is up! " + q.explanation
      : q.explanation;

  nextBtn.hidden = false;
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < 10) {
    showQuestion();
  } else {
    clearInterval(timer);
    showResults(score);
  }
}
