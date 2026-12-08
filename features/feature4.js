// Feature 4
// Owner: [your name]
// What this feature does: [one sentence]
//
// Write your code below. Only change this file and your own section in index.html.
// Keep any data (word lists, questions, recipes) inside this file.

document.getElementById("feature4-content").textContent =
  "Feature 4 is working. Replace this with your feature.";

let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let streak = 0;
let answered = false;

function startQuiz() {
  if (typeof getRandomQuestions !== "function") return;

  currentQuestions = getRandomQuestions();
  currentQuestionIndex = 0;
  score = 0;
  streak = 0;

  const section1 = document.getElementById("feature1");
  const section2 = document.getElementById("feature2");
  const section3 = document.getElementById("feature3");

  if (section1) section1.hidden = true;
  if (section3) section3.hidden = true;
  if (section2) section2.hidden = false;

  renderQuestion();
}

function renderQuestion() {
  answered = false;
  const q = currentQuestions[currentQuestionIndex];
  if (!q) return;

  const questionNumberEl = document.getElementById("question-number");
  const difficultyEl = document.getElementById("difficulty");
  const progressBarEl = document.getElementById("progress-bar");
  const questionEl = document.getElementById("question");
  const answersEl = document.getElementById("answers");
  const streakEl = document.getElementById("streak-message");
  const explanationEl = document.getElementById("explanation");
  const nextBtn = document.getElementById("next-btn");

  if (questionNumberEl) {
    questionNumberEl.textContent = `Question ${currentQuestionIndex + 1} / ${currentQuestions.length}`;
  }
  if (difficultyEl) {
    difficultyEl.textContent = q.difficulty;
  }
  if (progressBarEl) {
    progressBarEl.style.width = `${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%`;
  }
  if (questionEl) {
    questionEl.textContent = q.question;
  }
  if (streakEl) {
    streakEl.textContent = streak > 1 ? `🔥 Streak: ${streak}` : "";
  }
  if (explanationEl) {
    explanationEl.textContent = "";
  }
  if (nextBtn) {
    nextBtn.hidden = true;
  }

  if (answersEl) {
    answersEl.innerHTML = "";
    q.answers.forEach((answerText, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = answerText;
      btn.addEventListener("click", () => checkAnswer(index));
      answersEl.appendChild(btn);
    });
  }

  if (typeof startTimer === "function") {
    startTimer();
  }
}

function checkAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  if (typeof timer !== "undefined") {
    clearInterval(timer);
  }

  const q = currentQuestions[currentQuestionIndex];
  const explanationEl = document.getElementById("explanation");
  const streakEl = document.getElementById("streak-message");
  const nextBtn = document.getElementById("next-btn");
  const answersEl = document.getElementById("answers");

  if (answersEl) {
    const buttons = answersEl.querySelectorAll("button");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correct) {
        btn.classList.add("correct");
      } else if (idx === selectedIndex) {
        btn.classList.add("wrong");
      }
    });
  }

  if (selectedIndex === q.correct) {
    score += 10;
    streak += 1;
    if (explanationEl) {
      explanationEl.textContent = `✅ Correct! ${q.explanation}`;
    }
  } else {
    streak = 0;
    if (explanationEl) {
      explanationEl.textContent = selectedIndex === -1
        ? `⏰ Time's up! ${q.explanation}`
        : `❌ Incorrect. ${q.explanation}`;
    }
  }

  if (streakEl) {
    streakEl.textContent = streak > 1 ? `🔥 Streak: ${streak}` : "";
  }

  if (nextBtn) {
    nextBtn.hidden = false;
    nextBtn.textContent =
      currentQuestionIndex + 1 === currentQuestions.length ? "See Results" : "Next Question";
  }
}

function goToNextQuestion() {
  currentQuestionIndex += 1;
  if (currentQuestionIndex < currentQuestions.length) {
    renderQuestion();
  } else if (typeof showResults === "function") {
    showResults(score);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start-btn");
  const nextBtn = document.getElementById("next-btn");

  if (startBtn) {
    startBtn.addEventListener("click", startQuiz);
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", goToNextQuestion);
  }
});
