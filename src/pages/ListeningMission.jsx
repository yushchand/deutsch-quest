import { useContext, useMemo, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Headphones,
  Pause,
  Play,
  Radio,
  RotateCcw,
  ScrollText,
  Target,
  Trophy,
  Volume2,
  XCircle
} from "lucide-react";
import { GameContext } from "../context/GameContext";
import * as listeningData from "../data/listeningTasks";
import { isSpeechAvailable, speakGerman, stopSpeaking } from "../utils/speech";

const COMPLETION_XP = 40;
const PASS_MARK = 70;

function resolveTasks() {
  const candidates = [
    listeningData.listeningTasks,
    listeningData.tasks,
    listeningData.default
  ];

  for (const candidate of candidates) {
    if (Array.isArray(candidate) && candidate.length > 0) {
      return candidate;
    }
  }

  return [];
}

function getTitle(task) {
  return task.title || task.name || task.topic || "Listening Mission";
}

function getScript(task) {
  return task.scriptGerman || task.transcript || task.script || task.text || "";
}

function getQuestions(task) {
  return task.questions || [];
}

function getCorrectAnswer(question) {
  if (typeof question.correctAnswer === "number") {
    return question.options?.[question.correctAnswer] || "";
  }

  if (typeof question.correctAnswer === "string") {
    return question.correctAnswer;
  }

  if (typeof question.correctIndex === "number") {
    return question.options?.[question.correctIndex] || "";
  }

  return "";
}

function normalise(value) {
  return String(value || "").trim().toLowerCase();
}

function isCorrect(question, answer) {
  const correct = getCorrectAnswer(question);

  if (normalise(answer) === normalise(correct)) {
    return true;
  }

  return (question.acceptedAnswers || []).some(
    (accepted) => normalise(accepted) === normalise(answer)
  );
}

function getQuestionText(question) {
  return question.prompt || question.question || question.text || "";
}

function getQuestionTags(question, task) {
  if (Array.isArray(question.tags) && question.tags.length > 0) {
    return question.tags;
  }

  if (question.tag) return [question.tag];

  if (Array.isArray(task.tags) && task.tags.length > 0) {
    return task.tags;
  }

  return ["listening_detail"];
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
        // Ignore non-save JSON.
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
    // localStorage can be unavailable in some browsers.
  }
}

