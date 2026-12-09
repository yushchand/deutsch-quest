import { useContext, useMemo, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  XCircle
} from "lucide-react";
import { GameContext } from "../context/GameContext";
import { readingTexts } from "../data/readingTexts";

const PASS_MARK = 70;

function getTextContent(reading) {
  return reading.textGerman || reading.text || reading.content || "";
}

function getContext(reading) {
  return reading.contextEnglish || reading.context || reading.englishContext || "";
}

function getReward(reading) {
  return reading.xpReward || reading.reward || 50;
}

function getUnlockedVocabulary(reading) {
  return (
    reading.unlockedVocabulary ||
    reading.vocabularyUnlocked ||
    reading.vocabulary ||
    []
  );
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

  return (
    String(selectedAnswer || "").trim().toLowerCase() ===
    String(correctOption || "").trim().toLowerCase()
  );
}

function formatTag(tag = "") {
  return tag
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatDifficulty(difficulty = "medium") {
  return difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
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
        // Ignore localStorage entries that are not JSON.
      }
    }
  } catch {
    return null;
  }

  return null;
}

function saveFallback(nextSave, currentSave) {
  try {
    const existingKey = findStorageKey(currentSave);
    const key = existingKey || "deutsch-quest-save";

    localStorage.setItem(key, JSON.stringify(nextSave));
  } catch {
    // The context normally handles saving. This fallback can fail safely
    // when localStorage is blocked by the browser.
  }
}

function updateMistakeRecords(currentTags, questions, answers) {
  const nextTags = { ...(currentTags || {}) };
  const practisedAt = new Date().toISOString();

  questions.forEach((question) => {
    const correct = isCorrectAnswer(question, answers[question.id]);
    const questionTags =
      question.tags ||
      (question.tag ? [question.tag] : [question.type || "reading"]);

    questionTags.forEach((tag) => {
      const oldRecord = nextTags[tag] || {};
      const attempts = (oldRecord.attempts || 0) + 1;
      const correctCount = (oldRecord.correct || 0) + (correct ? 1 : 0);
      const incorrectCount =
        (oldRecord.incorrect || 0) + (correct ? 0 : 1);
      const previousStreak = oldRecord.currentStreak || 0;

      let masteryState = "introduced";

      if (attempts >= 30 && correctCount / attempts >= 0.9) {
        masteryState = "mastered";
      } else if (attempts >= 20 && correctCount / attempts >= 0.75) {
        masteryState = "competent";
      } else if (attempts >= 5) {
        masteryState = "practising";
      }

      nextTags[tag] = {
        ...oldRecord,
        attempts,
        correct: correctCount,
        incorrect: incorrectCount,
        recentAccuracy: Math.round((correctCount / attempts) * 100),
        lastPractised: practisedAt,
        currentStreak: correct ? previousStreak + 1 : 0,
        masteryState
      };
    });
  });

  return nextTags;
}

function getRecommendation(wrongTags) {
  if (wrongTags.includes("reading_main_idea")) {
    return "Practise identifying the author’s central claim before focusing on details.";
  }

  if (wrongTags.includes("reading_detail")) {
    return "Return to the text and underline names, numbers, causes and consequences.";
  }

  if (wrongTags.includes("author_opinion")) {
    return "Look for opinion signals such as meines Erachtens, allerdings and dennoch.";
  }

  if (wrongTags.includes("vocab_context")) {
    return "Open Vocabulary and practise deriving meaning from the surrounding sentence.";
  }

  if (wrongTags.includes("inference")) {
    return "Separate what the text states directly from what can logically be concluded.";
  }

  return "Continue with the next B2 reading quest.";
}

