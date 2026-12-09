import { useContext } from "react";
import { Link } from "react-router-dom";
import { GameContext } from "../context/GameContext";
import {
  BarChart3,
  BookOpen,
  Brain,
  Flame,
  GraduationCap,
  Map,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy
} from "lucide-react";

function getXpProgress(xp = 0) {
  const step = 250;
  const current = xp % step;
  const percentage = Math.min(100, Math.round((current / step) * 100));
  const next = step - current;

  return {
    current,
    step,
    percentage,
    next: next === step ? step : next
  };
}

function getWeakTags(mistakeTags = {}) {
  return Object.entries(mistakeTags)
    .map(([tag, data]) => {
      const attempts = data?.attempts || 0;
      const correct = data?.correct || 0;
      const incorrect = data?.incorrect || Math.max(0, attempts - correct);
      const accuracy = attempts ? Math.round((correct / attempts) * 100) : 100;

      return {
        tag,
        attempts,
        correct,
        incorrect,
        accuracy
      };
    })
    .filter((item) => item.attempts > 0)
    .sort((a, b) => {
      if (a.accuracy !== b.accuracy) return a.accuracy - b.accuracy;
      return b.incorrect - a.incorrect;
    });
}

function getStrongTags(mistakeTags = {}) {
  return Object.entries(mistakeTags)
    .map(([tag, data]) => {
      const attempts = data?.attempts || 0;
      const correct = data?.correct || 0;
      const accuracy = attempts ? Math.round((correct / attempts) * 100) : 0;

      return {
        tag,
        attempts,
        accuracy
      };
    })
    .filter((item) => item.attempts >= 3)
    .sort((a, b) => b.accuracy - a.accuracy);
}

