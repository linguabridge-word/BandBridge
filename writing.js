const newPromptBtn = document.getElementById("newPromptBtn");
const promptMeta = document.getElementById("promptMeta");
const promptQuestion = document.getElementById("promptQuestion");

const essayInput = document.getElementById("essayInput");
const writingWordCount = document.getElementById("writingWordCount");
const wordGuide = document.getElementById("wordGuide");

const timerText = document.getElementById("timerText");
const startTimerBtn = document.getElementById("startTimerBtn");
const resetTimerBtn = document.getElementById("resetTimerBtn");

const feedbackBtn = document.getElementById("feedbackBtn");
const aiFeedbackBtn = document.getElementById("aiFeedbackBtn");

const writingResult = document.getElementById("writingResult");
const estimatedBand = document.getElementById("estimatedBand");
const taskScore = document.getElementById("taskScore");
const coherenceScore = document.getElementById("coherenceScore");
const lexicalScore = document.getElementById("lexicalScore");
const grammarScore = document.getElementById("grammarScore");
const writingRecommendation = document.getElementById("writingRecommendation");
const saveWritingBtn = document.getElementById("saveWritingBtn");

const aiResult = document.getElementById("aiResult");
const aiStatus = document.getElementById("aiStatus");
const aiFeedbackText = document.getElementById("aiFeedbackText");

let currentPrompt = null;
let timerSeconds = 40 * 60;
let timerInterval = null;
let currentWritingResult = null;

newPromptBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * writingPrompts.length);
  currentPrompt = writingPrompts[randomIndex];

  promptMeta.textContent = `${currentPrompt.type} · ${currentPrompt.topic}`;
  promptQuestion.textContent = currentPrompt.question;
});

essayInput.addEventListener("input", () => {
  updateWordCount();

  localStorage.setItem(
    "bandbridge_writing_draft",
    essayInput.value
  );
});

startTimerBtn.addEventListener("click", () => {
  if (timerInterval) return;

  timerInterval = setInterval(() => {
    timerSeconds--;
    updateTimer();

    if (timerSeconds <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      alert("시간이 종료되었습니다.");
    }
  }, 1000);
});

resetTimerBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timerSeconds = 40 * 60;
  updateTimer();
});

feedbackBtn.addEventListener("click", () => {
  const essay = essayInput.value.trim();

  if (!currentPrompt) {
    alert("먼저 문제를 선택해 주세요.");
    return;
  }

  if (!essay) {
    alert("에세이를 입력해 주세요.");
    return;
  }

  const count = countWords(essay);
  const basicFeedback = makeBasicFeedback(count);
  const bandResult = estimateBandScore(essay, count);
  const analysis = analyzeEssay(essay);

  estimatedBand.textContent = bandResult.overall;
  taskScore.textContent = bandResult.taskResponse;
  coherenceScore.textContent = bandResult.coherence;
  lexicalScore.textContent = bandResult.lexical;
  grammarScore.textContent = bandResult.grammar;

  writingRecommendation.innerHTML = `
    ${basicFeedback.recommendation}
    <br><br>
    <strong>추가 분석</strong><br>
    ${analysis.join("<br>")}
  `;

  currentWritingResult = {
    prompt: currentPrompt,
    essay,
    wordCount: count,
    bandResult,
    analysis,
    date: new Date().toLocaleString()
  };

  writingResult.style.display = "block";
});

aiFeedbackBtn.addEventListener("click", () => {
  const essay = essayInput.value.trim();

  if (!currentPrompt) {
    alert("먼저 문제를 선택해 주세요.");
    return;
  }

  if (!essay) {
    alert("에세이를 입력해 주세요.");
    return;
  }

  aiResult.style.display = "block";
  aiStatus.textContent = "AI 첨삭 기능은 준비 중입니다.";
  aiFeedbackText.innerHTML = `
    다음 단계에서 OpenAI API를 연결하면 이곳에 실제 IELTS 첨삭 결과가 표시됩니다.<br><br>
    제공될 예정인 항목:<br>
    - Overall Band<br>
    - Task Response<br>
    - Coherence & Cohesion<br>
    - Lexical Resource<br>
    - Grammar<br>
    - 문장별 개선 제안
  `;
});

saveWritingBtn.addEventListener("click", () => {
  if (!currentWritingResult) {
    alert("저장할 Writing 결과가 없습니다.");
    return;
  }

  const saved = JSON.parse(localStorage.getItem("bandbridge_writing")) || [];
  saved.push(currentWritingResult);

  localStorage.setItem("bandbridge_writing", JSON.stringify(saved));
  increaseCount("bandbridge_writing_count");
  localStorage.removeItem("bandbridge_writing_draft");

  alert("Writing 기록이 저장되었습니다.");
});

function countWords(text) {
  return text.trim().split(/\s+/).filter(word => word.length > 0).length;
}

function updateWordCount() {
  const count = countWords(essayInput.value);
  writingWordCount.textContent = `Words: ${count}`;

  if (count >= 250) {
    wordGuide.textContent = "좋아요. IELTS Task 2 권장 단어 수를 충족했어요.";
    wordGuide.className = "good-text";
  } else {
    wordGuide.textContent = `250단어까지 ${250 - count}단어 남았습니다.`;
    wordGuide.className = "warning-text";
  }
}

