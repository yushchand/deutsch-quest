import { useContext, useMemo, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  Volume2,
  XCircle
} from "lucide-react";
import { GameContext } from "../context/GameContext";
import * as vocabData from "../data/vocabulary";
import { speakGerman } from "../utils/speech";

const MASTERY_BONUS_THRESHOLD = 10;
const MASTERY_BONUS_XP = 30;

function resolveVocabulary() {
  const candidates = [
    vocabData.vocabulary,
    vocabData.vocabularyWords,
    vocabData.words,
    vocabData.default
  ];

  for (const candidate of candidates) {
    if (Array.isArray(candidate) && candidate.length > 0) {
      return candidate;
    }
  }

  return [];
}

function getTopics(words) {
  const seen = new Set();
  const topics = [];

  words.forEach((word) => {
    const topic = word.topic || word.category || "General";
    if (!seen.has(topic)) {
      seen.add(topic);
      topics.push(topic);
    }
  });

  return topics;
}

function getWord(entry) {
  return entry.word || entry.german || entry.term || "";
}

function getTranslation(entry) {
  return entry.translation || entry.english || entry.meaning || "";
}

function getExample(entry) {
  return entry.example || entry.exampleSentence || entry.sentence || "";
}

function getExampleTranslation(entry) {
  return (
    entry.exampleTranslation ||
    entry.exampleEnglish ||
    entry.sentenceTranslation ||
    ""
  );
}

function getLevel(entry) {
  return entry.level || entry.cefr || entry.cefrLevel || "B2";
}

function getPartOfSpeech(entry) {
  return entry.partOfSpeech || entry.pos || entry.type || "";
}

