import { useContext, useMemo, useState } from "react";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  ChevronLeft,
  CircleAlert,
  DoorOpen,
  Flame,
  RotateCcw,
  Shield,
  Swords,
  Target,
  Trophy,
  XCircle
} from "lucide-react";
import { GameContext } from "../context/GameContext";
import * as grammarData from "../data/grammarQuestions";

const PASS_MARK = 70;
const ROOM_BONUS = 50;

const ROOMS = [
  {
    id: "room-1-connectors",
    number: 1,
    name: "Room 1: Connectors",
    description:
      "Contrast, reason, consequence and paired conjunctions.",
    icon: Brain,
    accent: "questPurple",
    keywords: [
      "connectors",
      "paired_conjunctions",
      "consecutive_clause",
      "adversative_clause",
      "causal",
      "concessive",
      "purpose_clause",
      "conditional_clause",
      "temporal_clause"
    ]
  },
  {
    id: "room-2-word-order",
    number: 2,
    name: "Room 2: Word Order",
    description:
      "Sentence bracket, subordinate clauses, TeKaMoLo and negation focus.",
    icon: Shield,
    accent: "questBlue",
    keywords: [
      "word_order",
      "subordinate_word_order",
      "sentence_bracket",
      "tekamolo",
      "focused_negation",
      "negation",
      "indirect_question",
      "relative_clause"
    ]
  },
  {
    id: "room-3-passive-formal",
    number: 3,
    name: "Room 3: Passive and Formal Style",
    description:
      "Passive voice, nominalisation, genitive and formal register.",
    icon: DoorOpen,
    accent: "questGreen",
    keywords: [
      "passive",
      "nominalisation",
      "formal_style",
      "formal_email",
      "genitive",
      "werden",
      "modal_verbs"
    ]
  },
  {
    id: "room-4-mixed",
    number: 4,
    name: "Room 4: B2 Mixed Challenge",
    description:
      "Everything combined, including Konjunktiv II and advanced structures.",
    icon: Swords,
    accent: "questGold",
    keywords: []
  }
];

const ACCENT_STYLES = {
  questPurple: {
    text: "text-questPurple",
    border: "border-questPurple/30",
    activeBorder: "border-questPurple/60",
    bg: "bg-questPurple/10",
    badge: "bg-questPurple/10 text-questPurple border-questPurple/20"
  },
  questBlue: {
    text: "text-questBlue",
    border: "border-questBlue/30",
    activeBorder: "border-questBlue/60",
    bg: "bg-questBlue/10",
    badge: "bg-questBlue/10 text-questBlue border-questBlue/20"
  },
  questGreen: {
    text: "text-questGreen",
    border: "border-questGreen/30",
    activeBorder: "border-questGreen/60",
    bg: "bg-questGreen/10",
    badge: "bg-questGreen/10 text-questGreen border-questGreen/20"
  },
  questGold: {
    text: "text-questGold",
    border: "border-questGold/30",
    activeBorder: "border-questGold/60",
    bg: "bg-questGold/10",
    badge: "bg-questGold/10 text-questGold border-questGold/20"
  }
};

function resolveQuestionList() {
  const candidates = [
    grammarData.grammarQuestions,
    grammarData.questions,
    grammarData.default
  ];

  for (const candidate of candidates) {
    if (Array.isArray(candidate) && candidate.length > 0) {
      return candidate;
    }
  }

  return [];
}

function getQuestionTags(question) {
  if (Array.isArray(question.tags) && question.tags.length > 0) {
    return question.tags;
  }

  if (question.tag) {
    return [question.tag];
  }

  return ["grammar"];
}

function getCorrectOption(question) {
  if (typeof question.correctAnswer === "number") {
    return question.options[question.correctAnswer];
  }

  if (typeof question.correctAnswer === "string") {
    return question.correctAnswer;
  }

  if (typeof question.correctIndex === "number") {
    return question.options[question.correctIndex];
  }

  return "";
}

function isCorrectAnswer(question, selectedAnswer) {
  const correctOption = getCorrectOption(question);
  const normalise = (value) => String(value || "").trim().toLowerCase();

  if (normalise(selectedAnswer) === normalise(correctOption)) {
    return true;
  }

  const accepted = question.acceptedAnswers || [];

  return accepted.some(
    (answer) => normalise(answer) === normalise(selectedAnswer)
  );
}

