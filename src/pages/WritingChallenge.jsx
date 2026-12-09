import { useContext, useMemo, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Lightbulb,
  PenLine,
  RotateCcw,
  Save,
  Sparkles,
  Target,
  Trophy,
  XCircle
} from "lucide-react";
import { GameContext } from "../context/GameContext";
import * as writingData from "../data/writingPrompts";

const COMPLETION_XP = 40;
const PASS_MARK = 70;

function resolvePrompts() {
  const candidates = [
    writingData.writingPrompts,
    writingData.prompts,
    writingData.default
  ];

  for (const candidate of candidates) {
    if (Array.isArray(candidate) && candidate.length > 0) {
      return candidate;
    }
  }

  return [];
}

function getTitle(prompt) {
  return prompt.title || prompt.name || prompt.topic || "Writing Challenge";
}

function getTask(prompt) {
  return (
    prompt.prompt ||
    prompt.task ||
    prompt.instructions ||
    prompt.taskGerman ||
    ""
  );
}

function getContext(prompt) {
  return (
    prompt.context ||
    prompt.contextEnglish ||
    prompt.situation ||
    prompt.scenario ||
    ""
  );
}

function getMinimumWords(prompt) {
  return (
    prompt.minimumWords ||
    prompt.minWords ||
    prompt.wordCountMinimum ||
    prompt.wordLimit?.min ||
    100
  );
}

function getMaximumWords(prompt) {
  return (
    prompt.maximumWords ||
    prompt.maxWords ||
    prompt.wordCountMaximum ||
    prompt.wordLimit?.max ||
    180
  );
}

function getChecklist(prompt) {
  const rawChecklist =
    prompt.checklist ||
    prompt.criteria ||
    prompt.requirements ||
    prompt.taskPoints ||
    [];

  return rawChecklist.map((item, index) => {
    if (typeof item === "string") {
      return {
        id: `criterion-${index + 1}`,
        label: item
      };
    }

    return {
      id: item.id || `criterion-${index + 1}`,
      label:
        item.label ||
        item.text ||
        item.criterion ||
        item.requirement ||
        `Criterion ${index + 1}`
    };
  });
}

function getUsefulPhrases(prompt) {
  return (
    prompt.usefulPhrases ||
    prompt.phrases ||
    prompt.supportPhrases ||
    prompt.languageSupport ||
    []
  );
}

function getPromptType(prompt) {
  return prompt.type || prompt.format || prompt.taskType || "B2 Writing";
}

function countWords(text) {
  const cleaned = String(text || "").trim();

  if (!cleaned) return 0;

  return cleaned
    .split(/\s+/)
    .filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
}

function detectConnectors(text) {
  const connectors = [
    "allerdings",
    "außerdem",
    "obwohl",
    "trotzdem",
    "deshalb",
    "daher",
    "dennoch",
    "einerseits",
    "andererseits",
    "während",
    "sowohl",
    "weder",
    "zum einen",
    "zum anderen",
    "aus diesem grund",
    "abschließend",
    "zusammenfassend",
    "folglich",
    "hingegen"
  ];

  const normalised = text.toLowerCase();

  return connectors.filter((connector) =>
    normalised.includes(connector)
  );
}

function detectOpinionPhrases(text) {
  const phrases = [
    "meiner meinung nach",
    "meines erachtens",
    "ich bin der auffassung",
    "ich bin der ansicht",
    "ich denke, dass",
    "ich glaube, dass",
    "aus meiner sicht",
    "für mich steht fest"
  ];

  const normalised = text.toLowerCase();

  return phrases.filter((phrase) => normalised.includes(phrase));
}

function checkFormalGreeting(text) {
  const normalised = text.toLowerCase();

  return (
    normalised.includes("sehr geehrte damen und herren") ||
    normalised.includes("sehr geehrter herr") ||
    normalised.includes("sehr geehrte frau")
  );
}

function checkFormalClosing(text) {
  const normalised = text.toLowerCase();

  return (
    normalised.includes("mit freundlichen grüßen") ||
    normalised.includes("mit freundlichen grüssen")
  );
}

