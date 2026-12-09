export const CONNECTORS = [
  "obwohl",
  "trotzdem",
  "deshalb",
  "deswegen",
  "daher",
  "während",
  "wohingegen",
  "einerseits",
  "andererseits",
  "darüber hinaus",
  "außerdem",
  "dennoch",
  "folglich",
  "sodass",
  "damit",
  "weil",
  "da",
  "zudem",
  "jedoch",
  "zusammenfassend",
  "im gegensatz dazu",
  "aus diesem grund"
];

export const OPINION_PHRASES = [
  "meiner meinung nach",
  "aus meiner sicht",
  "ich bin der ansicht",
  "ich bin der meinung",
  "meines erachtens",
  "ich halte es für",
  "ich finde",
  "ich denke",
  "meiner auffassung nach"
];

export const CONCLUSION_PHRASES = [
  "zusammenfassend",
  "abschließend",
  "zum schluss",
  "alles in allem",
  "daraus ergibt sich",
  "insgesamt lässt sich sagen"
];

export const EXAMPLE_PHRASES = [
  "zum beispiel",
  "beispielsweise",
  "ein beispiel dafür",
  "etwa wenn"
];

export function normalizeText(value = "") {
  return String(value)
    .toLocaleLowerCase("de-DE")
    .replace(/[""„"']/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function countWords(value = "") {
  const normalized = String(value).trim();
  return normalized ? normalized.split(/\s+/).length : 0;
}

export function findPhrases(text, phrases) {
  const normalized = normalizeText(text);
  return phrases.filter((phrase) => normalized.includes(phrase));
}

export function detectConnectors(text) {
  return findPhrases(text, CONNECTORS);
}

export function detectOpinionPhrases(text) {
  return findPhrases(text, OPINION_PHRASES);
}

export function detectConclusion(text) {
  return findPhrases(text, CONCLUSION_PHRASES).length > 0;
}

export function hasExample(text) {
  return findPhrases(text, EXAMPLE_PHRASES).length > 0;
}

export function hasFormalGreeting(text) {
  const normalized = normalizeText(text);
  return [
    "sehr geehrte damen und herren",
    "sehr geehrter herr",
    "sehr geehrte frau"
  ].some((phrase) => normalized.includes(phrase));
}

export function hasFormalClosing(text) {
  const normalized = normalizeText(text);
  return [
    "mit freundlichen grüßen",
    "mit freundlichen grüssen",
    "freundliche grüße",
    "freundliche grüsse"
  ].some((phrase) => normalized.includes(phrase));
}

export function countAddressedPoints(text, requiredPoints = []) {
  const normalized = normalizeText(text);
  return requiredPoints.filter((point) =>
    (Array.isArray(point.keywords) ? point.keywords : []).some((keyword) =>
      normalized.includes(normalizeText(keyword))
    )
  ).length;
}

export function analyseWriting(text, prompt) {
  const wordCount = countWords(text);
  const connectors = detectConnectors(text);
  const opinionPhrases = detectOpinionPhrases(text);
  const requiredPoints = prompt.requiredPoints || [];
  const addressedPoints = countAddressedPoints(text, requiredPoints);

  const checks = [
    {
      id: "word-count",
      label: `Reach at least ${prompt.targetWordCount} words`,
      detail: `${wordCount} words written`,
      passed: wordCount >= prompt.targetWordCount
    },
    {
      id: "connectors",
      label: "Use at least five different connectors",
      detail: connectors.length ? connectors.join(", ") : "None detected",
      passed: connectors.length >= 5
    },
    {
      id: "opinion",
      label: "Use at least three opinion phrases",
      detail: opinionPhrases.length ? opinionPhrases.join(", ") : "None detected",
      passed: opinionPhrases.length >= 3
    },
    {
      id: "points",
      label: "Address every required content point",
      detail: `${addressedPoints}/${requiredPoints.length} detected`,
      passed: requiredPoints.length > 0 && addressedPoints >= requiredPoints.length
    }
  ];

  if (prompt.type === "formal-email") {
    checks.push({
      id: "formal-greeting",
      label: "Include a formal greeting",
      detail: hasFormalGreeting(text) ? "Found" : "Not found",
      passed: hasFormalGreeting(text)
    });
    checks.push({
      id: "formal-closing",
      label: "Include a formal closing",
      detail: hasFormalClosing(text) ? "Found" : "Not found",
      passed: hasFormalClosing(text)
    });
  }

  const passedCount = checks.filter((check) => check.passed).length;

  return {
    wordCount,
    connectors,
    opinionPhrases,
    addressedPoints,
    checks,
    percentage: Math.round((passedCount / checks.length) * 100)
  };
}

export function analyseSpeaking(text) {
  const wordCount = countWords(text);
  const connectors = detectConnectors(text);
  const opinions = detectOpinionPhrases(text);

  const checks = [
    {
      id: "word-count",
      label: "Produce at least 80 words",
      detail: `${wordCount} words written`,
      passed: wordCount >= 80
    },
    {
      id: "opinion",
      label: "State a clear opinion",
      detail: opinions.length ? opinions.join(", ") : "None detected",
      passed: opinions.length >= 1
    },
    {
      id: "connectors",
      label: "Use at least four different connectors",
      detail: connectors.length ? connectors.join(", ") : "None detected",
      passed: connectors.length >= 4
    },
    {
      id: "example",
      label: "Support with an example",
      detail: hasExample(text) ? "Found" : "Not found",
      passed: hasExample(text)
    },
    {
      id: "conclusion",
      label: "Finish with a conclusion",
      detail: detectConclusion(text) ? "Found" : "Not found",
      passed: detectConclusion(text)
    }
  ];

  const passedCount = checks.filter((check) => check.passed).length;

  return {
    wordCount,
    connectors,
    opinions,
    checks,
    percentage: Math.round((passedCount / checks.length) * 100)
  };
}