export default function ReadingArena() {
  const game = useContext(GameContext);
  const { save } = game;

  const [selectedId, setSelectedId] = useState(readingTexts[0]?.id || "");
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(true);
  const [result, setResult] = useState(null);

  const selectedReading = useMemo(
    () =>
      readingTexts.find((reading) => reading.id === selectedId) ||
      readingTexts[0],
    [selectedId]
  );

  if (!selectedReading) {
    return (
      <div className="page-container">
        <div className="panel">
          <h1 className="page-title">Reading Arena</h1>
          <p className="page-description mt-2">
            No reading quests were found.
          </p>
        </div>
      </div>
    );
  }

  const questions = selectedReading.questions || [];
  const answeredCount = questions.filter(
    (question) => answers[question.id] !== undefined
  ).length;

  const completedQuests = save.completedQuests || [];
  const alreadyCompleted = completedQuests.includes(selectedReading.id);

  function commitSave(nextSave) {
    /*
     * The first available context updater is used. The localStorage
     * fallback keeps this page compatible with the version 1 save system.
     */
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

  function selectReading(id) {
    setSelectedId(id);
    setAnswers({});
    setSubmitted(false);
    setResult(null);
    setShowTranscript(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function selectAnswer(questionId, option) {
    if (submitted) return;

    setAnswers((current) => ({
      ...current,
      [questionId]: option
    }));
  }

  function submitQuest() {
    if (answeredCount !== questions.length) {
      window.alert("Please answer every question before submitting.");
      return;
    }

    const correctQuestions = questions.filter((question) =>
      isCorrectAnswer(question, answers[question.id])
    );

    const correctCount = correctQuestions.length;
    const percentage = questions.length
      ? Math.round((correctCount / questions.length) * 100)
      : 0;
    const passed = percentage >= PASS_MARK;

    const questionXp = correctQuestions.reduce((total, question) => {
      return total + (question.xp || 0);
    }, 0);

    /*
     * Correct-answer XP is awarded on each attempt.
     * The 50 XP completion bonus is awarded only on the first passing attempt.
     */
    const completionBonus =
      passed && !alreadyCompleted ? getReward(selectedReading) : 0;
    const xpEarned = questionXp + completionBonus;

    const wrongQuestions = questions.filter(
      (question) => !isCorrectAnswer(question, answers[question.id])
    );

    const wrongTags = [
      ...new Set(
        wrongQuestions.flatMap((question) =>
          question.tags ||
          (question.tag ? [question.tag] : [question.type || "reading"])
        )
      )
    ];

    const nextCompletedQuests =
      passed && !alreadyCompleted
        ? [...completedQuests, selectedReading.id]
        : completedQuests;

    const nextSave = {
      ...save,
      xp: (save.xp || 0) + xpEarned,
      completedQuests: nextCompletedQuests,
      mistakeTags: updateMistakeRecords(
        save.mistakeTags,
        questions,
        answers
      )
    };

    commitSave(nextSave);

    setResult({
      correctCount,
      total: questions.length,
      percentage,
      passed,
      questionXp,
      completionBonus,
      xpEarned,
      wrongTags,
      recommendation: getRecommendation(wrongTags)
    });

    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function retryQuest() {
    setAnswers({});
    setSubmitted(false);
    setResult(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openNextQuest() {
    const currentIndex = readingTexts.findIndex(
      (reading) => reading.id === selectedReading.id
    );
    const nextIndex = (currentIndex + 1) % readingTexts.length;

    selectReading(readingTexts[nextIndex].id);
  }

  const textContent = getTextContent(selectedReading);
  const glossary = selectedReading.glossary || [];
  const unlockedVocabulary = getUnlockedVocabulary(selectedReading);

  return (
    <div className="page-container">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-8">
        <div>
          <div className="flex items-center gap-2">
            <BookOpen size={20} className="text-questBlue" />
            <p className="eyebrow text-questBlue">B2 Reading Demo</p>
          </div>

          <h1 className="page-title mt-2">Reading Arena</h1>

          <p className="page-description max-w-3xl">
            Read challenging German texts, answer five questions and
            study the explanations after submitting.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="badge border border-questBlue/20 bg-questBlue/10 text-questBlue">
            Pass mark: {PASS_MARK}%
          </span>

          <span className="badge border border-questGold/20 bg-questGold/10 text-questGold">
            +{getReward(selectedReading)} completion XP
          </span>
        </div>
      </div>

      {/* Quest selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {readingTexts.map((reading, index) => {
          const active = reading.id === selectedReading.id;
          const complete = completedQuests.includes(reading.id);

          return (
            <button
              key={reading.id}
              type="button"
              onClick={() => selectReading(reading.id)}
              className={`panel panel-hover text-left border ${
                active
                  ? "border-questBlue/60 shadow-glowBlue"
                  : "border-white/5"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-xs font-semibold text-gray-500">
                  QUEST {index + 1}
                </span>

                {complete && (
                  <CheckCircle2 size={18} className="text-questGreen" />
                )}
              </div>

              <h2 className="font-bold text-white mt-3">{reading.title}</h2>

              <p className="text-sm text-gray-400 mt-2">
                {reading.topic}
              </p>

              <div className="flex items-center gap-2 mt-4">
                <span className="badge bg-questBlue/10 text-questBlue border border-questBlue/20">
                  {reading.level || "B2"}
                </span>

                <span className="badge bg-white/5 text-gray-400 border border-white/10">
                  {formatDifficulty(reading.difficulty)}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Result */}
      {submitted && result && (
        <div
          className={`panel border mb-8 ${
            result.passed
              ? "border-questGreen/40"
              : "border-questRed/40"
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
              {result.passed ? (
                <Trophy size={34} />
              ) : (
                <Target size={34} />
              )}
            </div>

            <div className="flex-1">
              <p
                className={`eyebrow ${
                  result.passed ? "text-questGreen" : "text-questRed"
                }`}
              >
                {result.passed ? "Quest Passed" : "More Training Needed"}
              </p>

              <h2 className="text-3xl font-bold text-white mt-1">
                {result.percentage}%
              </h2>

              <p className="text-gray-400 mt-2">
                {result.correctCount} of {result.total} answers correct.
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                <span className="badge border border-questGold/20 bg-questGold/10 text-questGold">
                  +{result.xpEarned} XP
                </span>

                <span className="badge border border-white/10 bg-white/5 text-gray-300">
                  Question XP: {result.questionXp}
                </span>

                {result.completionBonus > 0 && (
                  <span className="badge border border-questGreen/20 bg-questGreen/10 text-questGreen">
                    Completion bonus: +{result.completionBonus}
                  </span>
                )}

                {result.passed && alreadyCompleted && (
                  <span className="badge border border-white/10 bg-white/5 text-gray-400">
                    Completion bonus already claimed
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

              <div className="rounded-xl bg-black/20 border border-white/5 p-4 mt-5">
                <p className="text-sm font-semibold text-white">
                  Recommended next practice
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  {result.recommendation}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 mt-5">
                <button
                  type="button"
                  onClick={retryQuest}
                  className="button-secondary inline-flex items-center gap-2"
                >
                  <RotateCcw size={17} />
                  Retry Quest
                </button>

                <button
                  type="button"
                  onClick={openNextQuest}
                  className="button-primary inline-flex items-center gap-2"
                >
                  Next Reading
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reading header */}
      <div className="panel border border-questBlue/20 mb-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="eyebrow text-questBlue">
              {selectedReading.topic}
            </p>

            <h2 className="text-2xl font-bold text-white mt-1">
              {selectedReading.title}
            </h2>

            {getContext(selectedReading) && (
              <p className="text-sm text-gray-400 mt-3 max-w-3xl">
                <strong className="text-gray-300">Context:</strong>{" "}
                {getContext(selectedReading)}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="badge border border-questBlue/20 bg-questBlue/10 text-questBlue">
              {selectedReading.level || "B2"}
            </span>

            <span className="badge border border-white/10 bg-white/5 text-gray-400">
              {formatDifficulty(selectedReading.difficulty)}
            </span>

            {alreadyCompleted && (
              <span className="badge border border-questGreen/20 bg-questGreen/10 text-questGreen">
                Completed
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)] gap-6 mb-8">
        {/* German text */}
        <article className="panel">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div>
              <p className="eyebrow text-questBlue">German Text</p>
              <h2 className="text-lg font-bold text-white mt-1">
                Read carefully
              </h2>
            </div>

            <button
              type="button"
              className="button-secondary text-sm"
              onClick={() => setShowTranscript((current) => !current)}
            >
              {showTranscript ? "Hide Text" : "Show Text"}
            </button>
          </div>

          {showTranscript ? (
            <div className="prose-german whitespace-pre-line">
              {textContent}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-white/10 bg-black/20 p-8 text-center">
              <BookOpen
                size={30}
                className="text-gray-600 mx-auto mb-3"
              />
              <p className="text-sm text-gray-400">
                The text is hidden. Show it again whenever you need it.
              </p>
            </div>
          )}
        </article>

        {/* Glossary */}
        <aside className="panel">
          <p className="eyebrow text-questPurple">Glossary</p>
          <h2 className="text-lg font-bold text-white mt-1 mb-4">
            Difficult vocabulary
          </h2>

          {glossary.length === 0 ? (
            <p className="text-sm text-gray-400">
              No glossary is available for this quest.
            </p>
          ) : (
            <div className="space-y-3">
              {glossary.map((entry, index) => {
                const word =
                  entry.word || entry.term || entry.german || "";
                const meaning =
                  entry.meaning ||
                  entry.definition ||
                  entry.english ||
                  "";

                return (
                  <div
                    key={`${word}-${index}`}
                    className="rounded-xl bg-black/20 border border-white/5 p-3"
                  >
                    <p className="font-semibold text-questPurple">
                      {word}
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      {meaning}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </aside>
      </div>

      {/* Questions */}
      <section>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-4">
          <div>
            <p className="eyebrow text-questGreen">Comprehension Check</p>
            <h2 className="text-2xl font-bold text-white mt-1">
              Answer all questions
            </h2>
          </div>

          <span className="text-sm text-gray-400">
            {answeredCount}/{questions.length} answered
          </span>
        </div>

        <div className="space-y-5">
          {questions.map((question, questionIndex) => {
            const selectedAnswer = answers[question.id];
            const correctOption = getCorrectOption(question);
            const correct = isCorrectAnswer(
              question,
              selectedAnswer
            );

            return (
              <div
                key={question.id}
                className={`panel border ${
                  submitted
                    ? correct
                      ? "border-questGreen/30"
                      : "border-questRed/30"
                    : "border-white/5"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-questBlue/10 text-questBlue w-8 h-8 flex items-center justify-center font-bold shrink-0">
                    {questionIndex + 1}
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-xs uppercase tracking-wide text-gray-500">
                        {formatTag(question.type || "reading")}
                      </span>

                      {question.difficulty && (
                        <span className="text-xs text-gray-600">
                          · {formatDifficulty(question.difficulty)}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-semibold text-white">
                      {question.prompt || question.question}
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 mt-5">
                  {(question.options || []).map((option) => {
                    const selected = selectedAnswer === option;
                    const isCorrectOption = option === correctOption;

                    let optionStyle =
                      "border-white/10 bg-black/20 text-gray-300 hover:border-questBlue/40 hover:bg-questBlue/5";

                    if (selected && !submitted) {
                      optionStyle =
                        "border-questBlue/60 bg-questBlue/10 text-white";
                    }

                    if (submitted && isCorrectOption) {
                      optionStyle =
                        "border-questGreen/50 bg-questGreen/10 text-questGreen";
                    }

                    if (submitted && selected && !isCorrectOption) {
                      optionStyle =
                        "border-questRed/50 bg-questRed/10 text-questRed";
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          selectAnswer(question.id, option)
                        }
                        className={`option-button text-left border ${optionStyle}`}
                      >
                        <span className="flex items-center justify-between gap-3">
                          <span>{option}</span>

                          {submitted && isCorrectOption && (
                            <CheckCircle2
                              size={18}
                              className="shrink-0"
                            />
                          )}

                          {submitted &&
                            selected &&
                            !isCorrectOption && (
                              <XCircle
                                size={18}
                                className="shrink-0"
                              />
                            )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div
                    className={`rounded-xl border p-4 mt-4 ${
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
                            correct
                              ? "text-questGreen"
                              : "text-questRed"
                          }`}
                        >
                          {correct ? "Correct" : "Incorrect"}
                        </p>

                        {!correct && (
                          <p className="text-sm text-gray-300 mt-1">
                            Correct answer: {correctOption}
                          </p>
                        )}

                        <p className="text-sm text-gray-400 mt-2">
                          {question.explanation}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!submitted && (
          <div className="panel border border-questBlue/20 mt-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-white">
                  Ready to submit?
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  You answered {answeredCount} of {questions.length} questions.
                </p>
              </div>

              <button
                type="button"
                onClick={submitQuest}
                disabled={answeredCount !== questions.length}
                className="button-primary inline-flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Sparkles size={18} />
                Submit Quest
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Unlocked vocabulary */}
      {submitted && unlockedVocabulary.length > 0 && (
        <section className="panel border border-questPurple/20 mt-6">
          <p className="eyebrow text-questPurple">
            Vocabulary Unlocked
          </p>

          <h2 className="text-xl font-bold text-white mt-1">
            Words from this reading
          </h2>

          <div className="flex flex-wrap gap-2 mt-4">
            {unlockedVocabulary.map((entry, index) => {
              const label =
                typeof entry === "string"
                  ? entry
                  : entry.word || entry.term || entry.german || `Word ${index + 1}`;

              return (
                <span
                  key={`${label}-${index}`}
                  className="badge border border-questPurple/20 bg-questPurple/10 text-questPurple"
                >
                  {label}
                </span>
              );
            })}
          </div>
        </section>
      )}

      {/* Previous and next */}
      <div className="flex items-center justify-between mt-8">
        <button
          type="button"
          onClick={() => {
            const index = readingTexts.findIndex(
              (reading) => reading.id === selectedReading.id
            );
            const previousIndex =
              (index - 1 + readingTexts.length) % readingTexts.length;

            selectReading(readingTexts[previousIndex].id);
          }}
          className="button-secondary inline-flex items-center gap-2"
        >
          <ChevronLeft size={17} />
          Previous
        </button>

        <button
          type="button"
          onClick={openNextQuest}
          className="button-secondary inline-flex items-center gap-2"
        >
          Next
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  );
}