function updateMistakeTags(currentTags, records) {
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

export default function ListeningMission() {
  const game = useContext(GameContext);
  const { save } = game;

  const tasks = useMemo(() => resolveTasks(), []);
  const [selectedId, setSelectedId] = useState(tasks[0]?.id || "");
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const [showTranscript, setShowTranscript] = useState(false);
  const [playCount, setPlayCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const selectedTask =
    tasks.find((task) => task.id === selectedId) || tasks[0];

  if (!selectedTask) {
    return (
      <div className="page-container">
        <div className="panel">
          <h1 className="page-title">Listening Mission</h1>
          <p className="page-description mt-2">
            No listening tasks were found. Check that{" "}
            <code className="text-questBlue">src/data/listeningTasks.js</code>{" "}
            exports an array called{" "}
            <code className="text-questBlue">listeningTasks</code>.
          </p>
        </div>
      </div>
    );
  }

  const questions = getQuestions(selectedTask);
  const completedQuests = save.completedQuests || [];
  const questId = `listening-${selectedTask.id}`;
  const alreadyCompleted = completedQuests.includes(questId);
  const speechSupported = isSpeechAvailable();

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

  function selectTask(id) {
    stopSpeaking();
    setSelectedId(id);
    setAnswers({});
    setSubmitted(false);
    setResult(null);
    setShowTranscript(false);
    setPlayCount(0);
    setIsPlaying(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function playAudio() {
    if (!speechSupported) {
      setShowTranscript(true);
      return;
    }

    stopSpeaking();
    setIsPlaying(true);
    setPlayCount((current) => current + 1);

    speakGerman(getScript(selectedTask));

    const estimatedMs = Math.max(4000, getScript(selectedTask).length * 65);
    window.setTimeout(() => {
      setIsPlaying(false);
    }, estimatedMs);
  }

  function stopAudio() {
    stopSpeaking();
    setIsPlaying(false);
  }

  function chooseAnswer(questionId, answer) {
    if (submitted) return;

    setAnswers((current) => ({
      ...current,
      [questionId]: answer
    }));
  }

  function submitMission() {
    if (questions.length === 0) {
      window.alert("This listening task has no questions.");
      return;
    }

    const unanswered = questions.filter(
      (question, index) => !answers[question.id || `q-${index}`]
    );

    if (unanswered.length > 0) {
      const confirmSubmit = window.confirm(
        `You still have ${unanswered.length} unanswered question${
          unanswered.length === 1 ? "" : "s"
        }. Submit anyway?`
      );

      if (!confirmSubmit) return;
    }

    const records = questions.map((question, index) => {
      const questionId = question.id || `q-${index}`;
      const selected = answers[questionId] || "";
      const correct = isCorrect(question, selected);

      return {
        question,
        questionId,
        selected,
        correct,
        correctAnswer: getCorrectAnswer(question),
        tags: getQuestionTags(question, selectedTask)
      };
    });

    const correctCount = records.filter((record) => record.correct).length;
    const percentage = Math.round((correctCount / questions.length) * 100);
    const passed = percentage >= PASS_MARK;
    const xpEarned = passed && !alreadyCompleted ? COMPLETION_XP : 0;

    const attempt = {
      id: `${selectedTask.id}-${Date.now()}`,
      taskId: selectedTask.id,
      title: getTitle(selectedTask),
      score: percentage,
      correct: correctCount,
      total: questions.length,
      passed,
      playCount,
      date: new Date().toISOString()
    };

    const nextSave = {
      ...save,
      xp: (save.xp || 0) + xpEarned,
      completedQuests:
        passed && !alreadyCompleted
          ? [...completedQuests, questId]
          : completedQuests,
      listeningAttempts: [...(save.listeningAttempts || []), attempt],
      mistakeTags: updateMistakeTags(save.mistakeTags, records)
    };

    commitSave(nextSave);

    setResult({
      percentage,
      passed,
      correctCount,
      total: questions.length,
      xpEarned,
      records,
      wrongTags: [
        ...new Set(
          records
            .filter((record) => !record.correct)
            .flatMap((record) => record.tags)
        )
      ]
    });

    setSubmitted(true);
    setShowTranscript(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function retryMission() {
    setAnswers({});
    setSubmitted(false);
    setResult(null);
    setShowTranscript(false);
    setPlayCount(0);
    stopAudio();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openNextTask() {
    const currentIndex = tasks.findIndex((task) => task.id === selectedTask.id);
    const nextIndex = (currentIndex + 1) % tasks.length;
    selectTask(tasks[nextIndex].id);
  }

  return (
    <div className="page-container">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-8">
        <div>
          <div className="flex items-center gap-2">
            <Headphones size={20} className="text-cyan-400" />
            <p className="eyebrow text-cyan-400">Listening Practice</p>
          </div>

          <h1 className="page-title mt-2">Listening Mission</h1>

          <p className="page-description max-w-3xl">
            Listen to short B2-style German audio generated by your browser,
            answer exam-style questions and review the transcript after
            submitting.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="badge border border-cyan-400/20 bg-cyan-400/10 text-cyan-400">
            Pass mark: {PASS_MARK}%
          </span>

          <span className="badge border border-questGold/20 bg-questGold/10 text-questGold">
            +{COMPLETION_XP} XP first pass
          </span>
        </div>
      </div>

      {/* Task selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {tasks.map((task, index) => {
          const active = task.id === selectedTask.id;
          const complete = completedQuests.includes(`listening-${task.id}`);

          return (
            <button
              key={task.id}
              type="button"
              onClick={() => selectTask(task.id)}
              className={`panel panel-hover text-left border ${
                active ? "border-cyan-400/60" : "border-white/5"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-xs font-semibold text-gray-500">
                  MISSION {index + 1}
                </span>

                {complete && (
                  <CheckCircle2 size={18} className="text-questGreen" />
                )}
              </div>

              <h2 className="font-bold text-white mt-3">{getTitle(task)}</h2>

              <p className="text-sm text-gray-400 mt-2">
                {task.topic || "Listening comprehension"}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                <span className="badge border border-cyan-400/20 bg-cyan-400/10 text-cyan-400">
                  {task.level || task.cefrLevel || "B2"}
                </span>

                <span className="badge border border-white/10 bg-white/5 text-gray-400">
                  {getQuestions(task).length} questions
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Result */}
      {submitted && result && (
        <section
          className={`panel border mb-8 ${
            result.passed ? "border-questGreen/40" : "border-questRed/40"
          }`}
        >
          <div className="flex flex-col gap-5 md:flex-row md:items-start">
            <div
              className={`rounded-2xl p-4 w-fit ${
                result.passed
                  ? "bg-questGreen/10 text-questGreen"
                  : "bg-questRed/10 text-questRed"
              }`}
            >
              {result.passed ? <Trophy size={34} /> : <Target size={34} />}
            </div>

            <div className="flex-1">
              <p className={`eyebrow ${result.passed ? "text-questGreen" : "text-questRed"}`}>
                {result.passed ? "Mission Cleared" : "Mission Not Cleared"}
              </p>

              <h2 className="text-3xl font-bold text-white mt-1">
                {result.percentage}%
              </h2>

              <p className="text-gray-400 mt-2">
                {result.correctCount} of {result.total} correct · listened{" "}
                {playCount} time{playCount === 1 ? "" : "s"}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                <span className="badge border border-questGold/20 bg-questGold/10 text-questGold">
                  +{result.xpEarned} XP
                </span>

                {result.passed && alreadyCompleted && (
                  <span className="badge border border-white/10 bg-white/5 text-gray-400">
                    Completion XP already claimed
                  </span>
                )}
              </div>

              {result.wrongTags.length > 0 && (
                <div className="mt-5">
                  <p className="text-sm font-semibold text-questRed">
                    Weakness detected
                  </p>

                  <div className="flex flex-wrap gap-2 mt-2">
                    {result.wrongTags.map((tag) => (
                      <span
                        key={tag}
                        className="badge border border-questRed/20 bg-questRed/10 text-questRed"
                      >
                        {formatTag(tag)}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3 mt-6">
                <button
                  type="button"
                  onClick={retryMission}
                  className="button-secondary inline-flex items-center gap-2"
                >
                  <RotateCcw size={17} />
                  Retry Mission
                </button>

                <button
                  type="button"
                  onClick={openNextTask}
                  className="button-primary inline-flex items-center gap-2"
                >
                  Next Mission
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)] gap-6">
        <main className="space-y-6">
          {/* Audio card */}
          <section className="panel border border-cyan-400/20">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="eyebrow text-cyan-400">
                  {selectedTask.topic || "B2 Listening"}
                </p>

                <h2 className="text-2xl font-bold text-white mt-1">
                  {getTitle(selectedTask)}
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="badge border border-cyan-400/20 bg-cyan-400/10 text-cyan-400">
                  {selectedTask.level || selectedTask.cefrLevel || "B2"}
                </span>

                {alreadyCompleted && (
                  <span className="badge border border-questGreen/20 bg-questGreen/10 text-questGreen">
                    Completed
                  </span>
                )}
              </div>
            </div>

            <div className="rounded-2xl bg-black/20 border border-white/5 p-6 mt-6 text-center">
              <Radio size={44} className="text-cyan-400 mx-auto" />

              <p className="text-white font-semibold mt-4">
                Listen first, then answer the questions.
              </p>

              <p className="text-sm text-gray-400 mt-1">
                Use headphones if possible. The transcript appears after
                submission, or immediately if speech synthesis is unavailable.
              </p>

              {!speechSupported && (
                <div className="rounded-xl border border-questGold/30 bg-questGold/10 p-3 mt-4 text-sm text-questGold">
                  Browser speech is unavailable, so use the transcript as your
                  listening-script fallback.
                </div>
              )}

              <div className="flex flex-wrap justify-center gap-3 mt-6">
                <button
                  type="button"
                  onClick={playAudio}
                  disabled={isPlaying}
                  className="button-primary inline-flex items-center gap-2 disabled:opacity-50"
                >
                  <Play size={18} />
                  {playCount === 0 ? "Play Audio" : "Play Again"}
                </button>

                <button
                  type="button"
                  onClick={stopAudio}
                  className="button-secondary inline-flex items-center gap-2"
                >
                  <Pause size={17} />
                  Stop
                </button>

                <button
                  type="button"
                  onClick={() => setShowTranscript((current) => !current)}
                  className="button-secondary inline-flex items-center gap-2"
                >
                  <ScrollText size={17} />
                  {showTranscript ? "Hide Transcript" : "Show Transcript"}
                </button>
              </div>

              <p className="text-xs text-gray-500 mt-4">
                Plays: {playCount}
              </p>
            </div>
          </section>

          {/* Transcript */}
          {showTranscript && (
            <section className="panel">
              <div className="flex items-center gap-2 mb-4">
                <ScrollText size={20} className="text-cyan-400" />
                <h2 className="text-lg font-bold text-white">Transcript</h2>
              </div>

              <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                {getScript(selectedTask)}
              </p>
            </section>
          )}

          {/* Questions */}
          <section className="panel">
            <div className="flex items-center gap-2 mb-5">
              <CircleAlert size={20} className="text-questGold" />
              <h2 className="text-lg font-bold text-white">Questions</h2>
            </div>

            {questions.length === 0 ? (
              <p className="text-sm text-gray-400">
                This task has no questions yet.
              </p>
            ) : (
              <div className="space-y-5">
                {questions.map((question, index) => {
                  const questionId = question.id || `q-${index}`;
                  const selected = answers[questionId] || "";
                  const correctAnswer = getCorrectAnswer(question);
                  const answeredCorrectly = submitted && isCorrect(question, selected);

                  return (
                    <div
                      key={questionId}
                      className={`rounded-2xl border p-4 ${
                        submitted
                          ? answeredCorrectly
                            ? "border-questGreen/25 bg-questGreen/5"
                            : "border-questRed/25 bg-questRed/5"
                          : "border-white/5 bg-black/20"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="rounded-full bg-cyan-400/10 text-cyan-400 w-8 h-8 flex items-center justify-center font-bold text-sm shrink-0">
                          {index + 1}
                        </span>

                        <div className="flex-1">
                          <p className="font-semibold text-white">
                            {getQuestionText(question)}
                          </p>

                          <div className="grid grid-cols-1 gap-2 mt-4">
                            {(question.options || []).map((option) => {
                              let optionStyle =
                                "border-white/10 bg-black/20 text-gray-300 hover:border-cyan-400/40";

                              if (selected === option && !submitted) {
                                optionStyle =
                                  "border-cyan-400/60 bg-cyan-400/10 text-white";
                              }

                              if (submitted && option === correctAnswer) {
                                optionStyle =
                                  "border-questGreen/50 bg-questGreen/10 text-questGreen";
                              }

                              if (
                                submitted &&
                                selected === option &&
                                option !== correctAnswer
                              ) {
                                optionStyle =
                                  "border-questRed/50 bg-questRed/10 text-questRed";
                              }

                              return (
                                <button
                                  key={option}
                                  type="button"
                                  disabled={submitted}
                                  onClick={() => chooseAnswer(questionId, option)}
                                  className={`option-button text-left border ${optionStyle}`}
                                >
                                  <span className="flex items-center justify-between gap-3">
                                    <span>{option}</span>

                                    {submitted && option === correctAnswer && (
                                      <CheckCircle2 size={18} className="shrink-0" />
                                    )}

                                    {submitted &&
                                      selected === option &&
                                      option !== correctAnswer && (
                                        <XCircle size={18} className="shrink-0" />
                                      )}
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          {submitted && (
                            <div className="mt-4">
                              {!answeredCorrectly && (
                                <p className="text-sm text-questGreen">
                                  Correct answer: {correctAnswer}
                                </p>
                              )}

                              <p className="text-sm text-gray-400 mt-2">
                                {question.explanation ||
                                  "Review the transcript and listen again to locate the answer."}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {!submitted && questions.length > 0 && (
              <button
                type="button"
                onClick={submitMission}
                className="button-primary w-full mt-6 inline-flex items-center justify-center gap-2"
              >
                <CheckCircle2 size={18} />
                Submit Mission
              </button>
            )}
          </section>
        </main>

        <aside className="space-y-6">
          <section className="panel">
            <div className="flex items-center gap-2 mb-4">
              <Volume2 size={20} className="text-cyan-400" />
              <h2 className="text-lg font-bold text-white">How to Train</h2>
            </div>

            <ol className="space-y-3">
              {[
                "First listen without reading the transcript.",
                "Answer what you can from memory.",
                "Listen a second time and check details.",
                "Submit, then read the transcript and explanations.",
                "Repeat the mission if you missed the main idea or detail."
              ].map((tip, index) => (
                <li key={tip} className="flex gap-3">
                  <span className="rounded-full bg-cyan-400/10 text-cyan-400 w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">
                    {index + 1}
                  </span>
                  <p className="text-sm text-gray-400">{tip}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="panel">
            <h2 className="font-bold text-white mb-3">Mission Stats</h2>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Questions</span>
                <span className="text-white font-semibold">{questions.length}</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Answered</span>
                <span className="text-white font-semibold">
                  {Object.keys(answers).length}/{questions.length}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Plays</span>
                <span className="text-white font-semibold">{playCount}</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Status</span>
                <span className={alreadyCompleted ? "text-questGreen" : "text-gray-400"}>
                  {alreadyCompleted ? "Completed" : "Not completed"}
                </span>
              </div>
            </div>
          </section>

          {Array.isArray(selectedTask.tags) && selectedTask.tags.length > 0 && (
            <section className="panel">
              <h2 className="font-bold text-white mb-3">Tracked Skills</h2>

              <div className="flex flex-wrap gap-2">
                {selectedTask.tags.map((tag) => (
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
        </aside>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8">
        <button
          type="button"
          onClick={() => {
            const currentIndex = tasks.findIndex(
              (task) => task.id === selectedTask.id
            );
            const previousIndex = (currentIndex - 1 + tasks.length) % tasks.length;
            selectTask(tasks[previousIndex].id);
          }}
          className="button-secondary inline-flex items-center gap-2"
        >
          <ChevronLeft size={17} />
          Previous
        </button>

        <button
          type="button"
          onClick={openNextTask}
          className="button-secondary inline-flex items-center gap-2"
        >
          Next
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  );
}