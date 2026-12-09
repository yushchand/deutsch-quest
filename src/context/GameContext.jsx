import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

const STORAGE_KEY = "deutsch-quest-save";

export const defaultSave = {
  playerName: "Learner",
  xp: 0,
  germanLevel: "A1",
  rank: "Beginner",
  completedQuests: [],
  passedTests: [],
  masteredWords: [],
  mistakeTags: {},
  unlockedSkills: [
    "a1-basics",
    "b2-reading-demo",
    "b2-connectors-demo"
  ],
  writingAttempts: [],
  speakingAttempts: [],
  listeningAttempts: [],
  grammarMastery: {},
  badges: [],
  bossAttempts: [],
  recentActivity: [],
  settings: {
    darkMode: true,
    audioSpeed: 1
  }
};

function mergeSave(candidate) {
  if (!candidate || typeof candidate !== "object") {
    return { ...defaultSave };
  }

  return {
    ...defaultSave,
    ...candidate,
    completedQuests: Array.isArray(candidate.completedQuests)
      ? candidate.completedQuests
      : [],
    passedTests: Array.isArray(candidate.passedTests)
      ? candidate.passedTests
      : [],
    masteredWords: Array.isArray(candidate.masteredWords)
      ? candidate.masteredWords
      : [],
    mistakeTags:
      candidate.mistakeTags &&
      typeof candidate.mistakeTags === "object"
        ? candidate.mistakeTags
        : {},
    unlockedSkills: Array.isArray(candidate.unlockedSkills)
      ? candidate.unlockedSkills
      : [...defaultSave.unlockedSkills],
    writingAttempts: Array.isArray(candidate.writingAttempts)
      ? candidate.writingAttempts
      : [],
    speakingAttempts: Array.isArray(candidate.speakingAttempts)
      ? candidate.speakingAttempts
      : [],
    listeningAttempts: Array.isArray(candidate.listeningAttempts)
      ? candidate.listeningAttempts
      : [],
    grammarMastery:
      candidate.grammarMastery &&
      typeof candidate.grammarMastery === "object"
        ? candidate.grammarMastery
        : {},
    badges: Array.isArray(candidate.badges)
      ? candidate.badges
      : [],
    bossAttempts: Array.isArray(candidate.bossAttempts)
      ? candidate.bossAttempts
      : [],
    recentActivity: Array.isArray(candidate.recentActivity)
      ? candidate.recentActivity
      : [],
    settings: {
      ...defaultSave.settings,
      ...(candidate.settings || {})
    }
  };
}

function loadSave() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return { ...defaultSave };
    }

    return mergeSave(JSON.parse(stored));
  } catch {
    return { ...defaultSave };
  }
}

function calculateGermanLevel(xp) {
  const playerLevel = Math.max(
    1,
    Math.floor((Number(xp) || 0) / 120) + 1
  );

  if (playerLevel >= 71) return "B2 Exam Mode";
  if (playerLevel >= 46) return "B2";
  if (playerLevel >= 26) return "B1";
  if (playerLevel >= 11) return "A2";
  return "A1";
}

function calculateRank(xp) {
  const totalXp = Number(xp) || 0;

  if (totalXp >= 8000) return "Exam Tower Hero";
  if (totalXp >= 5000) return "B2 Strategist";
  if (totalXp >= 3000) return "Grammar Knight";
  if (totalXp >= 1500) return "Quest Adept";
  if (totalXp >= 600) return "Active Learner";
  if (totalXp >= 150) return "Apprentice";

  return "Beginner";
}

export const GameContext = createContext({
  save: defaultSave,
  setSave: () => {},
  replaceSave: () => {},
  updateSave: () => {},
  saveProgress: () => {},
  resetProgress: () => {},
  resetSave: () => {},
  addXp: () => {},
  completeQuest: () => {},
  passTest: () => {},
  masterWord: () => {}
});

export function GameProvider({ children }) {
  const [save, setSaveState] = useState(loadSave);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch {
      // The game can continue if browser storage is unavailable.
    }
  }, [save]);

  function replaceSave(nextSaveOrUpdater) {
    setSaveState((currentSave) => {
      const candidate =
        typeof nextSaveOrUpdater === "function"
          ? nextSaveOrUpdater(currentSave)
          : nextSaveOrUpdater;

      return mergeSave(candidate);
    });
  }

  function updateSave(changesOrUpdater) {
    setSaveState((currentSave) => {
      const changes =
        typeof changesOrUpdater === "function"
          ? changesOrUpdater(currentSave)
          : changesOrUpdater;

      const nextSave = {
        ...currentSave,
        ...(changes || {})
      };

      const nextXp = Number(nextSave.xp) || 0;

      return mergeSave({
        ...nextSave,
        germanLevel: calculateGermanLevel(nextXp),
        rank: calculateRank(nextXp)
      });
    });
  }

  function addXp(amount) {
    updateSave((currentSave) => {
      const nextXp =
        (Number(currentSave.xp) || 0) +
        Math.max(0, Number(amount) || 0);

      return {
        xp: nextXp,
        germanLevel: calculateGermanLevel(nextXp),
        rank: calculateRank(nextXp)
      };
    });
  }

  function completeQuest(questId, xpReward = 0) {
    if (!questId) return;

    updateSave((currentSave) => {
      const completedQuests =
        currentSave.completedQuests || [];

      if (completedQuests.includes(questId)) {
        return currentSave;
      }

      const nextXp =
        (Number(currentSave.xp) || 0) +
        Math.max(0, Number(xpReward) || 0);

      return {
        ...currentSave,
        xp: nextXp,
        germanLevel: calculateGermanLevel(nextXp),
        rank: calculateRank(nextXp),
        completedQuests: [
          ...completedQuests,
          questId
        ]
      };
    });
  }

  function passTest(testId, xpReward = 0) {
    if (!testId) return;

    updateSave((currentSave) => {
      const passedTests = currentSave.passedTests || [];

      if (passedTests.includes(testId)) {
        return currentSave;
      }

      const nextXp =
        (Number(currentSave.xp) || 0) +
        Math.max(0, Number(xpReward) || 0);

      return {
        ...currentSave,
        xp: nextXp,
        germanLevel: calculateGermanLevel(nextXp),
        rank: calculateRank(nextXp),
        passedTests: [...passedTests, testId]
      };
    });
  }

  function masterWord(wordId) {
    if (!wordId) return;

    updateSave((currentSave) => {
      const masteredWords = currentSave.masteredWords || [];

      if (masteredWords.includes(wordId)) {
        return currentSave;
      }

      const nextWords = [...masteredWords, wordId];
      const previousGroups = Math.floor(masteredWords.length / 10);
      const nextGroups = Math.floor(nextWords.length / 10);
      const bonusXp =
        nextGroups > previousGroups ? 30 : 0;
      const nextXp =
        (Number(currentSave.xp) || 0) + bonusXp;

      return {
        ...currentSave,
        xp: nextXp,
        germanLevel: calculateGermanLevel(nextXp),
        rank: calculateRank(nextXp),
        masteredWords: nextWords
      };
    });
  }

  function resetProgress() {
    setSaveState({ ...defaultSave });

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(defaultSave)
      );
    } catch {
      // Ignore browser storage errors.
    }
  }

  const value = useMemo(
    () => ({
      save,
      setSave: replaceSave,
      replaceSave,
      updateSave,
      saveProgress: replaceSave,
      resetProgress,
      resetSave: resetProgress,
      addXp,
      completeQuest,
      passTest,
      masterWord
    }),
    [save]
  );

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  return useContext(GameContext);
}

export default GameProvider;