const sentenceInput = document.getElementById("sentenceInput");
const targetLevel = document.getElementById("targetLevel");
const upgradeBtn = document.getElementById("upgradeBtn");
const saveBtn = document.getElementById("saveBtn");

const resultSection = document.getElementById("resultSection");
const basicSentence = document.getElementById("basicSentence");
const naturalSentence = document.getElementById("naturalSentence");
const explanation = document.getElementById("explanation");
const savedList = document.getElementById("savedList");

let currentResult = null;

upgradeBtn.addEventListener("click", () => {
  const input = sentenceInput.value.trim();
  const level = targetLevel.value;

  if (!input) {
    alert("문장을 입력해 주세요.");
    return;
  }

  const result = upgradeSentence(input, level);

  basicSentence.textContent = result.basic;
  naturalSentence.textContent = result.upgraded;
  explanation.textContent = result.explanation;

  currentResult = result;
  resultSection.style.display = "block";
});

saveBtn.addEventListener("click", () => {
  if (!currentResult) {
    alert("저장할 문장이 없습니다.");
    return;
  }

  const saved = JSON.parse(localStorage.getItem("bandbridge_sentences")) || [];

  saved.push({
    original: sentenceInput.value.trim(),
    level: targetLevel.value,
    result: currentResult,
    date: new Date().toLocaleString()
  });

  localStorage.setItem("bandbridge_sentences", JSON.stringify(saved));
  increaseCount("bandbridge_sentence_count");
  showSaved();

  alert("저장되었습니다.");
});

function upgradeSentence(input, level) {
  const text = input.trim();
  const lower = text.toLowerCase();

  if (lower === "i can do it" || lower === "i can do it.") {
    return makeResult(text, level, {
      A2: "I am able to do it.",
      B1: "I believe I can complete it successfully.",
      B2: "I am confident that I can complete this task effectively.",
      C1: "I am fully capable of completing this task with confidence and accuracy.",
      IELTS7: "It can be argued that I am fully capable of completing this task effectively, provided that I remain focused and well prepared."
    }, "can do는 able to, capable of, complete this task 같은 표현으로 단계별 확장이 가능해요.");
  }

  if (lower.startsWith("i think")) return upgradeIThink(text, level);
  if (lower.includes("important")) return upgradeImportant(text, level);
  if (lower.includes("people should")) return upgradePeopleShould(text, level);
  if (lower.includes("technology") && lower.includes("good")) return upgradeTechnologyGood(text, level);
  if (lower.includes("technology") && lower.includes("bad")) return upgradeTechnologyBad(text, level);
  if (lower.includes("environment")) return upgradeEnvironment(text, level);
  if (lower.includes("education")) return upgradeEducation(text, level);

  return upgradeGeneral(text, level);
}

function makeResult(original, level, versions, tip) {
  return {
    basic: original,
    upgraded: versions[level] || versions.B1,
    explanation: `${level} 단계에 맞춰 문장의 어휘, 길이, 논리성을 조절했어요. ${tip}`
  };
}

function upgradeIThink(input, level) {
  const idea = cleanStart(input, "i think");

  return makeResult(input, level, {
    A2: `I think ${idea}`,
    B1: `I believe ${idea}`,
    B2: `I strongly believe that ${idea}`,
    C1: `I would argue that ${idea}`,
    IELTS7: `It can be argued that ${idea}, especially when considering its wider impact on society.`
  }, "'I think'는 IELTS Writing에서 너무 단순하게 보일 수 있어서 I believe, I would argue that, It can be argued that 같은 표현으로 바꾸면 좋아요.");
}

function upgradeImportant(input, level) {
  return makeResult(input, level, {
    A2: input,
    B1: input.replace(/important/gi, "significant"),
    B2: input.replace(/important/gi, "essential"),
    C1: input.replace(/important/gi, "of considerable importance"),
    IELTS7: "It can be argued that this issue is of considerable importance, particularly in relation to education, society, and long-term development."
  }, "important는 significant, essential, crucial, of considerable importance처럼 단계별로 확장할 수 있어요.");
}

function upgradePeopleShould(input, level) {
  const idea = input.replace(/people should/gi, "").trim();

  return makeResult(input, level, {
    A2: `People should ${idea}`,
    B1: `People should try to ${idea}`,
    B2: `Individuals should make an effort to ${idea}`,
    C1: `Individuals should take greater responsibility for ${makeGerundPhrase(idea)}`,
    IELTS7: `It can be argued that individuals in contemporary society should take greater responsibility for ${makeGerundPhrase(idea)}, as this can lead to more sustainable long-term outcomes.`
  }, "people은 individuals, members of society, the general public처럼 바꾸면 더 아카데믹하게 보여요.");
}

