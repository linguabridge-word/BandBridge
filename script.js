const currentLevelText = document.getElementById("currentLevelText");
const testScoreText = document.getElementById("testScoreText");
const savedWordHomeCount = document.getElementById("savedWordHomeCount");
const wrongAnswerHomeCount = document.getElementById("wrongAnswerHomeCount");

const progressFill = document.getElementById("progressFill");
const openLevelBtn = document.getElementById("openLevelBtn");
const levelPanel = document.getElementById("levelPanel");
const levelButtons = document.querySelectorAll(".level-btn");
const homeRecommendation = document.getElementById("homeRecommendation");

const levelProgress = {
  A1: 5,
  A2: 20,
  B1: 40,
  B2: 65,
  C1: 90
};

loadHome();

openLevelBtn.addEventListener("click", () => {
  levelPanel.classList.toggle("show");
});

levelButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedLevel = button.dataset.level;

    localStorage.setItem("bandbridge_current_level", selectedLevel);

    updateLevelUI(selectedLevel);
    updateRecommendation(selectedLevel);

    levelPanel.classList.remove("show");
  });
});

function loadHome() {
  const savedLevel = localStorage.getItem("bandbridge_current_level");
  const testResult = JSON.parse(localStorage.getItem("bandbridge_level_test_result"));
  const savedWords = JSON.parse(localStorage.getItem("bandbridge_saved_words")) || [];
  const wrongAnswers = JSON.parse(localStorage.getItem("bandbridge_wrong_answers")) || [];

  if (savedLevel) {
    updateLevelUI(savedLevel);
    updateRecommendation(savedLevel);
  } else {
    currentLevelText.textContent = "설정 안 됨";
    progressFill.style.width = "0%";
    homeRecommendation.textContent = "레벨 테스트를 먼저 진행해 주세요.";
  }

  if (testResult) {
    testScoreText.textContent = `${testResult.level} (${testResult.score}/10)`;
  } else {
    testScoreText.textContent = "기록 없음";
  }

  savedWordHomeCount.textContent = `${savedWords.length}개`;
  wrongAnswerHomeCount.textContent = `${wrongAnswers.length}개`;
}

function updateLevelUI(level) {
  currentLevelText.textContent = level;
  progressFill.style.width = `${levelProgress[level] || 0}%`;
}

function updateRecommendation(level) {
  if (level === "A1" || level === "A2") {
    homeRecommendation.textContent =
      "추천 학습: Smart Vocabulary로 기본 단어를 확장하고 Sentence Builder로 짧은 문장을 연습해 보세요.";
  } else if (level === "B1") {
    homeRecommendation.textContent =
      "추천 학습: Sentence Builder와 Writing Practice를 함께 사용하면서 B2 수준의 표현을 늘려 보세요.";
  } else if (level === "B2") {
    homeRecommendation.textContent =
      "추천 학습: Writing Practice를 중심으로 IELTS Task 2 구조와 표현을 강화해 보세요.";
  } else if (level === "C1") {
    homeRecommendation.textContent =
      "추천 학습: IELTS 실전 Writing과 고급 어휘 표현을 중심으로 학습해 보세요.";
  } else {
    homeRecommendation.textContent = "레벨 테스트를 먼저 진행해 주세요.";
  }
}