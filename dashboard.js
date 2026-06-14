const writingCount = document.getElementById("writingCount");
const sentenceCount = document.getElementById("sentenceCount");
const vocabularyCount = document.getElementById("vocabularyCount");
const savedWordCount = document.getElementById("savedWordCount");
const wrongAnswerCount = document.getElementById("wrongAnswerCount");

writingCount.textContent =
  (Number(localStorage.getItem("bandbridge_writing_count")) || 0) + "회";

sentenceCount.textContent =
  (Number(localStorage.getItem("bandbridge_sentence_count")) || 0) + "회";

vocabularyCount.textContent =
  (Number(localStorage.getItem("bandbridge_vocabulary_count")) || 0) + "회";

const savedWords =
  JSON.parse(localStorage.getItem("bandbridge_saved_words")) || [];

savedWordCount.textContent = savedWords.length + "개";

const wrongAnswers =
  JSON.parse(localStorage.getItem("bandbridge_wrong_answers")) || [];

wrongAnswerCount.textContent = wrongAnswers.length + "개";