function isFormalPrompt(prompt) {
  const type = getPromptType(prompt).toLowerCase();
  const title = getTitle(prompt).toLowerCase();

  return (
    type.includes("formal") ||
    type.includes("email") ||
    type.includes("e-mail") ||
    title.includes("beschwerde") ||
    title.includes("anfrage") ||
    title.includes("email") ||
    title.includes("e-mail")
  );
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
        // Ignore entries that are not JSON saves.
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
    // Saving can fail safely if localStorage is unavailable.
  }
}

function updateWritingTags(currentTags, analysis, formal) {
  const nextTags = { ...(currentTags || {}) };
  const practisedAt = new Date().toISOString();

  const results = [
    {
      tag: "connectors",
      correct: analysis.connectors.length >= 2
    },
    {
      tag: "word_order",
      correct: analysis.wordCount >= analysis.minimumWords
    }
  ];

  if (formal) {
    results.push({
      tag: "formal_email",
      correct: analysis.formalGreeting && analysis.formalClosing
    });
  }

  results.forEach((result) => {
    const old = nextTags[result.tag] || {};
    const attempts = (old.attempts || 0) + 1;
    const correct = (old.correct || 0) + (result.correct ? 1 : 0);
    const incorrect = (old.incorrect || 0) + (result.correct ? 0 : 1);

    let masteryState = "introduced";

    if (attempts >= 30 && correct / attempts >= 0.9) {
      masteryState = "mastered";
    } else if (attempts >= 20 && correct / attempts >= 0.75) {
      masteryState = "competent";
    } else if (attempts >= 5) {
      masteryState = "practising";
    }

    nextTags[result.tag] = {
      ...old,
      attempts,
      correct,
      incorrect,
      recentAccuracy: Math.round((correct / attempts) * 100),
      lastPractised: practisedAt,
      currentStreak: result.correct
        ? (old.currentStreak || 0) + 1
        : 0,
      masteryState
    };
  });

  return nextTags;
}

