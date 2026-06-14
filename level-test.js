const testIntro = document.getElementById("testIntro");
const testBox = document.getElementById("testBox");
const resultBox = document.getElementById("resultBox");

const startTestBtn = document.getElementById("startTestBtn");
const nextQuestionBtn = document.getElementById("nextQuestionBtn");

const questionNumber = document.getElementById("questionNumber");
const questionLevel = document.getElementById("questionLevel");
const questionText = document.getElementById("questionText");
const choicesBox = document.getElementById("choicesBox");
const confidenceSelect = document.getElementById("confidenceSelect");
const testProgressFill = document.getElementById("testProgressFill");

const finalLevel = document.getElementById("finalLevel");
const scoreText = document.getElementById("scoreText");
const skillAnalysis = document.getElementById("skillAnalysis");
const recommendation = document.getElementById("recommendation");

// -------------------------
// 랜덤 문제 선택
// -------------------------
function getRandomQuestions(array, count) {
  const shuffled = [...array].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// A1~C1에서 각각 2문제씩 → 총 10문제
const questions = [
  ...getRandomQuestions(questionsA1, 2),
  ...getRandomQuestions(questionsA2, 2),
  ...getRandomQuestions(questionsB1, 2),
  ...getRandomQuestions(questionsB2, 2),
  ...getRandomQuestions(questionsC1, 2)
].sort(() => Math.random() - 0.5);

let currentIndex = 0;
let selectedChoice = null;
let answers = [];

startTestBtn.addEventListener("click", () => {
  testIntro.style.display = "none";
  testBox.style.display = "block";
  showQuestion();
});

nextQuestionBtn.addEventListener("click", () => {
  if (selectedChoice === null) {
    alert("답을 선택해 주세요.");
    return;
  }

  const currentQuestion = questions[currentIndex];
  const isCorrect = selectedChoice === currentQuestion.answer;

  if (!isCorrect) {

  const wrong =
    JSON.parse(localStorage.getItem("bandbridge_wrong_answers")) || [];

  wrong.push({
    level: currentQuestion.level,
    question: currentQuestion.question,
    userAnswer: currentQuestion.choices[selectedChoice],
    correctAnswer: currentQuestion.choices[currentQuestion.answer]
  });

  localStorage.setItem(
    "bandbridge_wrong_answers",
    JSON.stringify(wrong)
  );
}

  answers.push({
    questionId: currentQuestion.id,
    level: currentQuestion.level,
    skill: currentQuestion.skill,
    correct: isCorrect,
    confidence: confidenceSelect.value
  });

  currentIndex++;

  if (currentIndex >= questions.length) {
    showResult();
  } else {
    showQuestion();
  }
});

function showQuestion() {
  selectedChoice = null;
  confidenceSelect.value = "normal";

  const q = questions[currentIndex];

  questionNumber.textContent =
    `Question ${currentIndex + 1} / ${questions.length}`;

  questionLevel.textContent = q.level;
  questionText.textContent = q.question;

  testProgressFill.style.width =
    `${((currentIndex + 1) / questions.length) * 100}%`;

  choicesBox.innerHTML = "";

  q.choices.forEach((choice, index) => {
    const button = document.createElement("button");

    button.className = "choice-btn";
    button.textContent = choice;

    button.addEventListener("click", () => {
      selectedChoice = index;

      document.querySelectorAll(".choice-btn").forEach(btn => {
        btn.classList.remove("selected");
      });

      button.classList.add("selected");
    });

    choicesBox.appendChild(button);
  });
}

function showResult() {
  testBox.style.display = "none";
  resultBox.style.display = "block";

  const correctCount =
    answers.filter(a => a.correct).length;

  const level = calculateLevel(correctCount);

  localStorage.setItem(
    "bandbridge_current_level",
    level
  );

  finalLevel.textContent = level;

  scoreText.textContent =
    `${correctCount} / ${questions.length} 정답`;

  skillAnalysis.innerHTML = makeSkillAnalysis();
  recommendation.innerHTML = makeRecommendation(level);

  localStorage.setItem(
    "bandbridge_level_test_result",
    JSON.stringify({
      level,
      score: correctCount,
      answers,
      date: new Date().toLocaleString()
    })
  );
}

function calculateLevel(score) {
  if (score <= 2) return "A1";
  if (score <= 4) return "A2";
  if (score <= 6) return "B1";
  if (score <= 8) return "B2";
  return "C1";
}

function makeSkillAnalysis() {
  const skills = {};

  answers.forEach(answer => {
    if (!skills[answer.skill]) {
      skills[answer.skill] = {
        total: 0,
        correct: 0
      };
    }

    skills[answer.skill].total++;

    if (answer.correct) {
      skills[answer.skill].correct++;
    }
  });

  let html = "";

  for (const skill in skills) {
    const data = skills[skill];
    const percent = Math.round(
      (data.correct / data.total) * 100
    );

    html +=
      `${convertSkillName(skill)}: ${data.correct}/${data.total} (${percent}%)<br>`;
  }

  return html;
}

function convertSkillName(skill) {
  const names = {
    grammar: "문법",
    vocabulary: "어휘",
    reading: "독해",
    paraphrasing: "패러프레이징",
    cohesion: "연결어"
  };

  return names[skill] || skill;
}

function makeRecommendation(level) {
  if (level === "A1" || level === "A2") {
    return "추천 학습: Smart Vocabulary부터 학습하신 후 Sentence Builder를 함께 활용해 보세요.";
  }

  if (level === "B1") {
    return "추천 학습: Sentence Builder와 Smart Vocabulary를 병행하면서 표현력을 늘려 보세요.";
  }

  if (level === "B2") {
    return "추천 학습: IELTS Writing Task 2 연습과 어휘 확장을 함께 진행해 보세요.";
  }

  return "추천 학습: IELTS 실전 Writing과 Speaking 중심으로 학습해 보세요.";
}