function showResults(finalScore) {
  document.getElementById("feature2").hidden = true;

  document.getElementById("feature3").hidden = false;

  let message = "Keep practicing!";

  if (finalScore >= 90) {
    message = "🏆 Git Master! Excellent work!";
  } else if (finalScore >= 70) {
    message = "🌟 Git Expert! Great job!";
  } else if (finalScore >= 50) {
    message = "👏 Good job! Keep learning!";
  }function showResults(finalScore) {
  document.getElementById("feature2").hidden = true;

  document.getElementById("feature3").hidden = false;

  let message = "Keep practicing!";

  if (finalScore >= 90) {
    message = "🏆 Git Master! Excellent work!";
  } else if (finalScore >= 70) {
    message = "🌟 Git Expert! Great job!";
  } else if (finalScore >= 50) {
    message = "👏 Good job! Keep learning!";
  }

  document.getElementById("feature3-content").innerHTML = `
    <h2>Quiz Completed!</h2>
    <h1 id="result-score">${finalScore} / 100</h1>
    <p>${message}</p>
    <button onclick="startQuiz()">Play Again</button>
  `;
}
//Feature 3 -Results Display
//Developed by Marieta Shahvaladyan

  document.getElementById("feature3-content").innerHTML = `
    <h2>Quiz Completed!</h2>
    <h1 id="result-score">${finalScore} / 100</h1>
    <p>${message}</p>
    <button onclick="startQuiz()">Play Again</button>
  `;
}
//Feature 3 -Results Display
//Developed by Marieta Shahvaladyan