function matchesRoom(question, room) {
  if (question.room === room.number || question.roomId === room.id) {
    return true;
  }

  if (room.keywords.length === 0) {
    return false;
  }

  const haystack = [
    ...getQuestionTags(question),
    question.topic || "",
    question.topicId || ""
  ]
    .join(" ")
    .toLowerCase();

  return room.keywords.some((keyword) =>
    haystack.includes(keyword.toLowerCase())
  );
}

function buildRooms(allQuestions) {
  const assigned = new Set();

  const roomsWithQuestions = ROOMS.map((room) => {
    if (room.keywords.length === 0) {
      return { ...room, questions: [] };
    }

    const questions = allQuestions.filter((question) => {
      if (assigned.has(question.id)) return false;

      if (matchesRoom(question, room)) {
        assigned.add(question.id);
        return true;
      }

      return false;
    });

    return { ...room, questions };
  });

  const leftovers = allQuestions.filter(
    (question) => !assigned.has(question.id)
  );

  return roomsWithQuestions.map((room) => {
    if (room.keywords.length === 0) {
      return { ...room, questions: leftovers };
    }

    return room;
  });
}

function formatTag(tag = "") {
  return tag
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatDifficulty(difficulty = "medium") {
  return difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
}

function getXpForQuestion(question) {
  if (typeof question.xp === "number") return question.xp;

  if (question.difficulty === "hard") return 15;
  if (question.difficulty === "easy") return 5;

  return 10;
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
        // Not a JSON save entry.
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
    // localStorage may be unavailable in private browsing modes.
  }
}

function updateMistakeRecords(currentTags, records) {
  const nextTags = { ...(currentTags || {}) };
  const practisedAt = new Date().toISOString();

  records.forEach((record) => {
    record.tags.forEach((tag) => {
      const old = nextTags[tag] || {};
      const attempts = (old.attempts || 0) + 1;
      const correct = (old.correct || 0) + (record.correct ? 1 : 0);
      const incorrect = (old.incorrect || 0) + (record.correct ? 0 : 1);
      const streak = record.correct ? (old.currentStreak || 0) + 1 : 0;

      let masteryState = "introduced";

      if (attempts >= 30 && correct / attempts >= 0.9) {
        masteryState = "mastered";
      } else if (attempts >= 20 && correct / attempts >= 0.75) {
        masteryState = "competent";
      } else if (attempts >= 5) {
        masteryState = "practising";
      }

      nextTags[tag] = {
        ...old,
        attempts,
        correct,
        incorrect,
        recentAccuracy: Math.round((correct / attempts) * 100),
        lastPractised: practisedAt,
        currentStreak: streak,
        masteryState
      };
    });
  });

  return nextTags;
}

function updateGrammarMastery(currentMastery, records) {
  const nextMastery = { ...(currentMastery || {}) };
  const practisedAt = new Date().toISOString();

  records.forEach((record) => {
    if (!record.topicId) return;

    const old = nextMastery[record.topicId] || {};
    const attempts = (old.attempts || 0) + 1;
    const correct = (old.correct || 0) + (record.correct ? 1 : 0);
    const accuracy = correct / attempts;

    let state = "introduced";

    if (attempts >= 30 && accuracy >= 0.9) {
      state = "mastered";
    } else if (attempts >= 20 && accuracy >= 0.75) {
      state = "competent";
    } else if (attempts >= 5) {
      state = "practising";
    }

    nextMastery[record.topicId] = {
      ...old,
      attempts,
      correct,
      accuracy: Math.round(accuracy * 100),
      state,
      lastPractised: practisedAt
    };
  });

  return nextMastery;
}

