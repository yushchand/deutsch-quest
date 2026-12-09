import { useContext, useMemo, useState } from "react";
import {
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Download,
  Edit3,
  Flame,
  Medal,
  Save,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Trophy,
  User,
  X
} from "lucide-react";
import { GameContext } from "../context/GameContext";

const DEFAULT_BADGES = [
  {
    id: "first-steps",
    name: "First Steps",
    description: "Start your German quest.",
    condition: (save) => (save.xp || 0) > 0
  },
  {
    id: "reader",
    name: "Reading Adventurer",
    description: "Complete at least one reading quest.",
    condition: (save) =>
      (save.completedQuests || []).some((quest) =>
        String(quest).includes("reading")
      )
  },
  {
    id: "grammar",
    name: "Grammar Fighter",
    description: "Complete a grammar room or checkpoint.",
    condition: (save) =>
      (save.completedQuests || []).some(
        (quest) =>
          String(quest).includes("grammar") ||
          String(quest).includes("checkpoint")
      )
  },
  {
    id: "vocabulary",
    name: "Word Collector",
    description: "Master 10 vocabulary words.",
    condition: (save) => (save.masteredWords || []).length >= 10
  },
  {
    id: "writer",
    name: "B2 Writer",
    description: "Complete a writing challenge.",
    condition: (save) =>
      (save.writingAttempts || []).some((attempt) => attempt.passed)
  },
  {
    id: "speaker",
    name: "B2 Speaker",
    description: "Complete a speaking challenge.",
    condition: (save) =>
      (save.speakingAttempts || []).some((attempt) => attempt.passed)
  },
  {
    id: "listener",
    name: "Listening Scout",
    description: "Complete a listening mission.",
    condition: (save) =>
      (save.listeningAttempts || []).some((attempt) => attempt.passed)
  },
  {
    id: "boss",
    name: "B2 Demo Challenger",
    description: "Pass the B2 Mini Boss Test.",
    condition: (save) =>
      (save.badges || []).includes("B2 Demo Challenger") ||
      (save.passedTests || []).length > 0
  }
];

function calculateLevelFromXp(xp = 0) {
  const numericXp = Number(xp) || 0;
  return Math.max(1, Math.floor(numericXp / 120) + 1);
}

function calculateGermanLevel(levelNumber) {
  if (levelNumber >= 71) return "B2 Exam Mode";
  if (levelNumber >= 46) return "B2";
  if (levelNumber >= 26) return "B1";
  if (levelNumber >= 11) return "A2";
  return "A1";
}

function calculateRank(xp = 0) {
  if (xp >= 8000) return "Exam Tower Hero";
  if (xp >= 5000) return "B2 Strategist";
  if (xp >= 3000) return "Grammar Knight";
  if (xp >= 1500) return "Quest Adept";
  if (xp >= 600) return "Active Learner";
  if (xp >= 150) return "Apprentice";
  return "Beginner";
}

function getNextLevelProgress(xp = 0) {
  const currentLevelBase = Math.floor((Number(xp) || 0) / 120) * 120;
  const nextLevelBase = currentLevelBase + 120;
  const progressXp = (Number(xp) || 0) - currentLevelBase;
  const percentage = Math.round((progressXp / 120) * 100);

  return {
    progressXp,
    neededXp: nextLevelBase - (Number(xp) || 0),
    percentage
  };
}

function formatDate(value) {
  if (!value) return "Unknown date";

  try {
    return new Intl.DateTimeFormat("en", {
      month: "short",
      day: "numeric",
      year: "numeric"
    }).format(new Date(value));
  } catch {
    return "Unknown date";
  }
}

function formatTag(tag = "") {
  return String(tag)
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function findStorageKey(save) {
  try {
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);
      if (!key) continue;

      const value = localStorage.getItem(key);
      if (!value) continue;

      try {
        const parsed = JSON.parse(value);

        if (
          parsed &&
          typeof parsed === "object" &&
          "playerName" in parsed &&
          "completedQuests" in parsed &&
          parsed.playerName === save.playerName
        ) {
          return key;
        }
      } catch {
        // Ignore non-save entries.
      }
    }
  } catch {
    return null;
  }

  return null;
}

