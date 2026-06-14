const savedWordsCount = document.getElementById("savedWordsCount");
const savedWordsList = document.getElementById("savedWordsList");
const clearSavedWordsBtn = document.getElementById("clearSavedWordsBtn");

function getSavedWords() {
  return JSON.parse(localStorage.getItem("bandbridge_saved_words")) || [];
}

function saveWords(words) {
  localStorage.setItem("bandbridge_saved_words", JSON.stringify(words));
}

function renderSavedWords() {
  let savedWords = getSavedWords();

  savedWords.sort((a, b) => {
    return a.word.localeCompare(b.word);
  });

  savedWordsCount.textContent = `저장 단어: ${savedWords.length}개`;

  if (savedWords.length === 0) {
    savedWordsList.innerHTML = "저장된 단어가 없습니다.";
    return;
  }

  savedWordsList.innerHTML = "";

  savedWords.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "result-box";

    div.innerHTML = `
      <h3>${index + 1}. ${item.word}</h3>
      <p><strong>A2:</strong> ${item.a2}</p>
      <p><strong>B1:</strong> ${item.b1}</p>
      <p><strong>B2:</strong> ${item.b2}</p>
      <p><strong>C1:</strong> ${item.c1}</p>
      <p><strong>IELTS:</strong> ${item.ielts}</p>
      <p><strong>예문:</strong> ${item.example}</p>
      <p><small>저장일: ${item.date || "기록 없음"}</small></p>
      <button class="delete-word-btn" data-word="${item.word}">
        이 단어 삭제
      </button>
    `;

    savedWordsList.appendChild(div);
  });

  const deleteButtons = document.querySelectorAll(".delete-word-btn");

  deleteButtons.forEach(button => {
    button.addEventListener("click", () => {
      const wordToDelete = button.dataset.word;

      const updatedWords = getSavedWords().filter(item => {
        return item.word !== wordToDelete;
      });

      saveWords(updatedWords);
      renderSavedWords();
    });
  });
}

clearSavedWordsBtn.addEventListener("click", () => {
  const confirmDelete = confirm("저장된 단어를 모두 삭제하시겠습니까?");

  if (!confirmDelete) return;

  localStorage.removeItem("bandbridge_saved_words");
  renderSavedWords();
});

renderSavedWords();