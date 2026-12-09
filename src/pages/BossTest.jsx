import { useContext, useMemo, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Crown,
  LockKeyhole,
  Mic,
  RotateCcw,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Swords,
  Target,
  Trophy,
  XCircle
} from "lucide-react";
import { GameContext } from "../context/GameContext";
import * as bossData from "../data/bossTests";

const PASS_MARK = 75;
const BOSS_XP = 150;
const BADGE_NAME = "B2 Demo Challenger";

const STAGES = [
  { id: "reading", label: "Reading", icon: BookOpen },
  { id: "grammar", label: "Grammar", icon: Swords },
  { id: "writing", label: "Writing", icon: ScrollText },
  { id: "speaking", label: "Speaking", icon: Mic }
];

function resolveBossTests() {
  const arrayCandidates = [
    bossData.bossTests,
    bossData.tests,
    bossData.default
  ];

  for (const candidate of arrayCandidates) {
    if (Array.isArray(candidate) && candidate.length > 0) {
      return candidate;
    }
  }

  const objectCandidates = [
    bossData.b2MiniBossTest,
    bossData.bossTest,
    bossData.default
  ];

  for (const candidate of objectCandidates) {
    if (
      candidate &&
      typeof candidate === "object" &&
      !Array.isArray(candidate)
    ) {
      return [candidate];
    }
  }

  const fallback = Object.values(bossData).find(
    (value) =>
      value &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      (value.reading || value.grammar || value.grammarQuestions)
  );

  return fallback ? [fallback] : [];
}

function getTestTitle(test) {
  return test.title || test.name || "B2 Mini Boss Test";
}

function getReadingSection(test) {
  return (
    test.reading ||
    test.readingSection ||
    test.readingTask ||
    test.sections?.reading ||
    {}
  );
}

function getReadingText(section) {
  return (
    section.text ||
    section.germanText ||
    section.passage ||
    section.content ||
    ""
  );
}

function getReadingContext(section) {
  return (
    section.context ||
    section.englishContext ||
    section.contextEnglish ||
    ""
  );
}

function getReadingQuestions(test) {
  const section = getReadingSection(test);

  return (
    section.questions ||
    test.readingQuestions ||
    test.sections?.reading?.questions ||
    []
  );
}

function getGrammarQuestions(test) {
  return (
    test.grammarQuestions ||
    test.grammar ||
    test.sections?.grammar?.questions ||
    test.sections?.grammar ||
    []
  );
}

function getWritingSection(test) {
  return (
    test.writing ||
    test.writingPrompt ||
    test.sections?.writing ||
    {}
  );
}

function getSpeakingSection(test) {
  return (
    test.speaking ||
    test.speakingPrompt ||
    test.sections?.speaking ||
    {}
  );
}

function getPromptText(section) {
  if (typeof section === "string") return section;

  return (
    section.prompt ||
    section.task ||
    section.instructions ||
    section.taskGerman ||
    ""
  );
}

function normaliseChecklist(section, prefix) {
  const raw =
    section.checklist ||
    section.criteria ||
    section.requirements ||
    section.taskPoints ||
    [];

  if (raw.length === 0) {
    if (prefix === "writing") {
      return [
        {
          id: "writing-task",
          label: "I addressed every point in the writing task."
        },
        {
          id: "writing-structure",
          label: "My response has a clear opening, development and ending."
        },
        {
          id: "writing-connectors",
          label: "I used several appropriate B2 connectors."
        },
        {
          id: "writing-register",
          label: "I used a suitable formal or neutral register."
        },
        {
          id: "writing-review",
          label: "I checked word order, verb forms, case and agreement."
        }
      ];
    }

    return [
      {
        id: "speaking-task",
        label: "I addressed every point in the speaking task."
      },
      {
        id: "speaking-structure",
        label: "I organised my answer clearly."
      },
      {
        id: "speaking-opinion",
        label: "I expressed and justified my opinion."
      },
      {
        id: "speaking-connectors",
        label: "I used linking expressions to connect my ideas."
      },
      {
        id: "speaking-fluency",
        label: "I spoke continuously without excessive pauses."
      }
    ];
  }

  return raw.map((item, index) => {
    if (typeof item === "string") {
      return {
        id: `${prefix}-${index + 1}`,
        label: item
      };
    }

    return {
      id: item.id || `${prefix}-${index + 1}`,
      label:
        item.label ||
        item.text ||
        item.criterion ||
        item.requirement ||
        `Criterion ${index + 1}`
    };
  });
}

