export const XP_LEVEL_STEP = 250;

export const LEVEL_BANDS = [
  { cefr: "A1", minLevel: 1, maxLevel: 10, rank: "Beginner", area: "A1 Village" },
  { cefr: "A2", minLevel: 11, maxLevel: 25, rank: "Explorer", area: "A2 Town" },
  { cefr: "B1", minLevel: 26, maxLevel: 45, rank: "Adventurer", area: "B1 City" },
  { cefr: "B2", minLevel: 46, maxLevel: 70, rank: "German Knight", area: "B2 Capital" },
  { cefr: "B2 Exam", minLevel: 71, maxLevel: Infinity, rank: "Exam Challenger", area: "Goethe Exam Tower" }
];

export function getGameLevel(xp = 0) {
  return Math.max(1, Math.floor(Number(xp || 0) / XP_LEVEL_STEP) + 1);
}

export function getBandFromLevel(level) {
  return (
    LEVEL_BANDS.find((band) => level >= band.minLevel && level <= band.maxLevel) ||
    LEVEL_BANDS[0]
  );
}

export function getRankFromXP(xp = 0) {
  return getBandFromLevel(getGameLevel(xp)).rank;
}

export function getEarnedCefrFromXP(xp = 0) {
  return getBandFromLevel(getGameLevel(xp)).cefr;
}

export function getLevelProgress(xp = 0) {
  const safe = Math.max(0, Number(xp || 0));
  const current = safe % XP_LEVEL_STEP;

  return {
    current,
    required: XP_LEVEL_STEP,
    percentage: Math.round((current / XP_LEVEL_STEP) * 100)
  };
}

export function normalizeTagRecord(record = {}) {
  return {
    attempts: Number(record.attempts || 0),
    correct: Number(record.correct || 0),
    incorrect: Number(record.incorrect || 0),
    recentAccuracy: Number(record.recentAccuracy || 0),
    lastPractised: record.lastPractised || null,
    currentStreak: Number(record.currentStreak || 0),
    masteryState: record.masteryState || "introduced"
  };
}

export function calculateMasteryState(record = {}) {
  const { attempts, recentAccuracy } = normalizeTagRecord(record);

  if (attempts >= 40 && recentAccuracy >= 85) return "mastered";
  if (attempts >= 20 && recentAccuracy >= 75) return "competent";
  if (attempts >= 5) return "practising";
  return "introduced";
}

export function updateTagRecord(record = {}, wasCorrect) {
  const previous = normalizeTagRecord(record);
  const attempts = previous.attempts + 1;
  const correct = previous.correct + (wasCorrect ? 1 : 0);
  const incorrect = previous.incorrect + (wasCorrect ? 0 : 1);
  const recentAccuracy = Math.round((correct / attempts) * 100);

  const updated = {
    attempts,
    correct,
    incorrect,
    recentAccuracy,
    lastPractised: new Date().toISOString(),
    currentStreak: wasCorrect ? previous.currentStreak + 1 : 0,
    masteryState: previous.masteryState
  };

  updated.masteryState = calculateMasteryState(updated);
  return updated;
}

export function getWeakestTags(mistakeTags = {}, limit = 3) {
  return Object.entries(mistakeTags)
    .map(([tag, value]) => ({ tag, ...normalizeTagRecord(value) }))
    .filter((item) => item.attempts > 0)
    .sort((a, b) => a.recentAccuracy - b.recentAccuracy || b.attempts - a.attempts)
    .slice(0, limit);
}

export function getStrongestTag(mistakeTags = {}) {
  const sorted = Object.entries(mistakeTags)
    .map(([tag, value]) => ({ tag, ...normalizeTagRecord(value) }))
    .filter((item) => item.attempts >= 2)
    .sort((a, b) => b.recentAccuracy - a.recentAccuracy || b.attempts - a.attempts);

  return sorted[0] || null;
}

export function formatTag(tag = "") {
  return tag
    .replaceAll("_", " ")
    .replaceAll("-", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function recommendNextQuest(save) {
  const weak = getWeakestTags(save.mistakeTags, 1)[0];

  if (weak) {
    const readingTags = [
      "reading_main_idea",
      "reading_detail",
      "author_opinion",
      "vocab_context",
      "inference"
    ];

    if (readingTags.includes(weak.tag)) {
      return {
        title: "Return to Reading Arena",
        description: `Train ${formatTag(weak.tag)} with another B2 text.`,
        path: "/reading",
        type: "Reading"
      };
    }

    return {
      title: "Focused Grammar Practice",
      description: `Your current weak area is ${formatTag(weak.tag)}.`,
      path: "/grammar",
      type: "Grammar"
    };
  }

  if (!save.completedQuests.includes("reading-homeoffice")) {
    return {
      title: "Homeoffice und Arbeitswelt",
      description: "Start your first B2 reading quest.",
      path: "/reading",
      type: "Reading"
    };
  }

  if (!save.completedQuests.includes("grammar-connectors")) {
    return {
      title: "Connector Chamber",
      description: "Practise B2 connectors in the Grammar Dungeon.",
      path: "/grammar",
      type: "Grammar"
    };
  }

  return {
    title: "B2 Mini Boss Test",
    description: "Combine reading, grammar and production to prove your level.",
    path: "/boss-test",
    type: "Boss"
  };
}