function updateTimer() {
  const minutes = Math.floor(timerSeconds / 60);
  const seconds = timerSeconds % 60;

  timerText.textContent =
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function makeBasicFeedback(wordCount) {
  if (wordCount < 120) {
    return {
      recommendation: "먼저 주장 1개, 이유 2개, 예시 1개를 추가해 보세요."
    };
  }

  if (wordCount < 250) {
    return {
      recommendation: "서론, 본론 2개, 결론 구조로 확장해 보세요."
    };
  }

  return {
    recommendation: "기본 분량은 충족했습니다. 다음 단계에서는 AI 첨삭으로 문법, 어휘, 논리 구조를 분석할 수 있어요."
  };
}

function analyzeEssay(text) {
  const messages = [];

  const paragraphs = text
    .split(/\n\s*\n/)
    .filter(p => p.trim().length > 0);

  if (paragraphs.length < 3) {
    messages.push("⚠ 문단 수가 적습니다. 3~5개의 문단 구성을 권장해요.");
  } else if (paragraphs.length <= 5) {
    messages.push("✅ 문단 구성이 적절해 보여요.");
  } else {
    messages.push("⚠ 문단 수가 많은 편입니다. 필요 이상으로 나누지 않았는지 확인해 보세요.");
  }

  const linkingWords = [
    "however",
    "therefore",
    "moreover",
    "furthermore",
    "in addition",
    "for example",
    "on the other hand",
    "consequently",
    "nevertheless"
  ];

  let linkingCount = 0;

  linkingWords.forEach(word => {
    const regex = new RegExp(`\\b${escapeRegex(word)}\\b`, "gi");
    const matches = text.match(regex);

    if (matches) {
      linkingCount += matches.length;
    }
  });

  if (linkingCount === 0) {
    messages.push("⚠ 연결어 사용이 거의 없습니다. However, Therefore, In addition 등을 활용해 보세요.");
  } else {
    messages.push(`✅ 연결어를 ${linkingCount}회 사용하셨습니다.`);
  }

  const repeatedWords = ["good", "bad", "important", "people", "thing", "think"];

  repeatedWords.forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, "gi");
    const matches = text.match(regex);

    if (matches && matches.length >= 3) {
      messages.push(`⚠ "${word}" 표현이 ${matches.length}회 반복되었습니다. 다른 표현으로 바꿔 보세요.`);
    }
  });

  const sentences = text
    .split(/[.!?]+/)
    .filter(s => s.trim().length > 0);

  if (sentences.length > 0) {
    const totalWords = countWords(text);
    const average = Math.round(totalWords / sentences.length);

    if (average < 10) {
      messages.push("⚠ 문장이 짧은 편입니다. 다양한 문장 구조를 사용해 보세요.");
    } else {
      messages.push(`✅ 평균 문장 길이는 약 ${average}단어입니다.`);
    }
  }

  return messages;
}

function estimateBandScore(text, wordCount) {
  if (wordCount < 50) {
    return {
      overall: 2.0,
      taskResponse: 2.0,
      coherence: 2.0,
      lexical: 2.0,
      grammar: 2.0
    };
  }

  let taskResponse = 4.0;
  let coherence = 4.0;
  let lexical = 4.0;
  let grammar = 4.0;

  const paragraphs = text
    .split(/\n\s*\n/)
    .filter(p => p.trim().length > 0);

  if (wordCount >= 250) taskResponse += 1;
  if (paragraphs.length >= 3 && paragraphs.length <= 5) coherence += 1;

  const linkingWords = [
    "however",
    "therefore",
    "moreover",
    "furthermore",
    "in addition",
    "for example",
    "on the other hand",
    "consequently"
  ];

  let linkingCount = 0;

  linkingWords.forEach(word => {
    const regex = new RegExp(`\\b${escapeRegex(word)}\\b`, "gi");
    const matches = text.match(regex);
    if (matches) linkingCount += matches.length;
  });

  if (linkingCount >= 3) coherence += 0.5;
  if (linkingCount >= 5) coherence += 0.5;

  const academicWords = [
    "significant",
    "crucial",
    "beneficial",
    "detrimental",
    "consequently",
    "individuals",
    "society",
    "development",
    "environmental",
    "education"
  ];

  let academicCount = 0;

  academicWords.forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, "gi");
    const matches = text.match(regex);
    if (matches) academicCount += matches.length;
  });

  if (academicCount >= 3) lexical += 0.5;
  if (academicCount >= 6) lexical += 0.5;

  const sentences = text
    .split(/[.!?]+/)
    .filter(s => s.trim().length > 0);

  if (sentences.length >= 8) grammar += 0.5;

  const averageSentenceLength =
    sentences.length > 0 ? Math.round(wordCount / sentences.length) : 0;

  if (averageSentenceLength >= 12 && averageSentenceLength <= 25) {
    grammar += 0.5;
  }

  taskResponse = limitScore(taskResponse);
  coherence = limitScore(coherence);
  lexical = limitScore(lexical);
  grammar = limitScore(grammar);

  const overall = roundBand(
    (taskResponse + coherence + lexical + grammar) / 4
  );

  return {
    overall,
    taskResponse,
    coherence,
    lexical,
    grammar
  };
}

function limitScore(score) {
  if (score > 7.5) return 7.5;
  if (score < 1.0) return 1.0;
  return score;
}

function roundBand(score) {
  return Math.round(score * 2) / 2;
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function increaseCount(key) {
  const current = Number(localStorage.getItem(key)) || 0;
  localStorage.setItem(key, current + 1);
}

updateTimer();
updateWordCount();

const draft = localStorage.getItem("bandbridge_writing_draft");

if (draft) {
  essayInput.value = draft;
  updateWordCount();
}