function getGender(entry) {
  return entry.gender || entry.artikel || "";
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
        // Not a save entry.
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

// Flash-card session modes
const MODES = ["study", "quiz"];

export default function Vocabulary() {
  const game = useContext(GameContext);
  const { save } = game;

  const allWords = useMemo(() => resolveVocabulary(), []);
  const topics = useMemo(() => getTopics(allWords), [allWords]);

  const [selectedTopic, setSelectedTopic] = useState("All");
  const [mode, setMode] = useState("study");
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [quizInput, setQuizInput] = useState("");
  const [quizChecked, setQuizChecked] = useState(false);
  const [quizCorrect, setQuizCorrect] = useState(false);
  const [sessionRecords, setSessionRecords] = useState([]);
  const [showSummary, setShowSummary] = useState(false);

  const masteredWords = save.masteredWords || [];

  const filteredWords = useMemo(() => {
    if (selectedTopic === "All") return allWords;
    return allWords.filter(
      (word) => (word.topic || word.category || "General") === selectedTopic
    );
  }, [allWords, selectedTopic]);

  const currentWord = filteredWords[cardIndex] || null;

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

  function changeTopic(topic) {
    setSelectedTopic(topic);
    setCardIndex(0);
    setFlipped(false);
    setQuizInput("");
    setQuizChecked(false);
    setSessionRecords([]);
    setShowSummary(false);
  }

  function changeMode(nextMode) {
    setMode(nextMode);
    setCardIndex(0);
    setFlipped(false);
    setQuizInput("");
    setQuizChecked(false);
    setSessionRecords([]);
    setShowSummary(false);
  }

  function goTo(index) {
    setCardIndex(index);
    setFlipped(false);
    setQuizInput("");
    setQuizChecked(false);
  }

  function goNext() {
    if (cardIndex >= filteredWords.length - 1) {
      setShowSummary(true);
      return;
    }
    goTo(cardIndex + 1);
  }

  function goPrev() {
    if (cardIndex > 0) goTo(cardIndex - 1);
  }

  function speak(text) {
    speakGerman(text);
  }

  function toggleMastered(word) {
    const wordId = word.id || getWord(word);
    const alreadyMastered = masteredWords.includes(wordId);

    const nextMastered = alreadyMastered
      ? masteredWords.filter((item) => item !== wordId)
      : [...masteredWords, wordId];

    const newlyMastered = !alreadyMastered;
    const crossedThreshold =
      newlyMastered &&
      nextMastered.length % MASTERY_BONUS_THRESHOLD === 0 &&
      nextMastered.length > 0;

    const xpBonus = crossedThreshold ? MASTERY_BONUS_XP : 0;

    const nextSave = {
      ...save,
      masteredWords: nextMastered,
      xp: (save.xp || 0) + xpBonus,
      mistakeTags: {
        ...(save.mistakeTags || {}),
        vocab_context: {
          ...(save.mistakeTags?.vocab_context || {}),
          attempts: (save.mistakeTags?.vocab_context?.attempts || 0) + 1,
          correct:
            (save.mistakeTags?.vocab_context?.correct || 0) +
            (newlyMastered ? 1 : 0)
        }
      }
    };

    commitSave(nextSave);

    if (xpBonus > 0) {
      window.alert(
        `+${xpBonus} XP! You have mastered ${nextMastered.length} words!`
      );
    }
  }

  function checkQuiz() {
    if (!currentWord || !quizInput.trim()) return;

    const normalise = (value) =>
      String(value || "")
        .trim()
        .toLowerCase()
        .replace(/[.,!?;]/g, "");

    const target = getTranslation(currentWord);
    const correct =
      normalise(quizInput) === normalise(target) ||
      (currentWord.acceptedAnswers || []).some(
        (answer) => normalise(answer) === normalise(quizInput)
      );

    setQuizCorrect(correct);
    setQuizChecked(true);

    setSessionRecords((current) => [
      ...current,
      {
        wordId: currentWord.id || getWord(currentWord),
        word: getWord(currentWord),
        correct,
        input: quizInput,
        target
      }
    ]);
  }

  function resetSession() {
    setCardIndex(0);
    setFlipped(false);
    setQuizInput("");
    setQuizChecked(false);
    setSessionRecords([]);
    setShowSummary(false);
  }

  if (allWords.length === 0) {
    return (
      <div className="page-container">
        <div className="panel">
          <h1 className="page-title">Vocabulary</h1>
          <p className="page-description mt-2">
            No vocabulary words were found. Check that{" "}
            <code className="text-questBlue">src/data/vocabulary.js</code>{" "}
            exports an array called{" "}
            <code className="text-questBlue">vocabulary</code>.
          </p>
        </div>
      </div>
    );
  }

  // Session summary
  if (showSummary) {
    const correct = sessionRecords.filter((record) => record.correct).length;
    const total = sessionRecords.length;
    const percentage = total ? Math.round((correct / total) * 100) : 0;

    return (
      <div className="page-container">
        <div className="panel border border-questGold/30 mb-6">
          <div className="flex flex-col gap-5 md:flex-row md:items-start">
            <div className="rounded-2xl bg-questGold/10 text-questGold p-4 w-fit">
              <Trophy size={34} />
            </div>

            <div className="flex-1">
              <p className="eyebrow text-questGold">Session Complete</p>

              <h1 className="text-3xl font-bold text-white mt-1">
                {mode === "quiz" ? `${percentage}% correct` : "All cards reviewed"}
              </h1>

              <p className="text-gray-400 mt-2">
                {selectedTopic === "All" ? "All topics" : selectedTopic} ·{" "}
                {filteredWords.length} word{filteredWords.length === 1 ? "" : "s"} ·{" "}
                {masteredWords.length} total mastered
              </p>

              {mode === "quiz" && total > 0 && (
                <div className="space-y-3 mt-5">
                  {sessionRecords.map((record, index) => (
                    <div
                      key={`${record.wordId}-${index}`}
                      className={`rounded-xl border p-3 ${
                        record.correct
                          ? "border-questGreen/25 bg-questGreen/5"
                          : "border-questRed/25 bg-questRed/5"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {record.correct ? (
                          <CheckCircle2 size={16} className="text-questGreen shrink-0" />
                        ) : (
                          <XCircle size={16} className="text-questRed shrink-0" />
                        )}
                        <span className="font-semibold text-white">{record.word}</span>
                        {!record.correct && (
                          <span className="text-sm text-gray-400">
                            → {record.target}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-3 mt-6">
                <button
                  type="button"
                  onClick={resetSession}
                  className="button-primary inline-flex items-center gap-2"
                >
                  <RotateCcw size={17} />
                  Restart
                </button>
                <button
                  type="button"
                  onClick={() => changeTopic("All")}
                  className="button-secondary inline-flex items-center gap-2"
                >
                  All Topics
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const isMastered =
    currentWord &&
    masteredWords.includes(currentWord.id || getWord(currentWord));

  return (
    <div className="page-container">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2">
          <BookOpen size={20} className="text-questGold" />
          <p className="eyebrow text-questGold">Lexical Training</p>
        </div>
        <h1 className="page-title mt-2">Vocabulary</h1>
        <p className="page-description max-w-3xl">
          Study {allWords.length} B2 words across {topics.length} topics.
          Mark words mastered and earn +{MASTERY_BONUS_XP} XP every{" "}
          {MASTERY_BONUS_THRESHOLD} words.
        </p>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: "Total Words", value: allWords.length },
          { label: "Mastered", value: masteredWords.length },
          {
            label: "This Topic",
            value:
              filteredWords.filter((word) =>
                masteredWords.includes(word.id || getWord(word))
              ).length +
              "/" +
              filteredWords.length
          }
        ].map((stat) => (
          <div key={stat.label} className="panel text-center py-3">
            <p className="text-xl font-bold text-white">{stat.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
        {/* Topic filter */}
        <div className="flex flex-wrap gap-2">
          {["All", ...topics].map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => changeTopic(topic)}
              className={`px-3 py-1.5 rounded-xl text-sm font-semibold border transition-colors ${
                selectedTopic === topic
                  ? "border-questGold/60 bg-questGold/10 text-questGold"
                  : "border-white/10 bg-black/20 text-gray-400 hover:text-white"
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        {/* Mode toggle */}
        <div className="flex gap-2">
          {MODES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => changeMode(item)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors capitalize ${
                mode === item
                  ? "border-questBlue/60 bg-questBlue/10 text-questBlue"
                  : "border-white/10 bg-black/20 text-gray-400 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
          <span>
            {cardIndex + 1} / {filteredWords.length}
          </span>
          <span>{Math.round(((cardIndex + 1) / filteredWords.length) * 100)}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-black/40 overflow-hidden">
          <div
            className="h-full bg-questGold"
            style={{
              width: `${((cardIndex + 1) / filteredWords.length) * 100}%`
            }}
          />
        </div>
      </div>

      {/* Flash card */}
      {currentWord && (
        <div className="panel border border-questGold/20 mb-6">
          {/* Top row */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge border border-questGold/20 bg-questGold/10 text-questGold">
                {getLevel(currentWord)}
              </span>
              {currentWord.topic && (
                <span className="badge border border-white/10 bg-white/5 text-gray-400">
                  {currentWord.topic}
                </span>
              )}
              {getPartOfSpeech(currentWord) && (
                <span className="badge border border-questPurple/20 bg-questPurple/10 text-questPurple">
                  {getPartOfSpeech(currentWord)}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => toggleMastered(currentWord)}
              className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                isMastered
                  ? "text-questGold"
                  : "text-gray-500 hover:text-questGold"
              }`}
              title={isMastered ? "Remove mastered mark" : "Mark as mastered"}
            >
              <Star
                size={18}
                className={isMastered ? "fill-questGold" : ""}
              />
              {isMastered ? "Mastered" : "Mark mastered"}
            </button>
          </div>

          {/* German word */}
          <div className="text-center py-8">
            <div className="flex items-center justify-center gap-3 mb-2">
              {getGender(currentWord) && (
                <span className="text-questBlue font-semibold text-lg">
                  {getGender(currentWord)}
                </span>
              )}
              <h2 className="text-4xl font-bold text-white">
                {getWord(currentWord)}
              </h2>
              <button
                type="button"
                onClick={() => speak(getWord(currentWord))}
                className="rounded-full bg-questBlue/10 p-2 text-questBlue hover:bg-questBlue/20 transition-colors"
                title="Listen"
              >
                <Volume2 size={18} />
              </button>
            </div>

            {currentWord.plural && (
              <p className="text-sm text-gray-500">Pl: {currentWord.plural}</p>
            )}
          </div>

          {/* Study mode: flip card */}
          {mode === "study" && (
            <div>
              <button
                type="button"
                onClick={() => setFlipped((current) => !current)}
                className="w-full py-3 rounded-xl border border-dashed border-white/15 text-sm text-gray-400 hover:border-questGold/40 hover:text-questGold transition-colors inline-flex items-center justify-center gap-2"
              >
                {flipped ? (
                  <>
                    <EyeOff size={16} /> Hide translation
                  </>
                ) : (
                  <>
                    <Eye size={16} /> Reveal translation
                  </>
                )}
              </button>

              {flipped && (
                <div className="mt-5 space-y-4">
                  <div className="rounded-xl bg-questGold/5 border border-questGold/20 p-4 text-center">
                    <p className="text-2xl font-bold text-questGold">
                      {getTranslation(currentWord)}
                    </p>
                  </div>

                  {getExample(currentWord) && (
                    <div className="rounded-xl bg-black/20 border border-white/5 p-4">
                      <p className="text-sm font-semibold text-white mb-1">
                        Example
                      </p>
                      <p className="text-gray-300 italic">
                        {getExample(currentWord)}
                      </p>
                      {getExampleTranslation(currentWord) && (
                        <p className="text-sm text-gray-500 mt-2">
                          {getExampleTranslation(currentWord)}
                        </p>
                      )}
                    </div>
                  )}

                  {currentWord.tags && currentWord.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {currentWord.tags.map((tag) => (
                        <span
                          key={tag}
                          className="badge border border-white/10 bg-white/5 text-gray-500"
                        >
                          {formatTag(tag)}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Quiz mode: type the translation */}
          {mode === "quiz" && (
            <div>
              <p className="text-sm text-gray-400 mb-3">
                Type the English translation:
              </p>

              <input
                type="text"
                value={quizInput}
                onChange={(event) => setQuizInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !quizChecked) checkQuiz();
                  if (event.key === "Enter" && quizChecked) goNext();
                }}
                disabled={quizChecked}
                placeholder="Your answer..."
                className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-questGold/50 transition-colors"
              />

              {!quizChecked ? (
                <button
                  type="button"
                  onClick={checkQuiz}
                  disabled={!quizInput.trim()}
                  className="button-primary w-full mt-4 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Check
                </button>
              ) : (
                <div
                  className={`rounded-xl border p-4 mt-4 ${
                    quizCorrect
                      ? "border-questGreen/30 bg-questGreen/5"
                      : "border-questRed/30 bg-questRed/5"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {quizCorrect ? (
                      <CheckCircle2 size={18} className="text-questGreen shrink-0 mt-0.5" />
                    ) : (
                      <XCircle size={18} className="text-questRed shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p
                        className={`font-semibold ${
                          quizCorrect ? "text-questGreen" : "text-questRed"
                        }`}
                      >
                        {quizCorrect ? "Correct!" : "Incorrect"}
                      </p>
                      {!quizCorrect && (
                        <p className="text-sm text-gray-300 mt-1">
                          Correct answer: {getTranslation(currentWord)}
                        </p>
                      )}
                      {getExample(currentWord) && (
                        <p className="text-sm text-gray-400 mt-2 italic">
                          {getExample(currentWord)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={goPrev}
          disabled={cardIndex === 0}
          className="button-secondary inline-flex items-center gap-2 disabled:opacity-30"
        >
          <ChevronLeft size={17} />
          Previous
        </button>

        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-questGold" />
          <span className="text-sm text-gray-400">
            {masteredWords.length} mastered
          </span>
        </div>

        <button
          type="button"
          onClick={goNext}
          className="button-primary inline-flex items-center gap-2"
        >
          {cardIndex >= filteredWords.length - 1 ? "Finish" : "Next"}
          <ChevronRight size={17} />
        </button>
      </div>

      {/* Word list below */}
      <section className="mt-10">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="text-xl font-bold text-white">Word List</h2>
          <span className="text-sm text-gray-500">
            {filteredWords.length} word{filteredWords.length === 1 ? "" : "s"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {filteredWords.map((word, index) => {
            const wordKey = word.id || getWord(word);
            const isWordMastered = masteredWords.includes(wordKey);
            const isCurrent = index === cardIndex;

            return (
              <button
                key={wordKey}
                type="button"
                onClick={() => goTo(index)}
                className={`text-left rounded-xl border p-3 transition-colors ${
                  isCurrent
                    ? "border-questGold/50 bg-questGold/5"
                    : "border-white/5 bg-black/20 hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-white">
                    {getWord(word)}
                  </span>
                  {isWordMastered && (
                    <Star size={14} className="text-questGold fill-questGold shrink-0" />
                  )}
                </div>
                <p className="text-sm text-gray-400 mt-0.5">
                  {getTranslation(word)}
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}