export default function GrammarDungeon() {
  const game = useContext(GameContext);
  const { save } = game;

  const allQuestions = useMemo(() => resolveQuestionList(), []);
  const rooms = useMemo(() => buildRooms(allQuestions), [allQuestions]);

  const [activeRoomId, setActiveRoomId] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [checked, setChecked] = useState(false);
  const [records, setRecords] = useState([]);
  const [summary, setSummary] = useState(null);

  const activeRoom = rooms.find((room) => room.id === activeRoomId) || null;
  const roomQuestions = activeRoom?.questions || [];
  const currentQuestion = roomQuestions[questionIndex] || null;

  const completedQuests = save.completedQuests || [];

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

  function enterRoom(roomId) {
    setActiveRoomId(roomId);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setChecked(false);
    setRecords([]);
    setSummary(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function leaveRoom() {
    setActiveRoomId(null);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setChecked(false);
    setRecords([]);
    setSummary(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function checkAnswer() {
    if (!currentQuestion || selectedAnswer === null) return;

    const correct = isCorrectAnswer(currentQuestion, selectedAnswer);

    setRecords((current) => [
      ...current,
      {
        questionId: currentQuestion.id,
        correct,
        xp: correct ? getXpForQuestion(currentQuestion) : 0,
        tags: getQuestionTags(currentQuestion),
        topicId: currentQuestion.topicId || null,
        prompt: currentQuestion.prompt || currentQuestion.question || "",
        explanation: currentQuestion.explanation || "",
        correctOption: getCorrectOption(currentQuestion),
        selected: selectedAnswer
      }
    ]);

    setChecked(true);
  }

  function nextQuestion() {
    const isLast = questionIndex >= roomQuestions.length - 1;

    if (!isLast) {
      setQuestionIndex((current) => current + 1);
      setSelectedAnswer(null);
      setChecked(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    finishRoom();
  }

  function finishRoom() {
    const total = records.length;
    const correctCount = records.filter((record) => record.correct).length;
    const percentage = total
      ? Math.round((correctCount / total) * 100)
      : 0;
    const passed = percentage >= PASS_MARK;

    const questionXp = records.reduce(
      (sum, record) => sum + (record.xp || 0),
      0
    );

    const alreadyCompleted = completedQuests.includes(activeRoom.id);
    const completionBonus =
      passed && !alreadyCompleted ? ROOM_BONUS : 0;
    const xpEarned = questionXp + completionBonus;

    const wrongTags = [
      ...new Set(
        records
          .filter((record) => !record.correct)
          .flatMap((record) => record.tags)
      )
    ];

    const nextSave = {
      ...save,
      xp: (save.xp || 0) + xpEarned,
      completedQuests:
        passed && !alreadyCompleted
          ? [...completedQuests, activeRoom.id]
          : completedQuests,
      mistakeTags: updateMistakeRecords(save.mistakeTags, records),
      grammarMastery: updateGrammarMastery(save.grammarMastery, records)
    };

    commitSave(nextSave);

    setSummary({
      roomName: activeRoom.name,
      total,
      correctCount,
      percentage,
      passed,
      questionXp,
      completionBonus,
      xpEarned,
      wrongTags,
      alreadyCompleted
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Room summary screen
  if (summary) {
    const accent = ACCENT_STYLES[activeRoom?.accent || "questGold"];

    return (
      <div className="page-container">
        <div
          className={`panel border mb-6 ${
            summary.passed ? "border-questGreen/40" : "border-questRed/40"
          }`}
        >
          <div className="flex flex-col gap-5 md:flex-row md:items-start">
            <div
              className={`rounded-2xl p-4 w-fit ${
                summary.passed
                  ? "bg-questGreen/10 text-questGreen"
                  : "bg-questRed/10 text-questRed"
              }`}
            >
              {summary.passed ? <Trophy size={34} /> : <Target size={34} />}
            </div>

            <div className="flex-1">
              <p
                className={`eyebrow ${
                  summary.passed ? "text-questGreen" : "text-questRed"
                }`}
              >
                {summary.passed ? "Room Cleared" : "Room Not Cleared"}
              </p>

              <h1 className="text-3xl font-bold text-white mt-1">
                {summary.percentage}%
              </h1>

              <p className="text-gray-400 mt-2">
                {summary.roomName} · {summary.correctCount} of {summary.total} correct
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                <span className="badge border border-questGold/20 bg-questGold/10 text-questGold">
                  +{summary.xpEarned} XP
                </span>

                <span className="badge border border-white/10 bg-white/5 text-gray-300">
                  Question XP: {summary.questionXp}
                </span>

                {summary.completionBonus > 0 && (
                  <span className="badge border border-questGreen/20 bg-questGreen/10 text-questGreen">
                    Room bonus: +{summary.completionBonus}
                  </span>
                )}

                {summary.passed && summary.alreadyCompleted && (
                  <span className="badge border border-white/10 bg-white/5 text-gray-400">
                    Room bonus already claimed
                  </span>
                )}
              </div>

              {summary.wrongTags.length > 0 && (
                <div className="mt-5">
                  <p className="text-sm font-semibold text-questRed">
                    Weakness detected
                  </p>

                  <div className="flex flex-wrap gap-2 mt-2">
                    {summary.wrongTags.map((tag) => (
                      <span
                        key={tag}
                        className="badge border border-questRed/20 bg-questRed/10 text-questRed"
                      >
                        {formatTag(tag)}
                      </span>
                    ))}
                  </div>

                  <p className="text-sm text-gray-400 mt-3">
                    Open Grammar Lab to review these topics, then repeat this room.
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => enterRoom(activeRoom.id)}
                  className="button-secondary inline-flex items-center gap-2"
                >
                  <RotateCcw size={17} />
                  Repeat Room
                </button>

                <button
                  type="button"
                  onClick={leaveRoom}
                  className={`button-primary inline-flex items-center gap-2 ${accent.text}`}
                >
                  Back to Dungeon
                  <ArrowRight size={17} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Answer review */}
        <section>
          <p className="eyebrow text-questPurple">Review</p>
          <h2 className="text-2xl font-bold text-white mt-1 mb-4">
            Every answer explained
          </h2>

          <div className="space-y-4">
            {records.map((record, index) => (
              <div
                key={`${record.questionId}-${index}`}
                className={`panel border ${
                  record.correct
                    ? "border-questGreen/25"
                    : "border-questRed/25"
                }`}
              >
                <div className="flex items-start gap-3">
                  {record.correct ? (
                    <CheckCircle2
                      size={19}
                      className="text-questGreen shrink-0 mt-0.5"
                    />
                  ) : (
                    <XCircle
                      size={19}
                      className="text-questRed shrink-0 mt-0.5"
                    />
                  )}

                  <div className="flex-1">
                    <p className="font-semibold text-white">
                      {index + 1}. {record.prompt}
                    </p>

                    {!record.correct && (
                      <>
                        <p className="text-sm text-questRed mt-2">
                          Your answer: {record.selected}
                        </p>
                        <p className="text-sm text-questGreen mt-1">
                          Correct answer: {record.correctOption}
                        </p>
                      </>
                    )}

                    <p className="text-sm text-gray-400 mt-2">
                      {record.explanation}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // Active question screen
  if (activeRoom && currentQuestion) {
    const accent = ACCENT_STYLES[activeRoom.accent];
    const correctOption = getCorrectOption(currentQuestion);
    const correct = isCorrectAnswer(currentQuestion, selectedAnswer);
    const progress = Math.round(
      ((questionIndex + (checked ? 1 : 0)) / roomQuestions.length) * 100
    );
    const runningCorrect = records.filter((record) => record.correct).length;

    return (
      <div className="page-container">
        <button
          type="button"
          onClick={leaveRoom}
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors mb-5"
        >
          <ChevronLeft size={16} />
          Leave room
        </button>

        <div className="panel border border-white/5 mb-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className={`eyebrow ${accent.text}`}>{activeRoom.name}</p>
              <h1 className="text-xl font-bold text-white mt-1">
                Question {questionIndex + 1} of {roomQuestions.length}
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <span className="badge border border-questGreen/20 bg-questGreen/10 text-questGreen">
                {runningCorrect} correct
              </span>

              <span className="badge border border-white/10 bg-white/5 text-gray-400">
                Pass: {PASS_MARK}%
              </span>
            </div>
          </div>

          <div className="h-2 rounded-full bg-black/40 overflow-hidden mt-4">
            <div
              className={`h-full ${accent.bg.replace("/10", "")} bg-questBlue`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="panel">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className={`badge border ${accent.badge}`}>
              {currentQuestion.cefrLevel || "B2"}
            </span>

            <span className="badge border border-white/10 bg-white/5 text-gray-400">
              {formatDifficulty(currentQuestion.difficulty)}
            </span>

            <span className="text-xs text-gray-500">
              {currentQuestion.topic || formatTag(getQuestionTags(currentQuestion)[0])}
            </span>
          </div>

          <h2 className="text-xl font-semibold text-white leading-relaxed">
            {currentQuestion.prompt || currentQuestion.question}
          </h2>

          <div className="grid grid-cols-1 gap-3 mt-6">
            {(currentQuestion.options || []).map((option) => {
              const selected = selectedAnswer === option;
              const isCorrectOption = option === correctOption;

              let optionStyle =
                "border-white/10 bg-black/20 text-gray-300 hover:border-questPurple/40 hover:bg-questPurple/5";

              if (selected && !checked) {
                optionStyle =
                  "border-questPurple/60 bg-questPurple/10 text-white";
              }

              if (checked && isCorrectOption) {
                optionStyle =
                  "border-questGreen/50 bg-questGreen/10 text-questGreen";
              }

              if (checked && selected && !isCorrectOption) {
                optionStyle =
                  "border-questRed/50 bg-questRed/10 text-questRed";
              }

              return (
                <button
                  key={option}
                  type="button"
                  disabled={checked}
                  onClick={() => setSelectedAnswer(option)}
                  className={`option-button text-left border ${optionStyle}`}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span>{option}</span>

                    {checked && isCorrectOption && (
                      <CheckCircle2 size={18} className="shrink-0" />
                    )}

                    {checked && selected && !isCorrectOption && (
                      <XCircle size={18} className="shrink-0" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {checked && (
            <div
              className={`rounded-xl border p-4 mt-5 ${
                correct
                  ? "border-questGreen/20 bg-questGreen/5"
                  : "border-questRed/20 bg-questRed/5"
              }`}
            >
              <div className="flex items-start gap-2">
                {correct ? (
                  <CheckCircle2
                    size={18}
                    className="text-questGreen shrink-0 mt-0.5"
                  />
                ) : (
                  <CircleAlert
                    size={18}
                    className="text-questRed shrink-0 mt-0.5"
                  />
                )}

                <div>
                  <p
                    className={`font-semibold ${
                      correct ? "text-questGreen" : "text-questRed"
                    }`}
                  >
                    {correct
                      ? `Correct · +${getXpForQuestion(currentQuestion)} XP`
                      : "Incorrect"}
                  </p>

                  {!correct && (
                    <p className="text-sm text-gray-300 mt-1">
                      Correct answer: {correctOption}
                    </p>
                  )}

                  <p className="text-sm text-gray-400 mt-2">
                    {currentQuestion.explanation}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-end mt-6">
            {!checked ? (
              <button
                type="button"
                onClick={checkAnswer}
                disabled={selectedAnswer === null}
                className="button-primary inline-flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Flame size={18} />
                Check Answer
              </button>
            ) : (
              <button
                type="button"
                onClick={nextQuestion}
                className="button-primary inline-flex items-center gap-2"
              >
                {questionIndex >= roomQuestions.length - 1
                  ? "Finish Room"
                  : "Next Question"}
                <ArrowRight size={18} />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Room selection screen
  return (
    <div className="page-container">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-8">
        <div>
          <div className="flex items-center gap-2">
            <Swords size={20} className="text-questPurple" />
            <p className="eyebrow text-questPurple">Grammar Training</p>
          </div>

          <h1 className="page-title mt-2">Grammar Dungeon</h1>

          <p className="page-description max-w-3xl">
            Four rooms of original B2 grammar questions. Each answer is
            explained immediately, and your mistakes feed the weakness detector.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="badge border border-questPurple/20 bg-questPurple/10 text-questPurple">
            {allQuestions.length} questions
          </span>

          <span className="badge border border-white/10 bg-white/5 text-gray-400">
            Pass mark: {PASS_MARK}%
          </span>

          <span className="badge border border-questGold/20 bg-questGold/10 text-questGold">
            +{ROOM_BONUS} XP per room
          </span>
        </div>
      </div>

      {allQuestions.length === 0 ? (
        <div className="panel border border-questRed/30">
          <p className="font-semibold text-questRed">
            No grammar questions were found.
          </p>
          <p className="text-sm text-gray-400 mt-2">
            Check that <code className="text-questBlue">src/data/grammarQuestions.js</code>{" "}
            exports an array called <code className="text-questBlue">grammarQuestions</code>.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {rooms.map((room) => {
            const Icon = room.icon;
            const accent = ACCENT_STYLES[room.accent];
            const cleared = completedQuests.includes(room.id);
            const empty = room.questions.length === 0;

            return (
              <div
                key={room.id}
                className={`panel border ${
                  cleared ? "border-questGreen/30" : accent.border
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className={`rounded-xl p-3 ${accent.bg} ${accent.text}`}>
                    <Icon size={24} />
                  </div>

                  {cleared && (
                    <span className="badge border border-questGreen/20 bg-questGreen/10 text-questGreen inline-flex items-center gap-1.5">
                      <CheckCircle2 size={12} />
                      Cleared
                    </span>
                  )}
                </div>

                <h2 className="text-lg font-bold text-white mt-4">
                  {room.name}
                </h2>

                <p className="text-sm text-gray-400 mt-2 min-h-10">
                  {room.description}
                </p>

                <div className="flex items-center justify-between mt-5">
                  <span className="text-sm text-gray-500">
                    {room.questions.length} question
                    {room.questions.length === 1 ? "" : "s"}
                  </span>

                  <button
                    type="button"
                    disabled={empty}
                    onClick={() => enterRoom(room.id)}
                    className="button-primary inline-flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {empty ? "Empty" : "Enter Room"}
                    {!empty && <ArrowRight size={17} />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}