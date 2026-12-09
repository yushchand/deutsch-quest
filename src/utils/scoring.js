export const XP_BY_DIFFICULTY = { easy: 5, medium: 10, hard: 15 };

export function normalizeAnswer(value = "") {
  return String(value)
    .trim()
    .toLocaleLowerCase("de-DE")
    .replace(/[.,!?;:„""'()[\]{}]/g, "")
    .replace(/\s+/g, " ");
}

export function scoreMultipleChoice(questions, answers) {
  const details = questions.map((question) => {
    const selected = answers[question.id];
    const correct = selected === question.correctAnswer;
    const tags = question.tags || question.mistakeTags || [question.tag].filter(Boolean);

    return {
      questionId: question.id,
      prompt: question.prompt || question.question || "",
      options: question.options || [],
      selected,
      correctAnswer: question.correctAnswer,
      correct,
      explanation: question.explanation,
      tags,
      xp: correct ? question.xp || XP_BY_DIFFICULTY[question.difficulty] || 5 : 0
    };
  });

  const score = details.filter((detail) => detail.correct).length;
  const total = questions.length;
  const percentage = total ? Math.round((score / total) * 100) : 0;
  const xp = details.reduce((sum, detail) => sum + detail.xp, 0);

  return { score, total, percentage, xp, details };
}

export function getWeakTagsFromResults(details, limit = 3) {
  const counts = {};

  details
    .filter((detail) => !detail.correct)
    .forEach((detail) => {
      (detail.tags || []).forEach((tag) => {
        counts[tag] = (counts[tag] || 0) + 1;
      });
    });

  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([tag]) => tag);
}

export function calculatePass(percentage, passMark = 70) {
  return percentage >= passMark;
}

export function calculateBossScore({
  objectiveCorrect,
  objectiveTotal,
  writingPercentage = 0,
  speakingPercentage = 0
}) {
  const objective = objectiveTotal > 0 ? (objectiveCorrect / objectiveTotal) * 100 : 0;
  const production = (Number(writingPercentage || 0) + Number(speakingPercentage || 0)) / 2;
  return Math.round(objective * 0.75 + production * 0.25);
}