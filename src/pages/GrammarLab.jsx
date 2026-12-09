import { useContext, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  ChevronLeft,
  CircleAlert,
  Clock3,
  FlaskConical,
  Link2,
  RotateCcw,
  ScrollText,
  Target,
  Trophy,
  XCircle
} from "lucide-react";
import { GameContext } from "../context/GameContext";
import * as curriculumData from "../data/curriculum";
import * as grammarData from "../data/grammarQuestions";

const LEVELS = ["A2", "B1", "B2"];
const CHECKPOINT_SECONDS = 90;
const CHECKPOINT_PASS = 75;
const PRACTICE_PASS = 70;

function resolveList(moduleObject, names) {
  for (const name of names) {
    const candidate = moduleObject[name];
    if (Array.isArray(candidate) && candidate.length > 0) {
      return candidate;
    }
  }

  const fallback = Object.values(moduleObject).find(
    (value) => Array.isArray(value) && value.length > 0
  );

  return fallback || [];
}

function formatTag(tag = "") {
  return String(tag)
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatDifficulty(difficulty = "medium") {
  return String(difficulty).charAt(0).toUpperCase() + String(difficulty).slice(1);
}

function getQuestionTags(question) {
  if (Array.isArray(question.tags) && question.tags.length > 0) {
    return question.tags;
  }
  if (question.tag) return [question.tag];
  return [];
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
  const normalise = (value) => String(value || "").trim().toLowerCase();
  if (normalise(selectedAnswer) === normalise(getCorrectOption(question))) {
    return true;
  }
  return (question.acceptedAnswers || []).some(
    (answer) => normalise(answer) === normalise(selectedAnswer)
  );
}

function getXpForQuestion(question) {
  if (typeof question.xp === "number") return question.xp;
  if (question.difficulty === "hard") return 15;
  if (question.difficulty === "easy") return 5;
  return 10;
}

function getTopicQuestions(topic, allQuestions) {
  const byTopicId = allQuestions.filter(
    (question) => question.topicId === topic.id
  );
  if (byTopicId.length > 0) return byTopicId;

  const topicTags = (topic.mistakeTags || []).map((tag) =>
    String(tag).toLowerCase()
  );
  if (topicTags.length === 0) return [];

  return allQuestions.filter((question) =>
    getQuestionTags(question).some((tag) =>
      topicTags.includes(String(tag).toLowerCase())
    )
  );
}

function getExampleParts(example) {
  if (typeof example === "string") {
    return { german: example, english: "" };
  }
  return {
    german: example.german || example.de || example.sentence || "",
    english: example.english || example.en || example.translation || ""
  };
}

function getMasteryRecord(save, topic) {
  const mastery = save.grammarMastery || {};
  const direct = mastery[topic.id];
  if (direct) return direct;

  // Fall back to aggregated mistake-tag data for this topic.
  const tags = save.mistakeTags || {};
  let attempts = 0;
  let correct = 0;

  (topic.mistakeTags || []).forEach((tag) => {
    const record = tags[tag];
    if (record) {
      attempts += record.attempts || 0;
      correct += record.correct || 0;
    }
  });

  if (attempts === 0) return null;

  const accuracy = Math.round((correct / attempts) * 100);
  let state = "introduced";
  if (attempts >= 30 && accuracy >= 90) state = "mastered";
  else if (attempts >= 20 && accuracy >= 75) state = "competent";
  else if (attempts >= 5) state = "practising";

  return { attempts, correct, accuracy, state };
}

const STATE_STYLES = {
  locked: "bg-gray-500/10 text-gray-400 border-gray-500/20",
  introduced: "bg-questBlue/10 text-questBlue border-questBlue/20",
  practising: "bg-questPurple/10 text-questPurple border-questPurple/20",
  competent: "bg-questGreen/10 text-questGreen border-questGreen/20",
  mastered: "bg-questGold/10 text-questGold border-questGold/20"
};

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
    // localStorage may be blocked.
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

      let masteryState = "introduced";
      if (attempts >= 30 && correct / attempts >= 0.9) masteryState = "mastered";
      else if (attempts >= 20 && correct / attempts >= 0.75) masteryState = "competent";
      else if (attempts >= 5) masteryState = "practising";

      nextTags[tag] = {
        ...old,
        attempts,
        correct,
        incorrect,
        recentAccuracy: Math.round((correct / attempts) * 100),
        lastPractised: practisedAt,
        currentStreak: record.correct ? (old.currentStreak || 0) + 1 : 0,
        masteryState
      };
    });
  });

  return nextTags;
}