function getQuestionText(question) {
  return question.prompt || question.question || question.text || "";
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

function isCorrectAnswer(question, answer) {
  const normalise = (value) =>
    String(value || "").trim().toLowerCase();

  if (
    normalise(answer) === normalise(getCorrectAnswer(question))
  ) {
    return true;
  }

  return (question.acceptedAnswers || []).some(
    (accepted) => normalise(accepted) === normalise(answer)
  );
}

function getQuestionTags(question, fallbackTag) {
  if (Array.isArray(question.tags) && question.tags.length > 0) {
    return question.tags;
  }

  if (question.tag) return [question.tag];

  return [fallbackTag];
}

function formatTag(tag = "") {
  return String(tag)
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function findStorageKey(save) {
  try {
    for (
      let index = 0;
      index < localStorage.length;
      index += 1
    ) {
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
        // Ignore localStorage entries that are not JSON saves.
      }
    }
  } catch {
    return null;
  }

  return null;
}

function saveFallback(nextSave, currentSave) {
  try {
    const key =
      findStorageKey(currentSave) || "deutsch-quest-save";

    localStorage.setItem(key, JSON.stringify(nextSave));
  } catch {
    // The app remains playable if localStorage is blocked.
  }
}

function updateMistakeTags(currentTags, records) {
  const nextTags = { ...(currentTags || {}) };
  const practisedAt = new Date().toISOString();

  records.forEach((record) => {
    record.tags.forEach((tag) => {
      const old = nextTags[tag] || {};
      const attempts = (old.attempts || 0) + 1;
      const correct =
        (old.correct || 0) + (record.correct ? 1 : 0);
      const incorrect =
        (old.incorrect || 0) + (record.correct ? 0 : 1);
      const accuracy = attempts ? correct / attempts : 0;

      let masteryState = "introduced";

      if (attempts >= 30 && accuracy >= 0.9) {
        masteryState = "mastered";
      } else if (attempts >= 20 && accuracy >= 0.75) {
        masteryState = "competent";
      } else if (attempts >= 5) {
        masteryState = "practising";
      }

      nextTags[tag] = {
        ...old,
        attempts,
        correct,
        incorrect,
        recentAccuracy: Math.round(accuracy * 100),
        lastPractised: practisedAt,
        currentStreak: record.correct
          ? (old.currentStreak || 0) + 1
          : 0,
        masteryState
      };
    });
  });

  return nextTags;
}

function scoreSection(records) {
  if (records.length === 0) return 0;

  const correct = records.filter(
    (record) => record.correct
  ).length;

  return Math.round((correct / records.length) * 100);
}

function ChecklistSection({
  title,
  description,
  checklist,
  checkedItems,
  onToggle,
  disabled
}) {
  return (
    <section className="panel">
      <div className="flex items-center gap-2 mb-2">
        <ClipboardCheck
          size={20}
          className="text-questGreen"
        />
        <h2 className="text-lg font-bold text-white">
          {title}
        </h2>
      </div>

      <p className="text-sm text-gray-400 mb-5">
        {description}
      </p>

      <div className="space-y-3">
        {checklist.map((item) => {
          const checked = Boolean(checkedItems[item.id]);

          return (
            <button
              key={item.id}
              type="button"
              disabled={disabled}
              onClick={() => onToggle(item.id)}
              className={`w-full rounded-xl border p-4 text-left transition-colors ${
                checked
                  ? "border-questGreen/40 bg-questGreen/5"
                  : "border-white/10 bg-black/20 hover:border-white/20"
              } disabled:cursor-default`}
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
    </section>
  );
}

export default function BossTest() {
  const game = useContext(GameContext);
  const { save } = game;

  const tests = useMemo(() => resolveBossTests(), []);
  const test = tests[0];

  const [stage, setStage] = useState("reading");
  const [answers, setAnswers] = useState({});
  const [writingChecks, setWritingChecks] = useState({});
  const [speakingChecks, setSpeakingChecks] = useState({});
  const [writingResponse, setWritingResponse] = useState("");
  const [speakingNotes, setSpeakingNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);

  if (!test) {
    return (
      <div className="page-container">
        <div className="panel">
          <h1 className="page-title">Boss Test</h1>

          <p className="page-description mt-2">
            No boss test was found. Check that{" "}
            <code className="text-questBlue">
              src/data/bossTests.js
            </code>{" "}
            exports a boss test object or a{" "}
            <code className="text-questBlue">bossTests</code>{" "}
            array.
          </p>
        </div>
      </div>
    );
  }

  const testId = test.id || "b2-mini-boss";
  const readingSection = getReadingSection(test);
  const readingQuestions = getReadingQuestions(test);
  const grammarQuestions = getGrammarQuestions(test);
  const writingSection = getWritingSection(test);
  const speakingSection = getSpeakingSection(test);

  const writingChecklist = normaliseChecklist(
    writingSection,
    "writing"
  );

  const speakingChecklist = normaliseChecklist(
    speakingSection,
    "speaking"
  );

  const passedTests = save.passedTests || [];
  const alreadyPassed = passedTests.includes(testId);
  const badges = save.badges || [];
  const hasBadge = badges.includes(BADGE_NAME);

  const stageIndex = STAGES.findIndex(
    (item) => item.id === stage
  );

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

  function answerKey(section, question, index) {
    return `${section}-${question.id || index}`;
  }

  function chooseAnswer(section, question, index, answer) {
    if (submitted) return;

    const key = answerKey(section, question, index);

    setAnswers((current) => ({
      ...current,
      [key]: answer
    }));
  }

  function toggleWritingCheck(id) {
    if (submitted) return;

    setWritingChecks((current) => ({
      ...current,
      [id]: !current[id]
    }));
  }

  function toggleSpeakingCheck(id) {
    if (submitted) return;

    setSpeakingChecks((current) => ({
      ...current,
      [id]: !current[id]
    }));
  }

  function goToStage(nextStage) {
    setStage(nextStage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function nextStage() {
    if (stageIndex < STAGES.length - 1) {
      goToStage(STAGES[stageIndex + 1].id);
    }
  }

  function previousStage() {
    if (stageIndex > 0) {
      goToStage(STAGES[stageIndex - 1].id);
    }
  }

  function countAnswered(section, questions) {
    return questions.filter((question, index) => {
      const key = answerKey(section, question, index);
      return Boolean(answers[key]);
    }).length;
  }

  function submitBossTest() {
    const objectiveQuestions = [
      ...readingQuestions.map((question, index) => ({
        section: "reading",
        question,
        index
      })),
      ...grammarQuestions.map((question, index) => ({
        section: "grammar",
        question,
        index
      }))
    ];

    const unanswered = objectiveQuestions.filter(
      ({ section, question, index }) => {
        const key = answerKey(section, question, index);
        return !answers[key];
      }
    );

    if (unanswered.length > 0) {
      const confirmed = window.confirm(
        `You still have ${unanswered.length} unanswered objective question${
          unanswered.length === 1 ? "" : "s"
        }. Submit the boss test anyway?`
      );

      if (!confirmed) return;
    }

    const readingRecords = readingQuestions.map(
      (question, index) => {
        const key = answerKey(
          "reading",
          question,
          index
        );

        const selected = answers[key] || "";
        const correct = isCorrectAnswer(
          question,
          selected
        );

        return {
          section: "reading",
          question,
          selected,
          correct,
          correctAnswer: getCorrectAnswer(question),
          tags: getQuestionTags(
            question,
            "reading_detail"
          )
        };
      }
    );

    const grammarRecords = grammarQuestions.map(
      (question, index) => {
        const key = answerKey(
          "grammar",
          question,
          index
        );

        const selected = answers[key] || "";
        const correct = isCorrectAnswer(
          question,
          selected
        );

        return {
          section: "grammar",
          question,
          selected,
          correct,
          correctAnswer: getCorrectAnswer(question),
          tags: getQuestionTags(question, "grammar")
        };
      }
    );

    const readingScore = scoreSection(readingRecords);
    const grammarScore = scoreSection(grammarRecords);

    const writingPassed = writingChecklist.filter(
      (item) => writingChecks[item.id]
    ).length;

    const speakingPassed = speakingChecklist.filter(
      (item) => speakingChecks[item.id]
    ).length;

    const writingScore = writingChecklist.length
      ? Math.round(
          (writingPassed / writingChecklist.length) * 100
        )
      : 0;

    const speakingScore = speakingChecklist.length
      ? Math.round(
          (speakingPassed / speakingChecklist.length) * 100
        )
      : 0;

    /*
      Boss score weighting:
      Reading 30%, Grammar 40%, Writing 15%, Speaking 15%.
      Objective sections therefore determine 70% of the result.
    */
    const totalScore = Math.round(
      readingScore * 0.3 +
        grammarScore * 0.4 +
        writingScore * 0.15 +
        speakingScore * 0.15
    );

    const passed = totalScore >= PASS_MARK;
    const xpEarned =
      passed && !alreadyPassed ? BOSS_XP : 0;

    const allRecords = [
      ...readingRecords,
      ...grammarRecords
    ];

    const writingTagRecords = [
      {
        correct: writingScore >= PASS_MARK,
        tags: ["formal_email", "connectors"]
      }
    ];

    const speakingTagRecords = [
      {
        correct: speakingScore >= PASS_MARK,
        tags: ["author_opinion", "connectors"]
      }
    ];

    const weakestTags = [
      ...new Set(
        allRecords
          .filter((record) => !record.correct)
          .flatMap((record) => record.tags)
      )
    ].slice(0, 5);

    if (writingScore < PASS_MARK) {
      weakestTags.push("formal_email");
    }

    if (speakingScore < PASS_MARK) {
      weakestTags.push("speaking_fluency");
    }

    const uniqueWeakestTags = [
      ...new Set(weakestTags)
    ].slice(0, 5);

    let recommendation =
      "Repeat the weakest section before attempting the boss again.";

    if (uniqueWeakestTags.includes("connectors")) {
      recommendation =
        "Recommended: Grammar Dungeon Room 1 for connectors.";
    } else if (
      uniqueWeakestTags.some((tag) =>
        String(tag).includes("reading")
      )
    ) {
      recommendation =
        "Recommended: complete another Reading Arena quest.";
    } else if (
      uniqueWeakestTags.includes("formal_email")
    ) {
      recommendation =
        "Recommended: revise formal writing in the Writing Challenge.";
    } else if (
      uniqueWeakestTags.includes("word_order") ||
      uniqueWeakestTags.includes(
        "subordinate_word_order"
      )
    ) {
      recommendation =
        "Recommended: practise word order in the Grammar Lab.";
    }

    const attempt = {
      id: `${testId}-${Date.now()}`,
      testId,
      score: totalScore,
      passed,
      sectionScores: {
        reading: readingScore,
        grammar: grammarScore,
        writing: writingScore,
        speaking: speakingScore
      },
      date: new Date().toISOString()
    };

    const bossAttempts = [
      ...(save.bossAttempts || []),
      attempt
    ];

    const nextSave = {
      ...save,
      xp: (save.xp || 0) + xpEarned,
      passedTests:
        passed && !alreadyPassed
          ? [...passedTests, testId]
          : passedTests,
      badges:
        passed && !hasBadge
          ? [...badges, BADGE_NAME]
          : badges,
      bossAttempts,
      writingAttempts: [
        ...(save.writingAttempts || []),
        {
          id: `${testId}-writing-${Date.now()}`,
          promptId: `${testId}-writing`,
          promptTitle: getTestTitle(test),
          text: writingResponse,
          score: writingScore,
          passed: writingScore >= PASS_MARK,
          source: "boss_test",
          date: new Date().toISOString()
        }
      ],
      speakingAttempts: [
        ...(save.speakingAttempts || []),
        {
          id: `${testId}-speaking-${Date.now()}`,
          promptId: `${testId}-speaking`,
          promptTitle: getTestTitle(test),
          notes: speakingNotes,
          score: speakingScore,
          passed: speakingScore >= PASS_MARK,
          source: "boss_test",
          date: new Date().toISOString()
        }
      ],
      mistakeTags: updateMistakeTags(
        save.mistakeTags,
        [
          ...allRecords,
          ...writingTagRecords,
          ...speakingTagRecords
        ]
      )
    };

    commitSave(nextSave);

    setResult({
      totalScore,
      passed,
      xpEarned,
      readingScore,
      grammarScore,
      writingScore,
      speakingScore,
      readingRecords,
      grammarRecords,
      weakestTags: uniqueWeakestTags,
      recommendation,
      badgeAwarded: passed && !hasBadge
    });

    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetTest() {
    setAnswers({});
    setWritingChecks({});
    setSpeakingChecks({});
    setWritingResponse("");
    setSpeakingNotes("");
    setSubmitted(false);
    setResult(null);
    setStage("reading");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderQuestion(
    question,
    index,
    section
  ) {
    const key = answerKey(section, question, index);
    const selected = answers[key] || "";
    const correctAnswer = getCorrectAnswer(question);
    const correct =
      submitted &&
      isCorrectAnswer(question, selected);

    return (
      <div
        key={key}
        className={`rounded-2xl border p-4 ${
          submitted
            ? correct
              ? "border-questGreen/25 bg-questGreen/5"
              : "border-questRed/25 bg-questRed/5"
            : "border-white/5 bg-black/20"
        }`}
      >
        <div className="flex items-start gap-3">
          <span className="rounded-full bg-questGold/10 text-questGold w-8 h-8 flex items-center justify-center text-sm font-bold shrink-0">
            {index + 1}
          </span>

          <div className="flex-1">
            <p className="font-semibold text-white">
              {getQuestionText(question)}
            </p>

            <div className="grid grid-cols-1 gap-2 mt-4">
              {(question.options || []).map((option) => {
                let optionStyle =
                  "border-white/10 bg-black/20 text-gray-300 hover:border-questGold/40";

                if (
                  selected === option &&
                  !submitted
                ) {
                  optionStyle =
                    "border-questGold/60 bg-questGold/10 text-white";
                }

                if (
                  submitted &&
                  option === correctAnswer
                ) {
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
                    onClick={() =>
                      chooseAnswer(
                        section,
                        question,
                        index,
                        option
                      )
                    }
                    className={`option-button text-left border ${optionStyle}`}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span>{option}</span>

                      {submitted &&
                        option === correctAnswer && (
                          <CheckCircle2
                            size={18}
                            className="shrink-0"
                          />
                        )}

                      {submitted &&
                        selected === option &&
                        option !== correctAnswer && (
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
              <div className="mt-4">
                {!correct && (
                  <p className="text-sm text-questGreen">
                    Correct answer: {correctAnswer}
                  </p>
                )}

                <p className="text-sm text-gray-400 mt-2">
                  {question.explanation ||
                    "Review the relevant text or grammar rule before retrying."}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (submitted && result) {
    const sectionRows = [
      {
        label: "Reading",
        score: result.readingScore,
        weight: "30%"
      },
      {
        label: "Grammar",
        score: result.grammarScore,
        weight: "40%"
      },
      {
        label: "Writing checklist",
        score: result.writingScore,
        weight: "15%"
      },
      {
        label: "Speaking checklist",
        score: result.speakingScore,
        weight: "15%"
      }
    ];

    return (
      <div className="page-container">
        <section
          className={`panel border mb-8 ${
            result.passed
              ? "border-questGold/50"
              : "border-questRed/40"
          }`}
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-start">
            <div
              className={`rounded-2xl p-5 w-fit ${
                result.passed
                  ? "bg-questGold/10 text-questGold"
                  : "bg-questRed/10 text-questRed"
              }`}
            >
              {result.passed ? (
                <Crown size={42} />
              ) : (
                <Target size={42} />
              )}
            </div>

            <div className="flex-1">
              <p
                className={`eyebrow ${
                  result.passed
                    ? "text-questGold"
                    : "text-questRed"
                }`}
              >
                {result.passed
                  ? "Boss Defeated"
                  : "Boss Test Not Passed"}
              </p>

              <h1 className="text-4xl font-bold text-white mt-1">
                {result.totalScore}%
              </h1>

              <p className="text-gray-400 mt-2">
                Pass mark: {PASS_MARK}%
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                <span className="badge border border-questGold/20 bg-questGold/10 text-questGold">
                  +{result.xpEarned} XP
                </span>

                {result.passed && (
                  <span className="badge border border-questGreen/20 bg-questGreen/10 text-questGreen">
                    Test passed
                  </span>
                )}

                {result.passed &&
                  result.xpEarned === 0 && (
                    <span className="badge border border-white/10 bg-white/5 text-gray-400">
                      Boss XP already claimed
                    </span>
                  )}
              </div>

              {result.passed && (
                <div className="rounded-xl border border-questGold/30 bg-questGold/5 p-4 mt-5">
                  <div className="flex items-center gap-3">
                    <Trophy
                      size={24}
                      className="text-questGold"
                    />

                    <div>
                      <p className="font-bold text-white">
                        {BADGE_NAME}
                      </p>

                      <p className="text-sm text-gray-400">
                        {result.badgeAwarded
                          ? "New badge earned."
                          : "Badge already owned."}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {sectionRows.map((row) => (
            <div
              key={row.label}
              className="panel text-center"
            >
              <p
                className={`text-2xl font-bold ${
                  row.score >= PASS_MARK
                    ? "text-questGreen"
                    : "text-questRed"
                }`}
              >
                {row.score}%
              </p>

              <p className="text-sm text-white mt-1">
                {row.label}
              </p>

              <p className="text-xs text-gray-500 mt-1">
                Weight: {row.weight}
              </p>
            </div>
          ))}
        </section>

        {result.weakestTags.length > 0 && (
          <section className="panel border border-questRed/20 mb-6">
            <h2 className="text-lg font-bold text-white">
              Weakest Areas
            </h2>

            <div className="flex flex-wrap gap-2 mt-3">
              {result.weakestTags.map((tag) => (
                <span
                  key={tag}
                  className="badge border border-questRed/20 bg-questRed/10 text-questRed"
                >
                  {formatTag(tag)}
                </span>
              ))}
            </div>

            <p className="text-sm text-gray-300 mt-4">
              {result.recommendation}
            </p>
          </section>
        )}

        <section className="panel mb-6">
          <h2 className="text-lg font-bold text-white mb-4">
            Objective Answer Review
          </h2>

          <div className="space-y-4">
            {[
              ...result.readingRecords,
              ...result.grammarRecords
            ].map((record, index) => (
              <div
                key={`${record.section}-${record.question.id || index}`}
                className={`rounded-xl border p-4 ${
                  record.correct
                    ? "border-questGreen/20 bg-questGreen/5"
                    : "border-questRed/20 bg-questRed/5"
                }`}
              >
                <div className="flex items-start gap-3">
                  {record.correct ? (
                    <CheckCircle2
                      size={18}
                      className="text-questGreen shrink-0 mt-0.5"
                    />
                  ) : (
                    <XCircle
                      size={18}
                      className="text-questRed shrink-0 mt-0.5"
                    />
                  )}

                  <div>
                    <p className="font-semibold text-white">
                      {getQuestionText(record.question)}
                    </p>

                    {!record.correct && (
                      <>
                        <p className="text-sm text-questRed mt-2">
                          Your answer:{" "}
                          {record.selected || "No answer"}
                        </p>

                        <p className="text-sm text-questGreen mt-1">
                          Correct answer:{" "}
                          {record.correctAnswer}
                        </p>
                      </>
                    )}

                    <p className="text-sm text-gray-400 mt-2">
                      {record.question.explanation ||
                        "Review this skill before your next attempt."}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={resetTest}
            className="button-primary inline-flex items-center gap-2"
          >
            <RotateCcw size={17} />
            Retry Boss Test
          </button>
        </div>
      </div>
    );
  }

  const readingAnswered = countAnswered(
    "reading",
    readingQuestions
  );

  const grammarAnswered = countAnswered(
    "grammar",
    grammarQuestions
  );

  return (
    <div className="page-container">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-8">
        <div>
          <div className="flex items-center gap-2">
            <Crown
              size={21}
              className="text-questGold"
            />

            <p className="eyebrow text-questGold">
              Goethe Tower Challenge
            </p>
          </div>

          <h1 className="page-title mt-2">
            {getTestTitle(test)}
          </h1>

          <p className="page-description max-w-3xl">
            Complete reading, grammar, writing and speaking.
            You need {PASS_MARK}% to defeat the boss.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="badge border border-questGold/20 bg-questGold/10 text-questGold">
            Reward: +{BOSS_XP} XP
          </span>

          <span className="badge border border-questRed/20 bg-questRed/10 text-questRed">
            Pass: {PASS_MARK}%
          </span>

          {alreadyPassed && (
            <span className="badge border border-questGreen/20 bg-questGreen/10 text-questGreen">
              Previously passed
            </span>
          )}
        </div>
      </div>

      <section className="panel border border-questGold/20 mb-6">
        <div className="flex items-start gap-3">
          <ShieldCheck
            size={22}
            className="text-questGold shrink-0 mt-0.5"
          />

          <div>
            <p className="font-semibold text-white">
              Scoring
            </p>

            <p className="text-sm text-gray-400 mt-1">
              Reading counts for 30%, grammar 40%, writing
              checklist 15% and speaking checklist 15%.
              Checklist answers rely on honest self-assessment.
            </p>
          </div>
        </div>
      </section>

      {/* Stage navigation */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {STAGES.map((item, index) => {
          const Icon = item.icon;
          const active = stage === item.id;

          let status = "";

          if (item.id === "reading") {
            status = `${readingAnswered}/${readingQuestions.length}`;
          } else if (item.id === "grammar") {
            status = `${grammarAnswered}/${grammarQuestions.length}`;
          } else if (item.id === "writing") {
            status = `${
              Object.values(writingChecks).filter(Boolean)
                .length
            }/${writingChecklist.length}`;
          } else {
            status = `${
              Object.values(speakingChecks).filter(Boolean)
                .length
            }/${speakingChecklist.length}`;
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => goToStage(item.id)}
              className={`rounded-xl border p-4 text-left transition-colors ${
                active
                  ? "border-questGold/60 bg-questGold/10"
                  : "border-white/10 bg-black/20 hover:border-white/20"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <Icon
                  size={19}
                  className={
                    active
                      ? "text-questGold"
                      : "text-gray-500"
                  }
                />

                <span className="text-xs text-gray-500">
                  {status}
                </span>
              </div>

              <p
                className={`font-semibold mt-3 ${
                  active
                    ? "text-white"
                    : "text-gray-400"
                }`}
              >
                {index + 1}. {item.label}
              </p>
            </button>
          );
        })}
      </div>

      {/* Reading */}
      {stage === "reading" && (
        <div className="space-y-6">
          <section className="panel">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen
                size={20}
                className="text-questBlue"
              />

              <h2 className="text-lg font-bold text-white">
                Reading Text
              </h2>
            </div>

            {getReadingContext(readingSection) && (
              <div className="rounded-xl bg-questBlue/5 border border-questBlue/20 p-4 mb-5">
                <p className="text-sm text-gray-300">
                  {getReadingContext(readingSection)}
                </p>
              </div>
            )}

            <p className="text-gray-200 leading-8 whitespace-pre-line">
              {getReadingText(readingSection)}
            </p>
          </section>

          <section className="panel">
            <h2 className="text-lg font-bold text-white mb-5">
              Reading Questions
            </h2>

            <div className="space-y-5">
              {readingQuestions.map(
                (question, index) =>
                  renderQuestion(
                    question,
                    index,
                    "reading"
                  )
              )}
            </div>
          </section>
        </div>
      )}

      {/* Grammar */}
      {stage === "grammar" && (
        <section className="panel">
          <div className="flex items-center gap-2 mb-5">
            <Swords
              size={20}
              className="text-questPurple"
            />

            <h2 className="text-lg font-bold text-white">
              Grammar Challenge
            </h2>
          </div>

          <div className="space-y-5">
            {grammarQuestions.map(
              (question, index) =>
                renderQuestion(
                  question,
                  index,
                  "grammar"
                )
            )}
          </div>
        </section>
      )}

      {/* Writing */}
      {stage === "writing" && (
        <div className="space-y-6">
          <section className="panel border border-orange-400/20">
            <div className="flex items-center gap-2 mb-4">
              <ScrollText
                size={20}
                className="text-orange-400"
              />

              <h2 className="text-lg font-bold text-white">
                Writing Task
              </h2>
            </div>

            <p className="text-gray-200 leading-relaxed whitespace-pre-line">
              {getPromptText(writingSection)}
            </p>
          </section>

          <section className="panel">
            <label className="font-semibold text-white">
              Your response
            </label>

            <textarea
              value={writingResponse}
              onChange={(event) =>
                setWritingResponse(event.target.value)
              }
              rows={12}
              lang="de"
              spellCheck="true"
              placeholder="Schreiben Sie hier Ihren Text auf Deutsch..."
              className="w-full mt-3 resize-y rounded-xl bg-black/30 border border-white/10 px-4 py-4 text-gray-100 placeholder-gray-600 leading-relaxed focus:outline-none focus:border-orange-400/50"
            />

            <p className="text-xs text-gray-500 mt-2">
              Write your answer before completing the
              checklist.
            </p>
          </section>

          <ChecklistSection
            title="Writing Checklist"
            description="Check only the criteria your response genuinely meets."
            checklist={writingChecklist}
            checkedItems={writingChecks}
            onToggle={toggleWritingCheck}
            disabled={submitted}
          />
        </div>
      )}

      {/* Speaking */}
      {stage === "speaking" && (
        <div className="space-y-6">
          <section className="panel border border-orange-400/20">
            <div className="flex items-center gap-2 mb-4">
              <Mic
                size={20}
                className="text-orange-400"
              />

              <h2 className="text-lg font-bold text-white">
                Speaking Task
              </h2>
            </div>

            <p className="text-gray-200 leading-relaxed whitespace-pre-line">
              {getPromptText(speakingSection)}
            </p>
          </section>

          <section className="panel">
            <label className="font-semibold text-white">
              Preparation notes
            </label>

            <textarea
              value={speakingNotes}
              onChange={(event) =>
                setSpeakingNotes(event.target.value)
              }
              rows={5}
              lang="de"
              placeholder="Notieren Sie Stichpunkte, keine vollständigen Sätze..."
              className="w-full mt-3 resize-y rounded-xl bg-black/30 border border-white/10 px-4 py-4 text-gray-100 placeholder-gray-600 focus:outline-none focus:border-orange-400/50"
            />

            <div className="rounded-xl bg-black/20 border border-white/5 p-4 mt-4">
              <p className="text-sm font-semibold text-white">
                Speaking instructions
              </p>

              <p className="text-sm text-gray-400 mt-2">
                Speak aloud for approximately two minutes.
                Structure your answer, justify your position
                and finish with a short conclusion.
              </p>
            </div>
          </section>

          <ChecklistSection
            title="Speaking Checklist"
            description="Complete this checklist immediately after speaking aloud."
            checklist={speakingChecklist}
            checkedItems={speakingChecks}
            onToggle={toggleSpeakingCheck}
            disabled={submitted}
          />
        </div>
      )}

      {/* Bottom navigation */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mt-8">
        <button
          type="button"
          onClick={previousStage}
          disabled={stageIndex === 0}
          className="button-secondary inline-flex items-center justify-center gap-2 disabled:opacity-30"
        >
          <ChevronLeft size={17} />
          Previous Section
        </button>

        <div className="flex flex-col sm:flex-row gap-3">
          {stageIndex < STAGES.length - 1 ? (
            <button
              type="button"
              onClick={nextStage}
              className="button-primary inline-flex items-center justify-center gap-2"
            >
              Next Section
              <ChevronRight size={17} />
            </button>
          ) : (
            <button
              type="button"
              onClick={submitBossTest}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold border border-questGold/50 bg-questGold/10 text-questGold hover:bg-questGold/20 transition-colors"
            >
              <Crown size={19} />
              Submit Boss Test
            </button>
          )}
        </div>
      </div>

      <section className="rounded-xl border border-white/5 bg-black/20 p-4 mt-6">
        <div className="flex items-start gap-3">
          <LockKeyhole
            size={18}
            className="text-gray-500 shrink-0 mt-0.5"
          />

          <p className="text-xs text-gray-500">
            XP rewards effort, but only a score of{" "}
            {PASS_MARK}% or higher records this boss test as
            passed and awards the {BADGE_NAME} badge.
          </p>
        </div>
      </section>
    </div>
  );
}