function saveFallback(nextSave, currentSave) {
  try {
    const key = findStorageKey(currentSave) || "deutsch-quest-save";
    localStorage.setItem(key, JSON.stringify(nextSave));
  } catch {
    // localStorage may be blocked.
  }
}

function collectRecentActivity(save) {
  const activities = [];

  (save.writingAttempts || []).forEach((attempt) => {
    activities.push({
      id: attempt.id,
      type: "Writing",
      title: attempt.promptTitle || "Writing Challenge",
      score: attempt.score,
      passed: attempt.passed,
      date: attempt.date
    });
  });

  (save.speakingAttempts || []).forEach((attempt) => {
    activities.push({
      id: attempt.id,
      type: "Speaking",
      title: attempt.promptTitle || "Speaking Challenge",
      score: attempt.score,
      passed: attempt.passed,
      date: attempt.date
    });
  });

  (save.listeningAttempts || []).forEach((attempt) => {
    activities.push({
      id: attempt.id,
      type: "Listening",
      title: attempt.title || "Listening Mission",
      score: attempt.score,
      passed: attempt.passed,
      date: attempt.date
    });
  });

  (save.bossAttempts || []).forEach((attempt) => {
    activities.push({
      id: attempt.id,
      type: "Boss Test",
      title: "B2 Mini Boss Test",
      score: attempt.score,
      passed: attempt.passed,
      date: attempt.date
    });
  });

  return activities
    .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))
    .slice(0, 8);
}

function getWeakestTags(mistakeTags = {}) {
  return Object.entries(mistakeTags)
    .map(([tag, data]) => ({
      tag,
      attempts: data.attempts || 0,
      correct: data.correct || 0,
      incorrect: data.incorrect || 0,
      recentAccuracy:
        typeof data.recentAccuracy === "number"
          ? data.recentAccuracy
          : data.attempts
            ? Math.round(((data.correct || 0) / data.attempts) * 100)
            : 0,
      masteryState: data.masteryState || "introduced",
      lastPractised: data.lastPractised
    }))
    .filter((item) => item.attempts > 0)
    .sort((a, b) => {
      if (a.recentAccuracy !== b.recentAccuracy) {
        return a.recentAccuracy - b.recentAccuracy;
      }
      return b.incorrect - a.incorrect;
    });
}

function getStrongestTags(mistakeTags = {}) {
  return Object.entries(mistakeTags)
    .map(([tag, data]) => ({
      tag,
      attempts: data.attempts || 0,
      correct: data.correct || 0,
      recentAccuracy:
        typeof data.recentAccuracy === "number"
          ? data.recentAccuracy
          : data.attempts
            ? Math.round(((data.correct || 0) / data.attempts) * 100)
            : 0,
      masteryState: data.masteryState || "introduced"
    }))
    .filter((item) => item.attempts >= 2)
    .sort((a, b) => b.recentAccuracy - a.recentAccuracy)
    .slice(0, 5);
}