function formatTag(tag = "") {
  return tag
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getRecommendedQuest(weakestTag) {
  if (!weakestTag) {
    return {
      title: "Start with B2 Reading Arena",
      reason: "You need more attempts before the weakness detector can give a precise recommendation.",
      path: "/reading",
      label: "Go to Reading"
    };
  }

  const grammarTags = [
    "connectors",
    "word_order",
    "subordinate_word_order",
    "passive",
    "konjunktiv_ii",
    "nominalisation",
    "sentence_bracket",
    "tekamolo",
    "focused_negation",
    "relative_clause",
    "genitive",
    "adjective_declension",
    "dass_clause",
    "indirect_question",
    "purpose_clause"
  ];

  const readingTags = [
    "reading_main_idea",
    "reading_detail",
    "author_opinion",
    "vocab_context",
    "inference"
  ];

  const listeningTags = ["listening_detail", "listening_main_idea"];

  if (grammarTags.includes(weakestTag.tag)) {
    return {
      title: "Grammar Dungeon",
      reason: `Weakness detected: ${formatTag(weakestTag.tag)}.`,
      path: "/grammar",
      label: "Train Grammar"
    };
  }

  if (readingTags.includes(weakestTag.tag)) {
    return {
      title: "Reading Arena",
      reason: `Weakness detected: ${formatTag(weakestTag.tag)}.`,
      path: "/reading",
      label: "Train Reading"
    };
  }

  if (listeningTags.includes(weakestTag.tag)) {
    return {
      title: "Listening Mission",
      reason: `Weakness detected: ${formatTag(weakestTag.tag)}.`,
      path: "/listening",
      label: "Train Listening"
    };
  }

  return {
    title: "Grammar Lab",
    reason: `Review this area: ${formatTag(weakestTag.tag)}.`,
    path: "/grammar-lab",
    label: "Open Lab"
  };
}

export default function Dashboard() {
  const { save } = useContext(GameContext);

  const xpProgress = getXpProgress(save.xp);
  const weakTags = getWeakTags(save.mistakeTags);
  const strongTags = getStrongTags(save.mistakeTags);
  const weakestTag = weakTags[0];
  const strongestTag = strongTags[0];
  const recommendation = getRecommendedQuest(weakestTag);

  const completedCount = save.completedQuests?.length || 0;
  const passedCount = save.passedTests?.length || 0;
  const masteredCount = save.masteredWords?.length || 0;
  const unlockedCount = save.unlockedSkills?.length || 0;

  const recentActivity = [
    ...(save.writingAttempts || []).map((item) => ({
      type: "Writing",
      title: item.promptTitle || item.title || "Writing attempt",
      date: item.date || item.completedAt || item.createdAt
    })),
    ...(save.speakingAttempts || []).map((item) => ({
      type: "Speaking",
      title: item.promptTitle || item.title || "Speaking attempt",
      date: item.date || item.completedAt || item.createdAt
    })),
    ...(save.listeningAttempts || []).map((item) => ({
      type: "Listening",
      title: item.taskTitle || item.title || "Listening attempt",
      date: item.date || item.completedAt || item.createdAt
    }))
  ].slice(-4).reverse();

  return (
    <div className="page-container">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
        <div>
          <p className="eyebrow text-questBlue">Command Center</p>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-description">
            Welcome back, {save.playerName}. Track your XP, weak areas and next quest.
          </p>
        </div>

        <Link to="/skill-map" className="button-secondary inline-flex items-center gap-2">
          <Map size={18} />
          Skill Map
        </Link>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <div className="panel">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">German Level</p>
              <p className="text-3xl font-bold text-white mt-1">{save.germanLevel}</p>
            </div>
            <GraduationCap className="text-questBlue" size={34} />
          </div>
          <p className="text-xs text-gray-500 mt-3">Rank: {save.rank}</p>
        </div>

        <div className="panel">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total XP</p>
              <p className="text-3xl font-bold text-white mt-1">{save.xp}</p>
            </div>
            <Sparkles className="text-questGold" size={34} />
          </div>
          <p className="text-xs text-gray-500 mt-3">{xpProgress.next} XP to next level step</p>
        </div>

        <div className="panel">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Completed Quests</p>
              <p className="text-3xl font-bold text-white mt-1">{completedCount}</p>
            </div>
            <ShieldCheck className="text-questGreen" size={34} />
          </div>
          <p className="text-xs text-gray-500 mt-3">{passedCount} boss or checkpoint tests passed</p>
        </div>

        <div className="panel">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Mastered Words</p>
              <p className="text-3xl font-bold text-white mt-1">{masteredCount}</p>
            </div>
            <BookOpen className="text-questPurple" size={34} />
          </div>
          <p className="text-xs text-gray-500 mt-3">{unlockedCount} skills unlocked</p>
        </div>
      </div>

      {/* XP progress */}
      <div className="panel mb-6">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h2 className="text-lg font-bold text-white">XP Progress</h2>
            <p className="text-sm text-gray-400">
              XP shows effort. Boss tests prove level.
            </p>
          </div>
          <span className="badge bg-questGold/10 text-questGold border border-questGold/30">
            {xpProgress.current}/{xpProgress.step}
          </span>
        </div>

        <div className="h-3 rounded-full bg-black/30 overflow-hidden border border-white/5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-questGold to-questBlue"
            style={{ width: `${xpProgress.percentage}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recommendation */}
        <div className="xl:col-span-2 panel border border-questBlue/20">
          <div className="flex items-start gap-3">
            <div className="rounded-2xl bg-questBlue/10 p-3 text-questBlue">
              <Target size={26} />
            </div>
            <div className="flex-1">
              <p className="eyebrow text-questBlue">Recommended Next Quest</p>
              <h2 className="text-2xl font-bold text-white mt-1">
                {recommendation.title}
              </h2>
              <p className="text-gray-400 mt-2">{recommendation.reason}</p>

              <Link
                to={recommendation.path}
                className="button-primary inline-flex items-center gap-2 mt-5"
              >
                <Flame size={18} />
                {recommendation.label}
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
            <Link to="/reading" className="panel-hover rounded-xl bg-black/20 border border-white/5 p-4">
              <p className="font-bold text-questBlue">Reading</p>
              <p className="text-xs text-gray-400 mt-1">B2 texts + explanations</p>
            </Link>
            <Link to="/grammar" className="panel-hover rounded-xl bg-black/20 border border-white/5 p-4">
              <p className="font-bold text-questPurple">Grammar</p>
              <p className="text-xs text-gray-400 mt-1">Dungeon rooms + XP</p>
            </Link>
            <Link to="/boss-test" className="panel-hover rounded-xl bg-black/20 border border-white/5 p-4">
              <p className="font-bold text-questGold">Boss Test</p>
              <p className="text-xs text-gray-400 mt-1">Pass mark: 75%</p>
            </Link>
          </div>
        </div>

        {/* Strength / weakness */}
        <div className="panel">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="text-questGreen" size={22} />
            <h2 className="text-lg font-bold text-white">Skill Signal</h2>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl bg-questGreen/5 border border-questGreen/20 p-4">
              <p className="text-xs text-gray-400">Strongest skill</p>
              <p className="text-lg font-bold text-questGreen mt-1">
                {strongestTag ? formatTag(strongestTag.tag) : "Not enough data yet"}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {strongestTag
                  ? `${strongestTag.accuracy}% accuracy across ${strongestTag.attempts} attempts`
                  : "Complete more quests to reveal this."}
              </p>
            </div>

            <div className="rounded-xl bg-questRed/5 border border-questRed/20 p-4">
              <p className="text-xs text-gray-400">Weakest skill</p>
              <p className="text-lg font-bold text-questRed mt-1">
                {weakestTag ? formatTag(weakestTag.tag) : "Not enough data yet"}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {weakestTag
                  ? `${weakestTag.accuracy}% accuracy across ${weakestTag.attempts} attempts`
                  : "Mistake tracking starts after your first quest."}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Weak areas and activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className="panel">
          <div className="flex items-center gap-2 mb-4">
            <Brain className="text-questPurple" size={22} />
            <h2 className="text-lg font-bold text-white">Top 3 Weak Areas</h2>
          </div>

          {weakTags.length === 0 ? (
            <p className="text-gray-400 text-sm">
              No weaknesses detected yet. Complete Reading Arena or Grammar Dungeon first.
            </p>
          ) : (
            <div className="space-y-3">
              {weakTags.slice(0, 3).map((item) => (
                <div
                  key={item.tag}
                  className="rounded-xl bg-black/20 border border-white/5 p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold text-white">{formatTag(item.tag)}</p>
                    <span className="text-xs text-questRed">{item.accuracy}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-black/40 overflow-hidden">
                    <div
                      className="h-full bg-questRed"
                      style={{ width: `${Math.max(6, item.accuracy)}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    {item.incorrect} incorrect from {item.attempts} attempts
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="panel">
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="text-questGold" size={22} />
            <h2 className="text-lg font-bold text-white">Recent Activity</h2>
          </div>

          {recentActivity.length === 0 && completedCount === 0 ? (
            <p className="text-gray-400 text-sm">
              No activity yet. Start with a B2 Reading quest or Grammar Dungeon room.
            </p>
          ) : (
            <div className="space-y-3">
              {completedCount > 0 && (
                <div className="rounded-xl bg-black/20 border border-white/5 p-4">
                  <p className="font-semibold text-white">Quest progress saved</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {completedCount} completed quest{completedCount === 1 ? "" : "s"} in localStorage.
                  </p>
                </div>
              )}

              {recentActivity.map((item, index) => (
                <div
                  key={`${item.type}-${index}`}
                  className="rounded-xl bg-black/20 border border-white/5 p-4"
                >
                  <p className="font-semibold text-white">{item.type}</p>
                  <p className="text-sm text-gray-400 mt-1">{item.title}</p>
                  {item.date && (
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(item.date).toLocaleString()}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}