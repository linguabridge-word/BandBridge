const wrongList = document.getElementById("wrongList");
const clearWrongBtn = document.getElementById("clearWrongBtn");

function renderWrongAnswers() {
  const wrong =
    JSON.parse(localStorage.getItem("bandbridge_wrong_answers")) || [];

  if (wrong.length === 0) {
    wrongList.innerHTML = "🎉 저장된 오답이 없습니다.";
    return;
  }

  wrongList.innerHTML = "";

  wrong.forEach((item, index) => {
    const div = document.createElement("div");

    div.className = "card";

    div.innerHTML = `
      <h3>${index + 1}. [${item.level}] ${item.question}</h3>

      <p>
        <strong>내 답:</strong>
        ${item.userAnswer}
      </p>

      <p>
        <strong>정답:</strong>
        ${item.correctAnswer}
      </p>

      <hr>
    `;

    wrongList.appendChild(div);
  });
}

clearWrongBtn.addEventListener("click", () => {
  localStorage.removeItem("bandbridge_wrong_answers");
  renderWrongAnswers();
});

renderWrongAnswers();