function updateGrammarMastery(currentMastery, topicId, records) {
  const nextMastery = { ...(currentMastery || {}) };
  const old = nextMastery[topicId] || {};
  const attempts = (old.attempts || 0) + records.length;
  const correct =
    (old.correct || 0) + records.filter((record) => record.correct).length;
  const accuracy = attempts ? correct / attempts : 0;

  let state = "introduced";
  if (attempts >= 30 && accuracy >= 0.9) state = "mastered";
  else if (attempts >= 20 && accuracy >= 0.75) state = "competent";
  else if (attempts >= 5) state = "practising";

  nextMastery[topicId] = {
    ...old,
    attempts,
    correct,
    accuracy: Math.round(accuracy * 100),
    state,
    lastPractised: new Date().toISOString()
  };

  return nextMastery;
}

export default function GrammarLab() {
  const game = useContext(GameContext);
  const { save } = game;

  const curriculum = useMemo(
    () => resolveList(curriculumData, ["curriculum", "curriculumTopics", "topics", "default"]),
    []
  );
  const allQuestions = useMemo(
    () => resolveList(grammarData, ["grammarQuestions", "questions", "default"]),
    []
  );

  const [level, setLevel] = useState("B2");
  const [selectedTopicId, setSelectedTopicId] = useState(null);

  // Practice session state
  const [session, setSession] = useState(null); // { mode, questions }
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [checked, setChecked] = useState(false);
  const [records, setRecords] = useState([]);
  const [summary, setSummary] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(CHECKPOINT_SECONDS);

  const topicsForLevel = curriculum.filter(
    (topic) => topic.cefrLevel === level
  );
  const selectedTopic =
    curriculum.find((topic) => topic.id === selectedTopicId) || null;
  const topicQuestions = selectedTopic
    ? getTopicQuestions(selectedTopic, allQuestions)
    : [];
  const masteryRecord = selectedTopic
    ? getMasteryRecord(save, selectedTopic)
    : null;

  const currentQuestion = session?.questions[questionIndex] || null;

  // Timer for checkpoint
  useEffect(() => {
    if (!session || session.mode !== "checkpoint" || summary) return undefined;

    const timer = setInterval(() => {
      setSecondsLeft((current) => {
        if (current <= 1) {
          clearInterval(timer);
          return 0;
        }
        return current - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [session, summary]);

  useEffect(() => {
    if (session?.mode === "checkpoint" && secondsLeft === 0 && !summary) {
      finishSession(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft]);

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

  function selectLevel(nextLevel) {
    setLevel(nextLevel);
    setSelectedTopicId(null);
    setSession(null);
    setSummary(null);
  }

  function openTopic(topicId) {
    setSelectedTopicId(topicId);
    setSession(null);
    setSummary(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startSession(mode, questions) {
    if (!questions || questions.length === 0) return;

    const list =
      mode === "checkpoint"
        ? [...questions].sort(() => Math.random() - 0.5).slice(0, 8)
        : questions;

    setSession({ mode, questions: list });
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setChecked(false);
    setRecords([]);
    setSummary(null);
    setSecondsLeft(CHECKPOINT_SECONDS);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function exitSession() {
    setSession(null);
    setSummary(null);
    setRecords([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function checkAnswer() {
    if (!currentQuestion || selectedAnswer === null) return;

    const correct = isCorrectAnswer(currentQuestion, selectedAnswer);
    const record = {
      question: currentQuestion,
      correct,
      xp: correct ? getXpForQuestion(currentQuestion) : 0,
      tags: getQuestionTags(currentQuestion),
      selected: selectedAnswer,
      correctOption: getCorrectOption(currentQuestion)
    };

    setRecords((current) => [...current, record]);
    setChecked(true);

    // Checkpoint mode moves on automatically after a short pause.
    if (session.mode === "checkpoint") {
      setTimeout(() => advance([...records, record]), 700);
    }
  }

  function advance(currentRecords = records) {
    const isLast = questionIndex >= session.questions.length - 1;

    if (!isLast) {
      setQuestionIndex((current) => current + 1);
      setSelectedAnswer(null);
      setChecked(false);
      return;
    }

    finishSession(false, currentRecords);
  }

  function finishSession(timedOut = false, currentRecords = records) {
    if (!session || !selectedTopic) return;

    const answered = currentRecords.length;
    const total = session.questions.length;
    const correctCount = currentRecords.filter((record) => record.correct).length;
    const percentage = total ? Math.round((correctCount / total) * 100) : 0;
    const passMark = session.mode === "checkpoint" ? CHECKPOINT_PASS : PRACTICE_PASS;
    const passed = percentage >= passMark;

    const questionXp = currentRecords.reduce((sum, record) => sum + record.xp, 0);
    const checkpointId = `checkpoint-${selectedTopic.id}`;
    const passedTests = save.passedTests || [];
    const alreadyPassed = passedTests.includes(checkpointId);
    const checkpointBonus =
      session.mode === "checkpoint" && passed && !alreadyPassed ? 50 : 0;
    const xpEarned = questionXp + checkpointBonus;

    const nextSave = {
      ...save,
      xp: (save.xp || 0) + xpEarned,
      passedTests:
        checkpointBonus > 0 ? [...passedTests, checkpointId] : passedTests,
      mistakeTags: updateMistakeRecords(save.mistakeTags, currentRecords),
      grammarMastery: updateGrammarMastery(
        save.grammarMastery,
        selectedTopic.id,
        currentRecords
      )
    };

    commitSave(nextSave);

    setSummary({
      mode: session.mode,
      timedOut,
      answered,
      total,
      correctCount,
      percentage,
      passed,
      passMark,
      questionXp,
      checkpointBonus,
      xpEarned,
      wrongQuestions: currentRecords
        .filter((record) => !record.correct)
        .map((record) => record.question)
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- Session summary ----------
  if (session && summary && selectedTopic) {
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
              <p className={`eyebrow ${summary.passed ? "text-questGreen" : "text-questRed"}`}>
                {summary.mode === "checkpoint" ? "Timed Checkpoint" : "Focused Practice"} ·{" "}
                {summary.passed ? "Passed" : "Not Passed"}
              </p>

              <h1 className="text-3xl font-bold text-white mt-1">
                {summary.percentage}%
              </h1>

              <p className="text-gray-400 mt-2">
                {selectedTopic.titleEnglish || selectedTopic.topic} ·{" "}
                {summary.correctCount} of {summary.total} correct
                {summary.timedOut && " · time ran out"}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                <span className="badge border border-questGold/20 bg-questGold/10 text-questGold">
                  +{summary.xpEarned} XP
                </span>
                <span className="badge border border-white/10 bg-white/5 text-gray-400">
                  Pass mark: {summary.passMark}%
                </span>
                {summary.checkpointBonus > 0 && (
                  <span className="badge border border-questGreen/20 bg-questGreen/10 text-questGreen">
                    Checkpoint bonus: +{summary.checkpointBonus}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-3 mt-6">
                {summary.wrongQuestions.length > 0 && (
                  <button
                    type="button"
                    onClick={() => startSession("retry", summary.wrongQuestions)}
                    className="button-primary inline-flex items-center gap-2"
                  >
                    <RotateCcw size={17} />
                    Retry Mistakes ({summary.wrongQuestions.length})
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => startSession(session.mode, topicQuestions)}
                  className="button-secondary inline-flex items-center gap-2"
                >
                  Repeat Session
                </button>

                <button
                  type="button"
                  onClick={exitSession}
                  className="button-secondary inline-flex items-center gap-2"
                >
                  <ChevronLeft size={17} />
                  Back to Topic
                </button>
              </div>
            </div>
          </div>
        </div>

        <section>
          <p className="eyebrow text-questPurple">Review</p>
          <h2 className="text-2xl font-bold text-white mt-1 mb-4">
            Answers explained
          </h2>

          <div className="space-y-4">
            {records.map((record, index) => (
              <div
                key={`${record.question.id}-${index}`}
                className={`panel border ${
                  record.correct ? "border-questGreen/25" : "border-questRed/25"
                }`}
              >
                <div className="flex items-start gap-3">
                  {record.correct ? (
                    <CheckCircle2 size={19} className="text-questGreen shrink-0 mt-0.5" />
                  ) : (
                    <XCircle size={19} className="text-questRed shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p className="font-semibold text-white">
                      {index + 1}. {record.question.prompt || record.question.question}
                    </p>
                    {!record.correct && (
                      <>
                        <p className="text-sm text-questRed mt-2">Your answer: {record.selected}</p>
                        <p className="text-sm text-questGreen mt-1">
                          Correct answer: {record.correctOption}
                        </p>
                      </>
                    )}
                    <p className="text-sm text-gray-400 mt-2">{record.question.explanation}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // ---------- Active session ----------
  if (session && currentQuestion && selectedTopic) {
    const correctOption = getCorrectOption(currentQuestion);
    const correct = isCorrectAnswer(currentQuestion, selectedAnswer);
    const isCheckpoint = session.mode === "checkpoint";
    const progress = Math.round(
      ((questionIndex + (checked ? 1 : 0)) / session.questions.length) * 100
    );
    const minutes = Math.floor(secondsLeft / 60);
    const seconds = String(secondsLeft % 60).padStart(2, "0");

    return (
      <div className="page-container">
        <button
          type="button"
          onClick={exitSession}
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors mb-5"
        >
          <ChevronLeft size={16} />
          Exit session
        </button>

        <div className="panel border border-white/5 mb-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow text-questGreen">
                {isCheckpoint ? "Timed Checkpoint" : session.mode === "retry" ? "Retry Mistakes" : "Focused Practice"}
              </p>
              <h1 className="text-xl font-bold text-white mt-1">
                {selectedTopic.titleEnglish || selectedTopic.topic}
              </h1>
            </div>

            <div className="flex items-center gap-2">
              {isCheckpoint && (
                <span
                  className={`badge border inline-flex items-center gap-1.5 ${
                    secondsLeft <= 15
                      ? "border-questRed/30 bg-questRed/10 text-questRed"
                      : "border-questGold/30 bg-questGold/10 text-questGold"
                  }`}
                >
                  <Clock3 size={13} />
                  {minutes}:{seconds}
                </span>
              )}
              <span className="badge border border-white/10 bg-white/5 text-gray-400">
                {questionIndex + 1} / {session.questions.length}
              </span>
            </div>
          </div>

          <div className="h-2 rounded-full bg-black/40 overflow-hidden mt-4">
            <div className="h-full bg-questGreen" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="panel">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="badge border border-questGreen/20 bg-questGreen/10 text-questGreen">
              {currentQuestion.cefrLevel || selectedTopic.cefrLevel}
            </span>
            <span className="badge border border-white/10 bg-white/5 text-gray-400">
              {formatDifficulty(currentQuestion.difficulty)}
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
                "border-white/10 bg-black/20 text-gray-300 hover:border-questGreen/40 hover:bg-questGreen/5";
              if (selected && !checked) {
                optionStyle = "border-questGreen/60 bg-questGreen/10 text-white";
              }
              if (checked && isCorrectOption) {
                optionStyle = "border-questGreen/50 bg-questGreen/10 text-questGreen";
              }
              if (checked && selected && !isCorrectOption) {
                optionStyle = "border-questRed/50 bg-questRed/10 text-questRed";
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
                    {checked && isCorrectOption && <CheckCircle2 size={18} className="shrink-0" />}
                    {checked && selected && !isCorrectOption && (
                      <XCircle size={18} className="shrink-0" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {checked && !isCheckpoint && (
            <div
              className={`rounded-xl border p-4 mt-5 ${
                correct ? "border-questGreen/20 bg-questGreen/5" : "border-questRed/20 bg-questRed/5"
              }`}
            >
              <div className="flex items-start gap-2">
                {correct ? (
                  <CheckCircle2 size={18} className="text-questGreen shrink-0 mt-0.5" />
                ) : (
                  <CircleAlert size={18} className="text-questRed shrink-0 mt-0.5" />
                )}
                <div>
                  <p className={`font-semibold ${correct ? "text-questGreen" : "text-questRed"}`}>
                    {correct ? `Correct · +${getXpForQuestion(currentQuestion)} XP` : "Incorrect"}
                  </p>
                  {!correct && (
                    <p className="text-sm text-gray-300 mt-1">Correct answer: {correctOption}</p>
                  )}
                  <p className="text-sm text-gray-400 mt-2">{currentQuestion.explanation}</p>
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
                {isCheckpoint ? "Lock Answer" : "Check Answer"}
                <ArrowRight size={18} />
              </button>
            ) : (
              !isCheckpoint && (
                <button
                  type="button"
                  onClick={() => advance()}
                  className="button-primary inline-flex items-center gap-2"
                >
                  {questionIndex >= session.questions.length - 1 ? "Finish" : "Next Question"}
                  <ArrowRight size={18} />
                </button>
              )
            )}
          </div>
        </div>
      </div>
    );
  }

  // ---------- Topic detail ----------
  if (selectedTopic) {
    const rules = selectedTopic.rules || [];
    const examples = selectedTopic.originalExamples || selectedTopic.examples || [];
    const prerequisites = (selectedTopic.prerequisites || [])
      .map((id) => curriculum.find((topic) => topic.id === id))
      .filter(Boolean);
    const state = masteryRecord?.state || selectedTopic.status || "introduced";

    return (
      <div className="page-container">
        <button
          type="button"
          onClick={() => setSelectedTopicId(null)}
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors mb-5"
        >
          <ChevronLeft size={16} />
          All {level} topics
        </button>

        <div className="panel border border-questGreen/20 mb-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge border border-questGreen/20 bg-questGreen/10 text-questGreen">
                  {selectedTopic.cefrLevel}
                </span>
                <span className="badge border border-white/10 bg-white/5 text-gray-400">
                  {selectedTopic.category}
                </span>
                <span className={`badge border ${STATE_STYLES[state] || STATE_STYLES.introduced}`}>
                  {formatTag(state)}
                </span>
              </div>

              <h1 className="text-3xl font-bold text-white mt-3">
                {selectedTopic.titleGerman || selectedTopic.topic}
              </h1>
              <p className="text-gray-400 mt-1">{selectedTopic.titleEnglish}</p>
              <p className="text-gray-300 mt-4 max-w-3xl">{selectedTopic.summary}</p>
            </div>

            <div className="rounded-xl bg-black/20 border border-white/5 p-4 min-w-[200px]">
              <p className="text-xs text-gray-500">Your accuracy</p>
              <p className="text-3xl font-bold text-white mt-1">
                {masteryRecord ? `${masteryRecord.accuracy}%` : "–"}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {masteryRecord
                  ? `${masteryRecord.correct}/${masteryRecord.attempts} correct`
                  : "No attempts yet"}
              </p>
              {selectedTopic.examRelevance && (
                <p className="text-xs text-questGold mt-3">
                  Exam relevance: {selectedTopic.examRelevance}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)] gap-6">
          <div className="space-y-6">
            <section className="panel">
              <div className="flex items-center gap-2 mb-4">
                <ScrollText className="text-questGreen" size={20} />
                <h2 className="text-lg font-bold text-white">Rules</h2>
              </div>
              {rules.length === 0 ? (
                <p className="text-sm text-gray-400">No rules recorded for this topic.</p>
              ) : (
                <ol className="space-y-3">
                  {rules.map((rule, index) => (
                    <li key={index} className="flex gap-3">
                      <span className="rounded-full bg-questGreen/10 text-questGreen w-7 h-7 flex items-center justify-center text-sm font-bold shrink-0">
                        {index + 1}
                      </span>
                      <p className="text-gray-300 text-sm leading-relaxed">{rule}</p>
                    </li>
                  ))}
                </ol>
              )}
            </section>

            <section className="panel">
              <div className="flex items-center gap-2 mb-4">
                <BookMarked className="text-questBlue" size={20} />
                <h2 className="text-lg font-bold text-white">Examples</h2>
              </div>
              {examples.length === 0 ? (
                <p className="text-sm text-gray-400">No examples recorded for this topic.</p>
              ) : (
                <div className="space-y-3">
                  {examples.map((example, index) => {
                    const parts = getExampleParts(example);
                    return (
                      <div
                        key={index}
                        className="rounded-xl bg-black/20 border border-white/5 p-4"
                      >
                        <p className="text-white font-medium">{parts.german}</p>
                        {parts.english && (
                          <p className="text-sm text-gray-400 mt-1">{parts.english}</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>

          <div className="space-y-6">
            <section className="panel border border-questGreen/20">
              <div className="flex items-center gap-2 mb-3">
                <FlaskConical className="text-questGreen" size={20} />
                <h2 className="text-lg font-bold text-white">Practice</h2>
              </div>

              <p className="text-sm text-gray-400 mb-4">
                {topicQuestions.length} question{topicQuestions.length === 1 ? "" : "s"} available
                for this topic.
              </p>

              {topicQuestions.length === 0 ? (
                <div className="rounded-xl bg-black/20 border border-dashed border-white/10 p-4">
                  <p className="text-sm text-gray-400">
                    No practice questions exist for this topic yet. Study the rules and examples,
                    then train related skills in the Grammar Dungeon.
                  </p>
                  <Link to="/grammar" className="button-secondary inline-flex items-center gap-2 mt-4 text-sm">
                    Open Grammar Dungeon
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => startSession("practice", topicQuestions)}
                    className="button-primary inline-flex items-center justify-center gap-2"
                  >
                    <Target size={17} />
                    Start Focused Practice
                  </button>

                  <button
                    type="button"
                    onClick={() => startSession("checkpoint", topicQuestions)}
                    className="inline-flex items-center justify-center gap-2 py-3 rounded-xl font-semibold border border-questGold/40 text-questGold bg-questGold/5 hover:bg-questGold/10 transition-colors"
                  >
                    <Clock3 size={17} />
                    Timed Checkpoint ({CHECKPOINT_SECONDS}s)
                  </button>

                  <p className="text-xs text-gray-500">
                    Checkpoint: up to 8 random questions, {CHECKPOINT_PASS}% to pass, +50 XP on first pass.
                  </p>
                </div>
              )}
            </section>

            <section className="panel">
              <div className="flex items-center gap-2 mb-3">
                <Link2 className="text-questPurple" size={20} />
                <h2 className="text-lg font-bold text-white">Prerequisites</h2>
              </div>
              {prerequisites.length === 0 ? (
                <p className="text-sm text-gray-400">No prerequisites. Start here.</p>
              ) : (
                <div className="space-y-2">
                  {prerequisites.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => {
                        setLevel(topic.cefrLevel);
                        openTopic(topic.id);
                      }}
                      className="w-full text-left rounded-xl bg-black/20 border border-white/5 p-3 hover:border-questPurple/40 transition-colors"
                    >
                      <p className="text-sm font-semibold text-white">
                        {topic.titleEnglish || topic.topic}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">{topic.cefrLevel}</p>
                    </button>
                  ))}
                </div>
              )}
            </section>

            {(selectedTopic.mistakeTags || []).length > 0 && (
              <section className="panel">
                <h2 className="text-sm font-bold text-white mb-3">Tracked tags</h2>
                <div className="flex flex-wrap gap-2">
                  {selectedTopic.mistakeTags.map((tag) => (
                    <span
                      key={tag}
                      className="badge border border-white/10 bg-white/5 text-gray-400"
                    >
                      {formatTag(tag)}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ---------- Topic list ----------
  return (
    <div className="page-container">
      <div className="mb-8">
        <div className="flex items-center gap-2">
          <FlaskConical size={20} className="text-questGreen" />
          <p className="eyebrow text-questGreen">Curriculum Study</p>
        </div>
        <h1 className="page-title mt-2">Grammar Lab</h1>
        <p className="page-description max-w-3xl">
          Choose a level and a topic. Read the rules, study original examples,
          then run focused practice or a timed checkpoint.
        </p>
      </div>

      <div className="flex gap-2 mb-6">
        {LEVELS.map((item) => {
          const count = curriculum.filter((topic) => topic.cefrLevel === item).length;
          const active = item === level;
          return (
            <button
              key={item}
              type="button"
              onClick={() => selectLevel(item)}
              className={`px-5 py-2.5 rounded-xl font-semibold border transition-colors ${
                active
                  ? "border-questGreen/60 bg-questGreen/10 text-questGreen"
                  : "border-white/10 bg-black/20 text-gray-400 hover:text-white"
              }`}
            >
              {item} <span className="text-xs opacity-70">({count})</span>
            </button>
          );
        })}
      </div>

      {topicsForLevel.length === 0 ? (
        <div className="panel border border-white/5">
          <p className="text-gray-400">No topics found for {level}.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {topicsForLevel.map((topic) => {
            const record = getMasteryRecord(save, topic);
            const state = record?.state || topic.status || "introduced";
            const questionCount = getTopicQuestions(topic, allQuestions).length;

            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => openTopic(topic.id)}
                className="panel panel-hover text-left border border-white/5"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-xs text-gray-500">{topic.category}</span>
                  <span className={`badge border ${STATE_STYLES[state] || STATE_STYLES.introduced}`}>
                    {formatTag(state)}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-white mt-3">
                  {topic.titleGerman || topic.topic}
                </h2>
                <p className="text-sm text-gray-400 mt-1">{topic.titleEnglish}</p>

                <div className="flex items-center justify-between mt-5">
                  <span className="text-xs text-gray-500">
                    {questionCount} question{questionCount === 1 ? "" : "s"}
                  </span>
                  <span className="text-xs text-gray-400">
                    {record ? `${record.accuracy}% accuracy` : "Not started"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}