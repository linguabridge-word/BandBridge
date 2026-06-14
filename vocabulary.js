const wordInput = document.getElementById("wordInput");
const searchWordBtn = document.getElementById("searchWordBtn");
const saveWordBtn = document.getElementById("saveWordBtn");

const vocabResult = document.getElementById("vocabResult");

const a2Word = document.getElementById("a2Word");
const b1Word = document.getElementById("b1Word");
const b2Word = document.getElementById("b2Word");
const c1Word = document.getElementById("c1Word");
const ieltsWord = document.getElementById("ieltsWord");
const exampleSentence = document.getElementById("exampleSentence");

let currentVocabData = null;

const vocabularyMap = {
  important: {
    a2: "important",
    b1: "significant",
    b2: "essential",
    c1: "crucial",
    ielts: "of considerable importance",
    example: "Education plays a crucial role in modern society."
  },

  good: {
    a2: "good",
    b1: "useful",
    b2: "beneficial",
    c1: "advantageous",
    ielts: "highly beneficial",
    example: "Regular exercise is highly beneficial for overall health."
  },

  bad: {
    a2: "bad",
    b1: "harmful",
    b2: "damaging",
    c1: "detrimental",
    ielts: "have adverse effects on",
    example: "Smoking can have adverse effects on public health."
  },

  people: {
    a2: "people",
    b1: "individuals",
    b2: "members of society",
    c1: "citizens",
    ielts: "the general public",
    example: "The general public should be encouraged to recycle."
  },

  problem: {
    a2: "problem",
    b1: "issue",
    b2: "challenge",
    c1: "difficulty",
    ielts: "pressing concern",
    example: "Climate change is a pressing concern worldwide."
  },

  solution: {
    a2: "solution",
    b1: "answer",
    b2: "approach",
    c1: "strategy",
    ielts: "long-term solution",
    example: "Investment in education is a long-term solution."
  },

  increase: {
    a2: "increase",
    b1: "grow",
    b2: "rise",
    c1: "expand",
    ielts: "experience significant growth",
    example: "The economy experienced significant growth."
  },

  decrease: {
    a2: "decrease",
    b1: "reduce",
    b2: "decline",
    c1: "drop",
    ielts: "experience a substantial decline",
    example: "Pollution levels experienced a substantial decline."
  },

  help: {
    a2: "help",
    b1: "support",
    b2: "assist",
    c1: "facilitate",
    ielts: "play a key role in",
    example: "Technology plays a key role in education."
  },

  education: {
    a2: "education",
    b1: "schooling",
    b2: "learning",
    c1: "academic development",
    ielts: "educational attainment",
    example: "Educational attainment influences career opportunities."
  },

  environment: {
    a2: "environment",
    b1: "nature",
    b2: "surroundings",
    c1: "ecosystem",
    ielts: "the natural environment",
    example: "Protecting the natural environment is essential."
  },

  technology: {
    a2: "technology",
    b1: "modern technology",
    b2: "technological innovation",
    c1: "advanced technology",
    ielts: "technological advancement",
    example: "Technological advancement has transformed communication."
  },

  government: {
    a2: "government",
    b1: "authorities",
    b2: "public sector",
    c1: "state institutions",
    ielts: "government authorities",
    example: "Government authorities should invest in education."
  },

  children: {
    a2: "children",
    b1: "young people",
    b2: "students",
    c1: "adolescents",
    ielts: "the younger generation",
    example: "The younger generation should develop critical thinking skills."
  },

  health: {
    a2: "health",
    b1: "well-being",
    b2: "physical health",
    c1: "overall well-being",
    ielts: "public health",
    example: "Public health should remain a top priority."
  },

  work: {
    a2: "work",
    b1: "job",
    b2: "employment",
    c1: "occupation",
    ielts: "professional career",
    example: "Education improves long-term professional careers."
  },

  money: {
    a2: "money",
    b1: "income",
    b2: "earnings",
    c1: "financial resources",
    ielts: "economic resources",
    example: "Economic resources should be allocated efficiently."
  },

  society: {
    a2: "society",
    b1: "community",
    b2: "modern society",
    c1: "social structure",
    ielts: "contemporary society",
    example: "Contemporary society depends heavily on technology."
  },

  benefit: {
    a2: "benefit",
    b1: "advantage",
    b2: "positive effect",
    c1: "valuable outcome",
    ielts: "long-term benefit",
    example: "Education provides long-term benefits."
  },

  reason: {
    a2: "reason",
    b1: "cause",
    b2: "factor",
    c1: "underlying cause",
    ielts: "primary contributing factor",
    example: "Poverty is a primary contributing factor."
  },

  result: {
    a2: "result",
    b1: "outcome",
    b2: "effect",
    c1: "consequence",
    ielts: "long-term consequence",
    example: "Poor education can have long-term consequences."
  }
};

searchWordBtn.addEventListener("click", () => {
  const word = wordInput.value.trim().toLowerCase();

  if (!word) {
    alert("단어를 입력해 주세요.");
    return;
  }

  const data = vocabularyMap[word];

  if (!data) {
    currentVocabData = null;

    a2Word.textContent = word;
    b1Word.textContent = "준비 중";
    b2Word.textContent = "준비 중";
    c1Word.textContent = "준비 중";
    ieltsWord.textContent = "준비 중";
    exampleSentence.textContent =
      "아직 등록되지 않은 단어입니다. 다음 단계에서 AI 연결 후 자동 확장이 가능해집니다.";
  } else {
    currentVocabData = {
      word,
      a2: data.a2,
      b1: data.b1,
      b2: data.b2,
      c1: data.c1,
      ielts: data.ielts,
      example: data.example
    };

    a2Word.textContent = data.a2;
    b1Word.textContent = data.b1;
    b2Word.textContent = data.b2;
    c1Word.textContent = data.c1;
    ieltsWord.textContent = data.ielts;
    exampleSentence.textContent = data.example;
  }

  increaseCount("bandbridge_vocabulary_count");
  vocabResult.style.display = "block";
});

saveWordBtn.addEventListener("click", () => {
  if (!currentVocabData) {
    alert("먼저 저장할 단어를 검색해 주세요.");
    return;
  }

  const savedWords =
    JSON.parse(localStorage.getItem("bandbridge_saved_words")) || [];

  const alreadySaved = savedWords.some(
    item => item.word === currentVocabData.word
  );

  if (alreadySaved) {
    alert("이미 저장된 단어입니다.");
    return;
  }

  savedWords.push({
    ...currentVocabData,
    date: new Date().toLocaleDateString()
  });

  localStorage.setItem(
    "bandbridge_saved_words",
    JSON.stringify(savedWords)
  );

  alert("단어가 저장되었습니다.");
});

function increaseCount(key) {
  const current = Number(localStorage.getItem(key)) || 0;
  localStorage.setItem(key, current + 1);
}