export default function WritingChallenge() {
  const game = useContext(GameContext);
  const { save } = game;

  const prompts = useMemo(() => resolvePrompts(), []);

  const [selectedId, setSelectedId] = useState(prompts[0]?.id || "");
  const [text, setText] = useState("");
  const [checkedItems, setCheckedItems] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const [showSupport, setShowSupport] = useState(true);

  const selectedPrompt =
    prompts.find((prompt) => prompt.id === selectedId) || prompts[0];

  if (!selectedPrompt) {
    return (
      <div className="page-container">
        <div className="panel">
          <h1 className="page-title">Writing Challenge</h1>
          <p className="page-description mt-2">
            No writing prompts were found. Check that{" "}
            <code className="text-questBlue">
              src/data/writingPrompts.js
            </code>{" "}
            exports an array called{" "}
            <code className="text-questBlue">writingPrompts</code>.
          </p>
        </div>
      </div>
    );
  }

  const checklist = getChecklist(selectedPrompt);
  const usefulPhrases = getUsefulPhrases(selectedPrompt);
  const minimumWords = getMinimumWords(selectedPrompt);
  const maximumWords = getMaximumWords(selectedPrompt);
  const wordCount = countWords(text);
  const formal = isFormalPrompt(selectedPrompt);
  const completedQuests = save.completedQuests || [];
  const questId = `writing-${selectedPrompt.id}`;
  const alreadyCompleted = completedQuests.includes(questId);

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

  function selectPrompt(id) {
    setSelectedId(id);
    setText("");
    setCheckedItems({});
    setSubmitted(false);
    setResult(null);
    setShowSupport(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleChecklistItem(id) {
    if (submitted) return;

    setCheckedItems((current) => ({
      ...current,
      [id]: !current[id]
    }));
  }

  function submitWriting() {
    if (!text.trim()) {
      window.alert("Write your response before submitting.");
      return;
    }

    const checkedCount = checklist.filter(
      (item) => checkedItems[item.id]
    ).length;

    const connectors = detectConnectors(text);
    const opinionPhrases = detectOpinionPhrases(text);
    const formalGreeting = checkFormalGreeting(text);
    const formalClosing = checkFormalClosing(text);
    const withinWordRange =
      wordCount >= minimumWords && wordCount <= maximumWords;

    const automaticChecks = [
      {
        id: "word-count",
        label: `Write ${minimumWords}–${maximumWords} words`,
        passed: withinWordRange
      },
      {
        id: "connectors",
        label: "Use at least two linking expressions",
        passed: connectors.length >= 2
      },
      {
        id: "opinion",
        label: "State or support a clear viewpoint",
        passed:
          opinionPhrases.length > 0 ||
          formal ||
          text.toLowerCase().includes("ich")
      }
    ];

    if (formal) {
      automaticChecks.push(
        {
          id: "formal-greeting",
          label: "Use a formal greeting",
          passed: formalGreeting
        },
        {
          id: "formal-closing",
          label: "Use a formal closing",
          passed: formalClosing
        }
      );
    }

    const automaticPassed = automaticChecks.filter(
      (item) => item.passed
    ).length;

    const totalCriteria = checklist.length + automaticChecks.length;
    const passedCriteria = checkedCount + automaticPassed;
    const percentage = totalCriteria
      ? Math.round((passedCriteria / totalCriteria) * 100)
      : 0;
    const passed = percentage >= PASS_MARK;

    const xpEarned =
      passed && !alreadyCompleted ? COMPLETION_XP : 0;

    const analysis = {
      wordCount,
      minimumWords,
      maximumWords,
      withinWordRange,
      connectors,
      opinionPhrases,
      formalGreeting,
      formalClosing,
      automaticChecks
    };

    const attempt = {
      id: `${selectedPrompt.id}-${Date.now()}`,
      promptId: selectedPrompt.id,
      promptTitle: getTitle(selectedPrompt),
      type: getPromptType(selectedPrompt),
      text,
      wordCount,
      checkedCriteria: checklist
        .filter((item) => checkedItems[item.id])
        .map((item) => item.id),
      score: percentage,
      passed,
      date: new Date().toISOString()
    };

    const nextSave = {
      ...save,
      xp: (save.xp || 0) + xpEarned,
      completedQuests:
        passed && !alreadyCompleted
          ? [...completedQuests, questId]
          : completedQuests,
      writingAttempts: [...(save.writingAttempts || []), attempt],
      mistakeTags: updateWritingTags(
        save.mistakeTags,
        analysis,
        formal
      )
    };

    commitSave(nextSave);

    const weakAreas = [];

    if (!withinWordRange) weakAreas.push("task_length");
    if (connectors.length < 2) weakAreas.push("connectors");
    if (formal && (!formalGreeting || !formalClosing)) {
      weakAreas.push("formal_email");
    }

    setResult({
      percentage,
      passed,
      xpEarned,
      checkedCount,
      totalChecklist: checklist.length,
      analysis,
      weakAreas,
      automaticChecks
    });

    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function retryChallenge() {
    setSubmitted(false);
    setResult(null);
    setCheckedItems({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openNextPrompt() {
    const currentIndex = prompts.findIndex(
      (prompt) => prompt.id === selectedPrompt.id
    );
    const nextIndex = (currentIndex + 1) % prompts.length;

    selectPrompt(prompts[nextIndex].id);
  }

  return (
    <div className="page-container">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-8">
        <div>
          <div className="flex items-center gap-2">
            <PenLine size={20} className="text-orange-400" />
            <p className="eyebrow text-orange-400">
              Productive German
            </p>
          </div>

          <h1 className="page-title mt-2">Writing Challenge</h1>

          <p className="page-description max-w-3xl">
            Write a structured B2 response, evaluate it with the task
            checklist and receive instant rule-based feedback.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="badge border border-orange-400/20 bg-orange-400/10 text-orange-400">
            Pass mark: {PASS_MARK}%
          </span>

          <span className="badge border border-questGold/20 bg-questGold/10 text-questGold">
            +{COMPLETION_XP} XP first pass
          </span>
        </div>
      </div>

      {/* Prompt selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {prompts.map((prompt, index) => {
          const active = prompt.id === selectedPrompt.id;
          const complete = completedQuests.includes(
            `writing-${prompt.id}`
          );

          return (
            <button
              key={prompt.id}
              type="button"
              onClick={() => selectPrompt(prompt.id)}
              className={`panel panel-hover text-left border ${
                active
                  ? "border-orange-400/60"
                  : "border-white/5"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-xs font-semibold text-gray-500">
                  CHALLENGE {index + 1}
                </span>

                {complete && (
                  <CheckCircle2
                    size={18}
                    className="text-questGreen"
                  />
                )}
              </div>

              <h2 className="font-bold text-white mt-3">
                {getTitle(prompt)}
              </h2>

              <p className="text-sm text-gray-400 mt-2">
                {getPromptType(prompt)}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                <span className="badge border border-orange-400/20 bg-orange-400/10 text-orange-400">
                  {prompt.level || prompt.cefrLevel || "B2"}
                </span>

                <span className="badge border border-white/10 bg-white/5 text-gray-400">
                  {getMinimumWords(prompt)}–{getMaximumWords(prompt)} words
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
                  result.passed
                    ? "text-questGreen"
                    : "text-questRed"
                }`}
              >
                {result.passed
                  ? "Challenge Completed"
                  : "Revision Recommended"}
              </p>

              <h2 className="text-3xl font-bold text-white mt-1">
                {result.percentage}%
              </h2>

              <p className="text-gray-400 mt-2">
                Rule-based checklist score. This is practice feedback,
                not a complete human assessment of your German.
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                <span className="badge border border-questGold/20 bg-questGold/10 text-questGold">
                  +{result.xpEarned} XP
                </span>

                <span className="badge border border-white/10 bg-white/5 text-gray-300">
                  {result.analysis.wordCount} words
                </span>

                {result.passed && alreadyCompleted && (
                  <span className="badge border border-white/10 bg-white/5 text-gray-400">
                    Completion XP already claimed
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
                {result.automaticChecks.map((check) => (
                  <div
                    key={check.id}
                    className={`rounded-xl border p-3 ${
                      check.passed
                        ? "border-questGreen/20 bg-questGreen/5"
                        : "border-questRed/20 bg-questRed/5"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {check.passed ? (
                        <CheckCircle2
                          size={17}
                          className="text-questGreen shrink-0 mt-0.5"
                        />
                      ) : (
                        <XCircle
                          size={17}
                          className="text-questRed shrink-0 mt-0.5"
                        />
                      )}

                      <p className="text-sm text-gray-300">
                        {check.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-black/20 border border-white/5 p-4 mt-5">
                <p className="font-semibold text-white">
                  Language detected
                </p>

                <p className="text-sm text-gray-400 mt-2">
                  Connectors:{" "}
                  {result.analysis.connectors.length > 0
                    ? result.analysis.connectors.join(", ")
                    : "none detected"}
                </p>

                <p className="text-sm text-gray-400 mt-1">
                  Opinion phrases:{" "}
                  {result.analysis.opinionPhrases.length > 0
                    ? result.analysis.opinionPhrases.join(", ")
                    : "none detected"}
                </p>
              </div>

              {result.weakAreas.length > 0 && (
                <div className="mt-5">
                  <p className="text-sm font-semibold text-questRed">
                    Weakness detected
                  </p>

                  <div className="flex flex-wrap gap-2 mt-2">
                    {result.weakAreas.map((area) => (
                      <span
                        key={area}
                        className="badge border border-questRed/20 bg-questRed/10 text-questRed"
                      >
                        {formatTag(area)}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3 mt-6">
                <button
                  type="button"
                  onClick={retryChallenge}
                  className="button-secondary inline-flex items-center gap-2"
                >
                  <RotateCcw size={17} />
                  Revise Response
                </button>

                <button
                  type="button"
                  onClick={openNextPrompt}
                  className="button-primary inline-flex items-center gap-2"
                >
                  Next Challenge
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)] gap-6">
        {/* Writing area */}
        <main className="space-y-6">
          <section className="panel border border-orange-400/20">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="eyebrow text-orange-400">
                  {getPromptType(selectedPrompt)}
                </p>

                <h2 className="text-2xl font-bold text-white mt-1">
                  {getTitle(selectedPrompt)}
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="badge border border-orange-400/20 bg-orange-400/10 text-orange-400">
                  {selectedPrompt.level ||
                    selectedPrompt.cefrLevel ||
                    "B2"}
                </span>

                {alreadyCompleted && (
                  <span className="badge border border-questGreen/20 bg-questGreen/10 text-questGreen">
                    Completed
                  </span>
                )}
              </div>
            </div>

            {getContext(selectedPrompt) && (
              <div className="rounded-xl bg-black/20 border border-white/5 p-4 mt-5">
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Situation
                </p>
                <p className="text-sm text-gray-300 mt-2">
                  {getContext(selectedPrompt)}
                </p>
              </div>
            )}

            <div className="mt-5">
              <p className="text-xs uppercase tracking-wide text-gray-500">
                Aufgabe
              </p>
              <p className="text-gray-200 whitespace-pre-line leading-relaxed mt-2">
                {getTask(selectedPrompt)}
              </p>
            </div>
          </section>

          <section className="panel">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
              <div className="flex items-center gap-2">
                <FileText size={20} className="text-orange-400" />
                <h2 className="text-lg font-bold text-white">
                  Your Response
                </h2>
              </div>

              <span
                className={`text-sm font-semibold ${
                  wordCount < minimumWords
                    ? "text-gray-400"
                    : wordCount <= maximumWords
                      ? "text-questGreen"
                      : "text-questRed"
                }`}
              >
                {wordCount} / {minimumWords}–{maximumWords} words
              </span>
            </div>

            <textarea
              value={text}
              onChange={(event) => setText(event.target.value)}
              disabled={submitted}
              rows={18}
              lang="de"
              spellCheck="true"
              placeholder="Schreiben Sie hier Ihren Text auf Deutsch..."
              className="w-full resize-y rounded-xl bg-black/30 border border-white/10 px-4 py-4 text-gray-100 placeholder-gray-600 leading-relaxed focus:outline-none focus:border-orange-400/50 disabled:opacity-80"
            />

            <div className="h-2 rounded-full bg-black/40 overflow-hidden mt-3">
              <div
                className={`h-full ${
                  wordCount > maximumWords
                    ? "bg-questRed"
                    : wordCount >= minimumWords
                      ? "bg-questGreen"
                      : "bg-orange-400"
                }`}
                style={{
                  width: `${Math.min(
                    100,
                    (wordCount / maximumWords) * 100
                  )}%`
                }}
              />
            </div>

            <p className="text-xs text-gray-500 mt-2">
              Your response is saved to progress only when you submit
              the challenge.
            </p>
          </section>

          {/* Self-assessment checklist */}
          <section className="panel">
            <div className="flex items-center gap-2 mb-2">
              <ClipboardCheck
                size={20}
                className="text-questGreen"
              />
              <h2 className="text-lg font-bold text-white">
                Task Checklist
              </h2>
            </div>

            <p className="text-sm text-gray-400 mb-4">
              Check an item only if your text genuinely meets it.
            </p>

            {checklist.length === 0 ? (
              <p className="text-sm text-gray-500">
                Use the automatic checks below to evaluate this task.
              </p>
            ) : (
              <div className="space-y-3">
                {checklist.map((item) => {
                  const checked = Boolean(checkedItems[item.id]);

                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={submitted}
                      onClick={() => toggleChecklistItem(item.id)}
                      className={`w-full rounded-xl border p-4 text-left transition-colors ${
                        checked
                          ? "border-questGreen/40 bg-questGreen/5"
                          : "border-white/10 bg-black/20 hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {checked ? (
                          <CheckCircle2
                            size={20}
                            className="text-questGreen shrink-0"
                          />
                        ) : (
                          <span className="w-5 h-5 rounded-full border border-gray-600 shrink-0" />
                        )}

                        <span
                          className={
                            checked
                              ? "text-gray-200"
                              : "text-gray-400"
                          }
                        >
                          {item.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {!submitted && (
            <section className="panel border border-orange-400/20">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold text-white">
                    Ready for feedback?
                  </p>

                  <p className="text-sm text-gray-400 mt-1">
                    Submit after writing and completing your honest
                    self-assessment.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={submitWriting}
                  disabled={!text.trim()}
                  className="button-primary inline-flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Save size={18} />
                  Submit Challenge
                </button>
              </div>
            </section>
          )}
        </main>

        {/* Support panel */}
        <aside className="space-y-6">
          <section className="panel">
            <button
              type="button"
              onClick={() => setShowSupport((current) => !current)}
              className="w-full flex items-center justify-between gap-3 text-left"
            >
              <div className="flex items-center gap-2">
                <Lightbulb size={20} className="text-questGold" />
                <h2 className="text-lg font-bold text-white">
                  Language Support
                </h2>
              </div>

              <span className="text-xs text-gray-500">
                {showSupport ? "Hide" : "Show"}
              </span>
            </button>

            {showSupport && (
              <div className="mt-4">
                {usefulPhrases.length === 0 ? (
                  <div className="space-y-3">
                    {[
                      "Meiner Meinung nach ...",
                      "Einerseits ..., andererseits ...",
                      "Ein weiterer wichtiger Aspekt ist ...",
                      "Aus diesem Grund ...",
                      "Abschließend lässt sich sagen, dass ..."
                    ].map((phrase) => (
                      <button
                        key={phrase}
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          setText((current) =>
                            current
                              ? `${current} ${phrase}`
                              : phrase
                          )
                        }
                        className="w-full text-left rounded-xl bg-black/20 border border-white/5 p-3 text-sm text-gray-300 hover:border-questGold/30 transition-colors"
                      >
                        {phrase}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {usefulPhrases.map((phrase, index) => {
                      const textValue =
                        typeof phrase === "string"
                          ? phrase
                          : phrase.german ||
                            phrase.phrase ||
                            phrase.text ||
                            "";

                      return (
                        <button
                          key={`${textValue}-${index}`}
                          type="button"
                          disabled={submitted}
                          onClick={() =>
                            setText((current) =>
                              current
                                ? `${current} ${textValue}`
                                : textValue
                            )
                          }
                          className="w-full text-left rounded-xl bg-black/20 border border-white/5 p-3 text-sm text-gray-300 hover:border-questGold/30 transition-colors"
                        >
                          {textValue}
                        </button>
                      );
                    })}
                  </div>
                )}

                <p className="text-xs text-gray-600 mt-3">
                  Click a phrase to add it to your response.
                </p>
              </div>
            )}
          </section>

          <section className="panel">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={19} className="text-questPurple" />
              <h2 className="font-bold text-white">
                B2 Structure
              </h2>
            </div>

            <ol className="space-y-3">
              {[
                "Introduce the topic or purpose clearly.",
                "Address every task point.",
                "Connect ideas with varied linking expressions.",
                "Support your position with reasons or examples.",
                "Finish with a logical conclusion or formal closing."
              ].map((tip, index) => (
                <li key={tip} className="flex gap-3">
                  <span className="rounded-full bg-questPurple/10 text-questPurple w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">
                    {index + 1}
                  </span>
                  <p className="text-sm text-gray-400">{tip}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="panel">
            <h2 className="font-bold text-white">
              Automatic checks
            </h2>

            <div className="space-y-2 mt-3">
              {[
                {
                  label: "Word range",
                  passed:
                    wordCount >= minimumWords &&
                    wordCount <= maximumWords
                },
                {
                  label: "Two or more connectors",
                  passed: detectConnectors(text).length >= 2
                },
                ...(formal
                  ? [
                      {
                        label: "Formal greeting",
                        passed: checkFormalGreeting(text)
                      },
                      {
                        label: "Formal closing",
                        passed: checkFormalClosing(text)
                      }
                    ]
                  : [])
              ].map((check) => (
                <div
                  key={check.label}
                  className="flex items-center gap-2 text-sm"
                >
                  {check.passed ? (
                    <CheckCircle2
                      size={16}
                      className="text-questGreen"
                    />
                  ) : (
                    <span className="w-4 h-4 rounded-full border border-gray-600" />
                  )}

                  <span
                    className={
                      check.passed
                        ? "text-gray-300"
                        : "text-gray-500"
                    }
                  >
                    {check.label}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>

      {/* Prompt navigation */}
      <div className="flex items-center justify-between mt-8">
        <button
          type="button"
          onClick={() => {
            const currentIndex = prompts.findIndex(
              (prompt) => prompt.id === selectedPrompt.id
            );
            const previousIndex =
              (currentIndex - 1 + prompts.length) % prompts.length;

            selectPrompt(prompts[previousIndex].id);
          }}
          className="button-secondary inline-flex items-center gap-2"
        >
          <ChevronLeft size={17} />
          Previous
        </button>

        <button
          type="button"
          onClick={openNextPrompt}
          className="button-secondary inline-flex items-center gap-2"
        >
          Next
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  );
}