export default function Profile() {
  const game = useContext(GameContext);
  const { save } = game;

  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(save.playerName || "Learner");

  const xp = save.xp || 0;
  const levelNumber = calculateLevelFromXp(xp);
  const germanLevel = save.germanLevel || calculateGermanLevel(levelNumber);
  const rank = save.rank || calculateRank(xp);
  const levelProgress = getNextLevelProgress(xp);

  const completedQuests = save.completedQuests || [];
  const passedTests = save.passedTests || [];
  const masteredWords = save.masteredWords || [];
  const unlockedSkills = save.unlockedSkills || [];

  const earnedBadges = useMemo(() => {
    const systemBadges = DEFAULT_BADGES.filter((badge) =>
      badge.condition(save)
    );

    const manualBadges = (save.badges || [])
      .filter(
        (badgeName) =>
          !systemBadges.some((badge) => badge.name === badgeName)
      )
      .map((badgeName) => ({
        id: badgeName,
        name: badgeName,
        description: "Earned through a special challenge.",
        condition: () => true
      }));

    return [...systemBadges, ...manualBadges];
  }, [save]);

  const recentActivity = useMemo(() => collectRecentActivity(save), [save]);
  const weakestTags = useMemo(
    () => getWeakestTags(save.mistakeTags || {}).slice(0, 6),
    [save.mistakeTags]
  );
  const strongestTags = useMemo(
    () => getStrongestTags(save.mistakeTags || {}),
    [save.mistakeTags]
  );

  const totalAttempts =
    (save.writingAttempts || []).length +
    (save.speakingAttempts || []).length +
    (save.listeningAttempts || []).length +
    (save.bossAttempts || []).length;

  const passedProductiveAttempts = [
    ...(save.writingAttempts || []),
    ...(save.speakingAttempts || []),
    ...(save.listeningAttempts || []),
    ...(save.bossAttempts || [])
  ].filter((attempt) => attempt.passed).length;

  const attemptPassRate = totalAttempts
    ? Math.round((passedProductiveAttempts / totalAttempts) * 100)
    : 0;

  function commitSave(nextSave) {
    if (typeof game.setSave === "function") {
      game.setSave(nextSave);
    } else if (typeof game.replaceSave === "function") {
      game.replaceSave(nextSave);
    } else if (typeof game.saveProgress === "function") {
      game.saveProgress(nextSave);
    } else if (typeof game.updateSave === "function") {
      game.updateSave(nextSave);
    }

    saveFallback(nextSave, save);
  }

  function saveName() {
    const cleanName = draftName.trim() || "Learner";

    const nextSave = {
      ...save,
      playerName: cleanName
    };

    commitSave(nextSave);
    setDraftName(cleanName);
    setEditingName(false);
  }

  function exportSave() {
    const payload = JSON.stringify(save, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const fileName = `deutsch-quest-save-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;

    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="page-container">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-8">
        <div>
          <div className="flex items-center gap-2">
            <User size={20} className="text-questBlue" />
            <p className="eyebrow text-questBlue">Player Profile</p>
          </div>

          <h1 className="page-title mt-2">Profile</h1>

          <p className="page-description max-w-3xl">
            View your Deutsch Quest progress, badges, strengths, weaknesses and
            recent practice history.
          </p>
        </div>

        <button
          type="button"
          onClick={exportSave}
          className="button-secondary inline-flex items-center justify-center gap-2"
        >
          <Download size={17} />
          Export Save
        </button>
      </div>

      {/* Hero profile card */}
      <section className="panel border border-questBlue/20 mb-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
          <div className="rounded-3xl bg-gradient-to-br from-questBlue/25 to-questPurple/25 border border-white/10 w-24 h-24 flex items-center justify-center shrink-0">
            <User size={44} className="text-white" />
          </div>

          <div className="flex-1">
            {!editingName ? (
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-3xl font-bold text-white">
                  {save.playerName || "Learner"}
                </h2>

                <button
                  type="button"
                  onClick={() => setEditingName(true)}
                  className="rounded-lg border border-white/10 bg-black/20 p-2 text-gray-400 hover:text-white hover:border-white/20 transition-colors"
                  title="Edit name"
                >
                  <Edit3 size={16} />
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  type="text"
                  value={draftName}
                  onChange={(event) => setDraftName(event.target.value)}
                  className="max-w-sm rounded-xl bg-black/30 border border-white/10 px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-questBlue/50"
                  placeholder="Player name"
                />

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={saveName}
                    className="button-primary inline-flex items-center gap-2"
                  >
                    <Save size={16} />
                    Save
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setDraftName(save.playerName || "Learner");
                      setEditingName(false);
                    }}
                    className="button-secondary inline-flex items-center gap-2"
                  >
                    <X size={16} />
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2 mt-4">
              <span className="badge border border-questGold/20 bg-questGold/10 text-questGold">
                {rank}
              </span>

              <span className="badge border border-questBlue/20 bg-questBlue/10 text-questBlue">
                Level {levelNumber}
              </span>

              <span className="badge border border-questPurple/20 bg-questPurple/10 text-questPurple">
                German: {germanLevel}
              </span>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-400">Next player level</span>
                <span className="text-gray-300">
                  {levelProgress.progressXp}/120 XP
                </span>
              </div>

              <div className="h-2 rounded-full bg-black/40 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-questBlue to-questGold"
                  style={{ width: `${levelProgress.percentage}%` }}
                />
              </div>

              <p className="text-xs text-gray-500 mt-2">
                {levelProgress.neededXp} XP needed for Level {levelNumber + 1}.
                XP shows effort. Boss tests prove level.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {[
          {
            label: "Total XP",
            value: xp,
            icon: Sparkles,
            colour: "text-questGold"
          },
          {
            label: "Completed Quests",
            value: completedQuests.length,
            icon: CheckCircle2,
            colour: "text-questGreen"
          },
          {
            label: "Passed Tests",
            value: passedTests.length,
            icon: ShieldCheck,
            colour: "text-questBlue"
          },
          {
            label: "Mastered Words",
            value: masteredWords.length,
            icon: Star,
            colour: "text-questPurple"
          }
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <div key={stat.label} className="panel">
              <div className="flex items-center justify-between gap-3">
                <Icon size={22} className={stat.colour} />
                <p className="text-2xl font-bold text-white">{stat.value}</p>
              </div>
              <p className="text-sm text-gray-400 mt-3">{stat.label}</p>
            </div>
          );
        })}
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)] gap-6">
        <main className="space-y-6">
          {/* Badges */}
          <section className="panel">
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2">
                <Award size={21} className="text-questGold" />
                <h2 className="text-xl font-bold text-white">Badges</h2>
              </div>

              <span className="text-sm text-gray-500">
                {earnedBadges.length}/{DEFAULT_BADGES.length} earned
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {DEFAULT_BADGES.map((badge) => {
                const earned = badge.condition(save);

                return (
                  <div
                    key={badge.id}
                    className={`rounded-2xl border p-4 ${
                      earned
                        ? "border-questGold/30 bg-questGold/5"
                        : "border-white/5 bg-black/20 opacity-60"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`rounded-xl p-3 ${
                          earned
                            ? "bg-questGold/10 text-questGold"
                            : "bg-white/5 text-gray-600"
                        }`}
                      >
                        <Medal size={22} />
                      </div>

                      <div>
                        <p
                          className={`font-bold ${
                            earned ? "text-white" : "text-gray-500"
                          }`}
                        >
                          {badge.name}
                        </p>

                        <p className="text-sm text-gray-400 mt-1">
                          {badge.description}
                        </p>

                        <p
                          className={`text-xs font-semibold mt-2 ${
                            earned ? "text-questGold" : "text-gray-600"
                          }`}
                        >
                          {earned ? "Earned" : "Locked"}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}

              {(save.badges || [])
                .filter(
                  (badgeName) =>
                    !DEFAULT_BADGES.some((badge) => badge.name === badgeName)
                )
                .map((badgeName) => (
                  <div
                    key={badgeName}
                    className="rounded-2xl border border-questGold/30 bg-questGold/5 p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="rounded-xl p-3 bg-questGold/10 text-questGold">
                        <Trophy size={22} />
                      </div>

                      <div>
                        <p className="font-bold text-white">{badgeName}</p>
                        <p className="text-sm text-gray-400 mt-1">
                          Special achievement badge.
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </section>

          {/* Recent activity */}
          <section className="panel">
            <div className="flex items-center gap-2 mb-5">
              <Flame size={21} className="text-orange-400" />
              <h2 className="text-xl font-bold text-white">
                Recent Activity
              </h2>
            </div>

            {recentActivity.length === 0 ? (
              <div className="rounded-xl border border-white/5 bg-black/20 p-5">
                <p className="text-gray-400">
                  No attempts recorded yet. Complete a writing, speaking,
                  listening or boss challenge to see activity here.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentActivity.map((activity, index) => (
                  <div
                    key={activity.id || `${activity.type}-${index}`}
                    className="rounded-xl border border-white/5 bg-black/20 p-4"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="badge border border-white/10 bg-white/5 text-gray-400">
                            {activity.type}
                          </span>

                          <span
                            className={`badge border ${
                              activity.passed
                                ? "border-questGreen/20 bg-questGreen/10 text-questGreen"
                                : "border-questRed/20 bg-questRed/10 text-questRed"
                            }`}
                          >
                            {activity.passed ? "Passed" : "Not passed"}
                          </span>
                        </div>

                        <p className="font-semibold text-white mt-2">
                          {activity.title}
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          {formatDate(activity.date)}
                        </p>
                      </div>

                      <p
                        className={`text-2xl font-bold ${
                          activity.score >= 70
                            ? "text-questGreen"
                            : "text-questRed"
                        }`}
                      >
                        {typeof activity.score === "number"
                          ? `${activity.score}%`
                          : "—"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Progress details */}
          <section className="panel">
            <div className="flex items-center gap-2 mb-5">
              <BarChart3 size={21} className="text-questBlue" />
              <h2 className="text-xl font-bold text-white">
                Progress Details
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl bg-black/20 border border-white/5 p-4">
                <p className="text-sm text-gray-400">Total attempts</p>
                <p className="text-2xl font-bold text-white mt-1">
                  {totalAttempts}
                </p>
              </div>

              <div className="rounded-xl bg-black/20 border border-white/5 p-4">
                <p className="text-sm text-gray-400">Attempt pass rate</p>
                <p className="text-2xl font-bold text-white mt-1">
                  {attemptPassRate}%
                </p>
              </div>

              <div className="rounded-xl bg-black/20 border border-white/5 p-4">
                <p className="text-sm text-gray-400">Unlocked skills</p>
                <p className="text-2xl font-bold text-white mt-1">
                  {unlockedSkills.length}
                </p>
              </div>
            </div>

            {unlockedSkills.length > 0 && (
              <div className="mt-5">
                <p className="text-sm font-semibold text-white mb-3">
                  Unlocked skill nodes
                </p>

                <div className="flex flex-wrap gap-2">
                  {unlockedSkills.map((skill) => (
                    <span
                      key={skill}
                      className="badge border border-questBlue/20 bg-questBlue/10 text-questBlue"
                    >
                      {formatTag(skill)}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </section>
        </main>

        <aside className="space-y-6">
          {/* Strengths */}
          <section className="panel">
            <div className="flex items-center gap-2 mb-4">
              <Trophy size={20} className="text-questGreen" />
              <h2 className="text-lg font-bold text-white">
                Strongest Skills
              </h2>
            </div>

            {strongestTags.length === 0 ? (
              <p className="text-sm text-gray-500">
                Answer more questions to reveal strengths.
              </p>
            ) : (
              <div className="space-y-3">
                {strongestTags.map((item) => (
                  <div key={item.tag}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-300">
                        {formatTag(item.tag)}
                      </span>
                      <span className="text-questGreen font-semibold">
                        {item.recentAccuracy}%
                      </span>
                    </div>

                    <div className="h-1.5 rounded-full bg-black/40 overflow-hidden">
                      <div
                        className="h-full bg-questGreen"
                        style={{ width: `${item.recentAccuracy}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Weaknesses */}
          <section className="panel">
            <div className="flex items-center gap-2 mb-4">
              <Target size={20} className="text-questRed" />
              <h2 className="text-lg font-bold text-white">
                Weakest Areas
              </h2>
            </div>

            {weakestTags.length === 0 ? (
              <p className="text-sm text-gray-500">
                No weaknesses detected yet.
              </p>
            ) : (
              <div className="space-y-4">
                {weakestTags.map((item) => (
                  <div
                    key={item.tag}
                    className="rounded-xl border border-white/5 bg-black/20 p-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-semibold text-white">
                        {formatTag(item.tag)}
                      </p>

                      <span
                        className={`text-sm font-bold ${
                          item.recentAccuracy >= 70
                            ? "text-questGreen"
                            : "text-questRed"
                        }`}
                      >
                        {item.recentAccuracy}%
                      </span>
                    </div>

                    <p className="text-xs text-gray-500 mt-1">
                      {item.correct} correct · {item.incorrect} incorrect ·{" "}
                      {item.masteryState}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Recommendation */}
          <section className="panel border border-questGold/20">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen size={20} className="text-questGold" />
              <h2 className="text-lg font-bold text-white">
                Recommended Next
              </h2>
            </div>

            {weakestTags[0] ? (
              <div>
                <p className="text-sm text-gray-300">
                  Focus on{" "}
                  <span className="text-questGold font-semibold">
                    {formatTag(weakestTags[0].tag)}
                  </span>
                  .
                </p>

                <p className="text-sm text-gray-500 mt-2">
                  {weakestTags[0].tag.includes("reading")
                    ? "Go to Reading Arena and complete another B2 text."
                    : weakestTags[0].tag.includes("listening")
                      ? "Go to Listening Mission and repeat one audio task."
                      : weakestTags[0].tag.includes("formal")
                        ? "Go to Writing Challenge and practise a formal response."
                        : "Go to Grammar Lab or Grammar Dungeon for focused practice."}
                </p>
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                Start with Reading Arena or Grammar Dungeon to generate a
                personalised recommendation.
              </p>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}