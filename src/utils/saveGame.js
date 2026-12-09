import { getRankFromXP, updateTagRecord } from "./progress";

export const SAVE_KEY = "deutschQuestSaveV1";

export const DEFAULT_SAVE = {
  playerName: "Learner",
  xp: 0,
  germanLevel: "A1",
  rank: "Beginner",
  completedQuests: [],
  passedTests: [],
  masteredWords: [],
  mistakeTags: {},
  unlockedSkills: ["a1-basics", "b2-reading-demo", "b2-connectors-demo"],
  writingAttempts: [],
  speakingAttempts: [],
  listeningAttempts: [],
  grammarMastery: {},
  badges: [],
  recentActivity: [],
  settings: { darkMode: true, audioSpeed: 1 }
};

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function createDefaultSave() {
  return JSON.parse(JSON.stringify(DEFAULT_SAVE));
}

export function mergeWithDefaults(candidate = {}) {
  const defaults = createDefaultSave();
  if (!isObject(candidate)) return defaults;

  const merged = {
    ...defaults,
    ...candidate,
    settings: {
      ...defaults.settings,
      ...(isObject(candidate.settings) ? candidate.settings : {})
    }
  };

  [
    "completedQuests",
    "passedTests",
    "masteredWords",
    "unlockedSkills",
    "writingAttempts",
    "speakingAttempts",
    "listeningAttempts",
    "badges",
    "recentActivity"
  ].forEach((field) => {
    if (!Array.isArray(merged[field])) merged[field] = defaults[field];
  });

  if (!isObject(merged.mistakeTags)) merged.mistakeTags = {};
  if (!isObject(merged.grammarMastery)) merged.grammarMastery = {};

  merged.xp = Math.max(0, Number(merged.xp || 0));
  merged.rank = getRankFromXP(merged.xp);

  return merged;
}

export function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);

    if (!raw) {
      const initial = createDefaultSave();
      localStorage.setItem(SAVE_KEY, JSON.stringify(initial));
      return initial;
    }

    return mergeWithDefaults(JSON.parse(raw));
  } catch {
    return createDefaultSave();
  }
}

export function writeSave(save) {
  const normalized = mergeWithDefaults(save);

  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(normalized));
  } catch {
    // Ignore storage errors (for example private mode).
  }

  return normalized;
}

export function clearSave() {
  const fresh = createDefaultSave();
  writeSave(fresh);
  return fresh;
}

export function addUnique(list = [], value) {
  return list.includes(value) ? list : [...list, value];
}

export function createActivity(text, type = "quest") {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    text,
    type,
    timestamp: new Date().toISOString()
  };
}

export function addActivity(save, text, type = "quest") {
  return {
    ...save,
    recentActivity: [createActivity(text, type), ...(save.recentActivity || [])].slice(0, 12)
  };
}

export function applyXP(save, amount) {
  const xp = Math.max(0, Number(save.xp || 0) + Number(amount || 0));
  return { ...save, xp, rank: getRankFromXP(xp) };
}

export function completeQuest(save, questId, xp = 0, title = questId) {
  let next = { ...save, completedQuests: addUnique(save.completedQuests, questId) };
  next = applyXP(next, xp);
  next = addActivity(next, `Completed ${title} and earned ${xp} XP.`, "quest");
  return next;
}

export function passTest(save, testId, xp = 0, badge = null, title = testId) {
  let next = {
    ...save,
    passedTests: addUnique(save.passedTests, testId),
    badges: badge ? addUnique(save.badges, badge) : save.badges
  };
  next = applyXP(next, xp);
  next = addActivity(next, `Passed ${title} and earned ${xp} XP.`, "test");
  return next;
}

export function toggleMasteredWord(save, wordId) {
  const isMastered = save.masteredWords.includes(wordId);
  const masteredWords = isMastered
    ? save.masteredWords.filter((id) => id !== wordId)
    : [...save.masteredWords, wordId];

  let next = { ...save, masteredWords };

  if (!isMastered && masteredWords.length % 10 === 0) {
    next = applyXP(next, 30);
    next = addActivity(next, "Mastered 10 vocabulary words and earned 30 XP.", "vocabulary");
  }

  return next;
}

export function recordTaggedAnswer(save, tags, wasCorrect) {
  const tagList = Array.isArray(tags) ? tags : [tags];
  const mistakeTags = { ...save.mistakeTags };

  tagList.filter(Boolean).forEach((tag) => {
    mistakeTags[tag] = updateTagRecord(mistakeTags[tag], wasCorrect);
  });

  return { ...save, mistakeTags };
}

export function recordManyTaggedAnswers(save, details = []) {
  let next = save;

  details.forEach((detail) => {
    const tags = detail.tags || [];
    next = recordTaggedAnswer(next, tags, detail.correct);
  });

  return next;
}

export function recordAttempt(save, field, attempt) {
  const existing = Array.isArray(save[field]) ? save[field] : [];
  return {
    ...save,
    [field]: [{ ...attempt, createdAt: new Date().toISOString() }, ...existing].slice(0, 30)
  };
}

export function exportSaveFile(save) {
  const blob = new Blob([JSON.stringify(mergeWithDefaults(save), null, 2)], {
    type: "application/json"
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `deutsch-quest-save-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function validateImportedSave(value) {
  if (!isObject(value)) throw new Error("This file is not a valid save.");
  if (value.xp !== undefined && (!Number.isFinite(Number(value.xp)) || Number(value.xp) < 0)) {
    throw new Error("The save file has an invalid XP value.");
  }
  return mergeWithDefaults(value);
}