function upgradeTechnologyGood(input, level) {
  return makeResult(input, level, {
    A2: "Technology is useful.",
    B1: "Technology is useful because it helps people in daily life.",
    B2: "Technology is highly beneficial because it improves communication and access to information.",
    C1: "Technological development is highly beneficial as it enhances communication, productivity, and access to information.",
    IELTS7: "It can be argued that technological development is highly beneficial, as it enhances communication, improves productivity, and provides wider access to education and information."
  }, "good는 useful, beneficial, advantageous 같은 단어로 바꾸는 것이 좋아요.");
}

function upgradeTechnologyBad(input, level) {
  return makeResult(input, level, {
    A2: "Technology can be harmful.",
    B1: "Technology can be harmful when people use it too much.",
    B2: "Excessive use of technology can be harmful because it may reduce face-to-face communication.",
    C1: "Excessive reliance on technology can have a detrimental effect on face-to-face communication and mental well-being.",
    IELTS7: "It can be argued that excessive reliance on technology can have a detrimental effect on face-to-face communication, mental well-being, and social interaction."
  }, "bad는 harmful, damaging, detrimental 같은 표현으로 바꾸면 IELTS Writing에 더 적합해요.");
}

function upgradeEnvironment(input, level) {
  return makeResult(input, level, {
    A2: "The environment is important.",
    B1: "Environmental problems are important because they affect our daily lives.",
    B2: "Environmental issues are significant because they affect public health and future generations.",
    C1: "Environmental issues are of considerable importance because they affect public health, economic stability, and future generations.",
    IELTS7: "It can be argued that environmental issues are of considerable importance, as they affect public health, economic stability, and the well-being of future generations."
  }, "environment는 environmental issues, public health, future generations 같은 표현과 연결하면 더 아카데믹해져요.");
}

function upgradeEducation(input, level) {
  return makeResult(input, level, {
    A2: "Education is important.",
    B1: "Education is important because it helps people get better jobs.",
    B2: "Education plays an essential role in helping individuals gain knowledge and improve their career opportunities.",
    C1: "Education plays a crucial role in enabling individuals to acquire knowledge, develop critical thinking skills, and improve their long-term prospects.",
    IELTS7: "It can be argued that education plays a crucial role in enabling individuals to acquire knowledge, develop critical thinking skills, and improve their long-term social and economic prospects."
  }, "education은 acquire knowledge, critical thinking, long-term prospects 같은 표현과 잘 어울려요.");
}

function upgradeGeneral(input, level) {
  return makeResult(input, level, {
    A2: input,
    B1: `I believe that ${lowerFirst(input)}`,
    B2: `This idea can be expressed more clearly: ${input}`,
    C1: `This idea can be expressed in a more precise and sophisticated way: ${input}`,
    IELTS7: `It can be argued that this idea should be developed with clearer reasoning, more specific examples, and more academic vocabulary: ${input}`
  }, "아직 등록되지 않은 문장 패턴입니다. 그래도 목표 레벨에 맞춰 더 긴 문장 구조로 확장했어요.");
}

function cleanStart(text, phrase) {
  let cleaned = text.replace(new RegExp(`^${phrase}`, "i"), "").trim();

  if (cleaned.startsWith("that ")) {
    cleaned = cleaned.slice(5);
  }

  return cleaned || "this issue is important.";
}

function lowerFirst(text) {
  if (!text) return text;
  return text.charAt(0).toLowerCase() + text.slice(1);
}

function makeGerundPhrase(text) {
  if (!text) return "making better decisions";

  const cleaned = text.replace(/\.$/, "").trim();

  if (cleaned.startsWith("protect ")) return cleaned.replace("protect ", "protecting ");
  if (cleaned.startsWith("use ")) return cleaned.replace("use ", "using ");
  if (cleaned.startsWith("study ")) return cleaned.replace("study ", "studying ");
  if (cleaned.startsWith("learn ")) return cleaned.replace("learn ", "learning ");

  return cleaned;
}

function showSaved() {
  const saved = JSON.parse(localStorage.getItem("bandbridge_sentences")) || [];

  savedList.innerHTML = "";

  saved.forEach((item) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <strong>원문:</strong> ${item.original}<br>
      <strong>레벨:</strong> ${item.level}<br>
      <strong>업그레이드:</strong> ${item.result.upgraded}<br>
      <small>${item.date}</small>
    `;

    savedList.appendChild(li);
  });
}

function increaseCount(key) {
  const current = Number(localStorage.getItem(key)) || 0;
  localStorage.setItem(key, current + 1);
}

showSaved();