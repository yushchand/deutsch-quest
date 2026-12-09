import { useContext, useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Lightbulb,
  Mic,
  MicOff,
  Pause,
  Play,
  RotateCcw,
  Square,
  Target,
  Timer,
  Trophy,
  Volume2,
  XCircle
} from "lucide-react";
import { GameContext } from "../context/GameContext";
import * as speakingData from "../data/speakingPrompts";
import { speakGerman, stopSpeaking, isSpeechAvailable } from "../utils/speech";

const COMPLETION_XP = 40;
const PASS_MARK = 70;
const DEFAULT_PREP_SECONDS = 60;
const DEFAULT_SPEAK_SECONDS = 120;

function resolvePrompts() {
  const candidates = [
    speakingData.speakingPrompts,
    speakingData.prompts,
    speakingData.default
  ];

  for (const candidate of candidates) {
    if (Array.isArray(candidate) && candidate.length > 0) {
      return candidate;
    }
  }

  return [];
}

function getTitle(prompt) {
  return prompt.title || prompt.name || prompt.topic || "Speaking Task";
}

function getTask(prompt) {
  return (
    prompt.prompt ||
    prompt.task ||
    prompt.taskGerman ||
    prompt.instructions ||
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

function getPromptType(prompt) {
  return prompt.type || prompt.format || prompt.taskType || "B2 Speaking";
}

function getPrepSeconds(prompt) {
  return (
    prompt.preparationSeconds ||
    prompt.prepSeconds ||
    prompt.preparationTime ||
    DEFAULT_PREP_SECONDS
  );
}

function getSpeakSeconds(prompt) {
  return (
    prompt.speakingSeconds ||
    prompt.speakSeconds ||
    prompt.speakingTime ||
    prompt.durationSeconds ||
    DEFAULT_SPEAK_SECONDS
  );
}

function getChecklist(prompt) {
  const raw =
    prompt.checklist ||
    prompt.criteria ||
    prompt.requirements ||
    prompt.taskPoints ||
    [];

  const items = raw.map((item, index) => {
    if (typeof item === "string") {
      return { id: `criterion-${index + 1}`, label: item };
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

  if (items.length > 0) return items;

  return [
    { id: "default-1", label: "I introduced the topic in one clear sentence." },
    { id: "default-2", label: "I addressed every point of the task." },
    { id: "default-3", label: "I used at least three connectors (obwohl, deshalb, allerdings ...)." },
    { id: "default-4", label: "I expressed and justified my own opinion." },
    { id: "default-5", label: "I spoke for the full time without long silences." },
    { id: "default-6", label: "I finished with a clear conclusion." }
  ];
}

function getUsefulPhrases(prompt) {
  const raw =
    prompt.usefulPhrases ||
    prompt.phrases ||
    prompt.supportPhrases ||
    prompt.languageSupport ||
    [];

  if (raw.length > 0) {
    return raw.map((phrase) =>
      typeof phrase === "string"
        ? { german: phrase, english: "" }
        : {
            german: phrase.german || phrase.phrase || phrase.text || "",
            english: phrase.english || phrase.translation || ""
          }
    );
  }

  return [
    { german: "Zunächst möchte ich sagen, dass ...", english: "First of all I would like to say that ..." },
    { german: "Ein wichtiger Aspekt ist meiner Meinung nach ...", english: "In my opinion an important aspect is ..." },
    { german: "Einerseits ..., andererseits ...", english: "On the one hand ..., on the other hand ..." },
    { german: "Das lässt sich damit begründen, dass ...", english: "This can be justified by the fact that ..." },
    { german: "Abschließend möchte ich betonen, dass ...", english: "Finally I would like to stress that ..." }
  ];
}

function getKeyVocabulary(prompt) {
  return prompt.keyVocabulary || prompt.vocabulary || prompt.wordBank || [];
}

function formatSeconds(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = String(Math.max(0, totalSeconds % 60)).padStart(2, "0");
  return `${minutes}:${seconds}`;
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
    // localStorage may be unavailable.
  }
}

function updateSpeakingTags(currentTags, passedRatio, spokeFullTime) {
  const nextTags = { ...(currentTags || {}) };
  const practisedAt = new Date().toISOString();

  const results = [
    { tag: "connectors", correct: passedRatio >= 0.7 },
    { tag: "author_opinion", correct: passedRatio >= 0.6 },
    { tag: "formal_style", correct: spokeFullTime }
  ];

  results.forEach((result) => {
    const old = nextTags[result.tag] || {};
    const attempts = (old.attempts || 0) + 1;
    const correct = (old.correct || 0) + (result.correct ? 1 : 0);
    const incorrect = (old.incorrect || 0) + (result.correct ? 0 : 1);

    let masteryState = "introduced";
    if (attempts >= 30 && correct / attempts >= 0.9) masteryState = "mastered";
    else if (attempts >= 20 && correct / attempts >= 0.75) masteryState = "competent";
    else if (attempts >= 5) masteryState = "practising";

    nextTags[result.tag] = {
      ...old,
      attempts,
      correct,
      incorrect,
      recentAccuracy: Math.round((correct / attempts) * 100),
      lastPractised: practisedAt,
      currentStreak: result.correct ? (old.currentStreak || 0) + 1 : 0,
      masteryState
    };
  });

  return nextTags;
}

export default function SpeakingChallenge() {
  const game = useContext(GameContext);
  const { save } = game;

  const prompts = useMemo(() => resolvePrompts(), []);
  const [selectedId, setSelectedId] = useState(prompts[0]?.id || "");

  const [phase, setPhase] = useState("idle"); // idle | prep | speaking | assess
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [paused, setPaused] = useState(false);
  const [spokenSeconds, setSpokenSeconds] = useState(0);

  const [checkedItems, setCheckedItems] = useState({});
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);

  // Optional local recording
  const [recording, setRecording] = useState(false);
  const [recordingUrl, setRecordingUrl] = useState("");
  const [recorderError, setRecorderError] = useState("");
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const selectedPrompt =
    prompts.find((prompt) => prompt.id === selectedId) || prompts[0];

  const prepSeconds = selectedPrompt ? getPrepSeconds(selectedPrompt) : DEFAULT_PREP_SECONDS;
  const speakSeconds = selectedPrompt ? getSpeakSeconds(selectedPrompt) : DEFAULT_SPEAK_SECONDS;

  // Countdown timer
  useEffect(() => {
    if (phase !== "prep" && phase !== "speaking") return undefined;
    if (paused) return undefined;

    const timer = setInterval(() => {
      setSecondsLeft((current) => {
        if (current <= 1) {
          clearInterval(timer);
          return 0;
        }
        return current - 1;
      });

      if (phase === "speaking") {
        setSpokenSeconds((current) => current + 1);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [phase, paused]);

  // Phase transitions when the clock reaches zero
  useEffect(() => {
    if (secondsLeft !== 0) return;

    if (phase === "prep") {
      setPhase("speaking");
      setSecondsLeft(speakSeconds);
      setSpokenSeconds(0);
    } else if (phase === "speaking") {
      stopRecording();
      setPhase("assess");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft]);

  // Clean up speech and recorder on unmount
  useEffect(() => {
    return () => {
      stopSpeaking();
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  if (!selectedPrompt) {
    return (
      <div className="page-container">
        <div className="panel">
          <h1 className="page-title">Speaking Challenge</h1>
          <p className="page-description mt-2">
            No speaking prompts were found. Check that{" "}
            <code className="text-questBlue">src/data/speakingPrompts.js</code>{" "}
            exports an array called{" "}
            <code className="text-questBlue">speakingPrompts</code>.
          </p>
        </div>
      </div>
    );
  }

  const checklist = getChecklist(selectedPrompt);
  const usefulPhrases = getUsefulPhrases(selectedPrompt);
  const keyVocabulary = getKeyVocabulary(selectedPrompt);
  const completedQuests = save.completedQuests || [];
  const questId = `speaking-${selectedPrompt.id}`;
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
    stopSpeaking();
    stopRecording();
    setSelectedId(id);
    setPhase("idle");
    setSecondsLeft(0);
    setSpokenSeconds(0);
    setPaused(false);
    setCheckedItems({});
    setNotes("");
    setSubmitted(false);
    setResult(null);
    setRecordingUrl("");
    setRecorderError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startPreparation() {
    setPhase("prep");
    setSecondsLeft(prepSeconds);
    setPaused(false);
    setSpokenSeconds(0);
    setSubmitted(false);
    setResult(null);
  }

  function skipToSpeaking() {
    setPhase("speaking");
    setSecondsLeft(speakSeconds);
    setSpokenSeconds(0);
    setPaused(false);
  }

  function finishSpeaking() {
    stopRecording();
    setPhase("assess");
    setPaused(false);
  }

  function resetTask() {
    stopSpeaking();
    stopRecording();
    setPhase("idle");
    setSecondsLeft(0);
    setSpokenSeconds(0);
    setPaused(false);
    setCheckedItems({});
    setSubmitted(false);
    setResult(null);
    setRecordingUrl("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function startRecording() {
    setRecorderError("");

    if (!navigator.mediaDevices || typeof MediaRecorder === "undefined") {
      setRecorderError(
        "Recording is not supported in this browser. Use the timer and checklist instead."
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setRecordingUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((track) => track.stop());
      };

      recorder.start();
      mediaRecorderRef.current = recorder;
      setRecording(true);
    } catch {
      setRecorderError(
        "Microphone access was denied. You can still practise with the timer and checklist."
      );
    }
  }

  function stopRecording() {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
    }
    setRecording(false);
  }

  function toggleChecklistItem(id) {
    if (submitted) return;

    setCheckedItems((current) => ({
      ...current,
      [id]: !current[id]
    }));
  }

  function submitAssessment() {
    const checkedCount = checklist.filter((item) => checkedItems[item.id]).length;
    const spokeFullTime = spokenSeconds >= speakSeconds * 0.8;

    const totalCriteria = checklist.length + 1; // +1 for speaking time
    const passedCriteria = checkedCount + (spokeFullTime ? 1 : 0);
    const percentage = totalCriteria
      ? Math.round((passedCriteria / totalCriteria) * 100)
      : 0;
    const passed = percentage >= PASS_MARK;

    const xpEarned = passed && !alreadyCompleted ? COMPLETION_XP : 0;

    const attempt = {
      id: `${selectedPrompt.id}-${Date.now()}`,
      promptId: selectedPrompt.id,
      promptTitle: getTitle(selectedPrompt),
      type: getPromptType(selectedPrompt),
      spokenSeconds,
      targetSeconds: speakSeconds,
      checkedCriteria: checklist
        .filter((item) => checkedItems[item.id])
        .map((item) => item.id),
      notes,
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
      speakingAttempts: [...(save.speakingAttempts || []), attempt],
      mistakeTags: updateSpeakingTags(
        save.mistakeTags,
        totalCriteria ? passedCriteria / totalCriteria : 0,
        spokeFullTime
      )
    };

    commitSave(nextSave);

    const weakAreas = [];
    if (!spokeFullTime) weakAreas.push("speaking_fluency");
    if (checkedCount < checklist.length * 0.7) weakAreas.push("task_coverage");

    setResult({
      percentage,
      passed,
      xpEarned,
      checkedCount,
      totalChecklist: checklist.length,
      spokeFullTime,
      spokenSeconds,
      weakAreas
    });

    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openNextPrompt() {
    const currentIndex = prompts.findIndex(
      (prompt) => prompt.id === selectedPrompt.id
    );
    const nextIndex = (currentIndex + 1) % prompts.length;
    selectPrompt(prompts[nextIndex].id);
  }

  const totalPhaseSeconds = phase === "prep" ? prepSeconds : speakSeconds;
  const timerProgress = totalPhaseSeconds
    ? Math.round(((totalPhaseSeconds - secondsLeft) / totalPhaseSeconds) * 100)
    : 0;

  return (
    <div className="page-container">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-8">
        <div>
          <div className="flex items-center gap-2">
            <Mic size={20} className="text-orange-400" />
            <p className="eyebrow text-orange-400">Spoken German</p>
          </div>

          <h1 className="page-title mt-2">Speaking Challenge</h1>

          <p className="page-description max-w-3xl">
            Prepare, speak against the clock and assess yourself with an
            exam-style checklist. Everything stays in your browser.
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
          const complete = completedQuests.includes(`speaking-${prompt.id}`);

          return (
            <button
              key={prompt.id}
              type="button"
              onClick={() => selectPrompt(prompt.id)}
              className={`panel panel-hover text-left border ${
                active ? "border-orange-400/60" : "border-white/5"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-xs font-semibold text-gray-500">
                  TASK {index + 1}
                </span>
                {complete && <CheckCircle2 size={18} className="text-questGreen" />}
              </div>

              <h2 className="font-bold text-white mt-3">{getTitle(prompt)}</h2>
              <p className="text-sm text-gray-400 mt-2">{getPromptType(prompt)}</p>

              <div className="flex flex-wrap gap-2 mt-4">
                <span className="badge border border-orange-400/20 bg-orange-400/10 text-orange-400">
                  {prompt.level || prompt.cefrLevel || "B2"}
                </span>
                <span className="badge border border-white/10 bg-white/5 text-gray-400">
                  {formatSeconds(getSpeakSeconds(prompt))} speaking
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
                {result.passed ? "Task Completed" : "More Practice Needed"}
              </p>

              <h2 className="text-3xl font-bold text-white mt-1">
                {result.percentage}%
              </h2>

              <p className="text-gray-400 mt-2">
                {result.checkedCount} of {result.totalChecklist} checklist points ·
                spoke {formatSeconds(result.spokenSeconds)} of{" "}
                {formatSeconds(speakSeconds)}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                <span className="badge border border-questGold/20 bg-questGold/10 text-questGold">
                  +{result.xpEarned} XP
                </span>
                {result.spokeFullTime ? (
                  <span className="badge border border-questGreen/20 bg-questGreen/10 text-questGreen">
                    Good speaking length
                  </span>
                ) : (
                  <span className="badge border border-questRed/20 bg-questRed/10 text-questRed">
                    Speak longer next time
                  </span>
                )}
                {result.passed && alreadyCompleted && (
                  <span className="badge border border-white/10 bg-white/5 text-gray-400">
                    Completion XP already claimed
                  </span>
                )}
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
                  onClick={resetTask}
                  className="button-secondary inline-flex items-center gap-2"
                >
                  <RotateCcw size={17} />
                  Try Again
                </button>
                <button
                  type="button"
                  onClick={openNextPrompt}
                  className="button-primary inline-flex items-center gap-2"
                >
                  Next Task
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)] gap-6">
        <main className="space-y-6">
          {/* Task card */}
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
                  {selectedPrompt.level || selectedPrompt.cefrLevel || "B2"}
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
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Aufgabe
                </p>
                {isSpeechAvailable() && (
                  <button
                    type="button"
                    onClick={() => speakGerman(getTask(selectedPrompt))}
                    className="inline-flex items-center gap-1.5 text-sm text-questBlue hover:text-questBlue/80 transition-colors"
                  >
                    <Volume2 size={16} />
                    Listen
                  </button>
                )}
              </div>
              <p className="text-gray-200 whitespace-pre-line leading-relaxed mt-2">
                {getTask(selectedPrompt)}
              </p>
            </div>
          </section>

          {/* Timer card */}
          <section className="panel">
            <div className="flex items-center gap-2 mb-5">
              <Timer size={20} className="text-questGold" />
              <h2 className="text-lg font-bold text-white">Exam Timer</h2>
            </div>

            {phase === "idle" && (
              <div className="text-center py-8">
                <p className="text-gray-400 mb-6">
                  Preparation: {formatSeconds(prepSeconds)} · Speaking:{" "}
                  {formatSeconds(speakSeconds)}
                </p>
                <button
                  type="button"
                  onClick={startPreparation}
                  className="button-primary inline-flex items-center gap-2"
                >
                  <Play size={18} />
                  Start Preparation
                </button>
              </div>
            )}

            {(phase === "prep" || phase === "speaking") && (
              <div>
                <div className="text-center py-6">
                  <p
                    className={`eyebrow ${
                      phase === "prep" ? "text-questBlue" : "text-orange-400"
                    }`}
                  >
                    {phase === "prep" ? "Preparation Time" : "Speak Now"}
                  </p>
                  <p
                    className={`text-6xl font-bold mt-2 ${
                      secondsLeft <= 10 ? "text-questRed" : "text-white"
                    }`}
                  >
                    {formatSeconds(secondsLeft)}
                  </p>
                  {phase === "speaking" && (
                    <p className="text-sm text-gray-500 mt-2">
                      Spoken: {formatSeconds(spokenSeconds)}
                    </p>
                  )}
                </div>

                <div className="h-2 rounded-full bg-black/40 overflow-hidden">
                  <div
                    className={`h-full ${
                      phase === "prep" ? "bg-questBlue" : "bg-orange-400"
                    }`}
                    style={{ width: `${timerProgress}%` }}
                  />
                </div>

                <div className="flex flex-wrap justify-center gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setPaused((current) => !current)}
                    className="button-secondary inline-flex items-center gap-2"
                  >
                    {paused ? <Play size={17} /> : <Pause size={17} />}
                    {paused ? "Resume" : "Pause"}
                  </button>

                  {phase === "prep" ? (
                    <button
                      type="button"
                      onClick={skipToSpeaking}
                      className="button-primary inline-flex items-center gap-2"
                    >
                      Start Speaking
                      <ChevronRight size={17} />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={finishSpeaking}
                      className="button-primary inline-flex items-center gap-2"
                    >
                      <Square size={16} />
                      Finish
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={resetTask}
                    className="button-secondary inline-flex items-center gap-2"
                  >
                    <RotateCcw size={17} />
                    Reset
                  </button>
                </div>
              </div>
            )}

            {phase === "assess" && (
              <div className="text-center py-6">
                <CheckCircle2
                  size={40}
                  className="text-questGreen mx-auto mb-3"
                />
                <p className="text-white font-semibold">
                  You spoke for {formatSeconds(spokenSeconds)}
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  Now complete the self-assessment below.
                </p>
              </div>
            )}

            {/* Optional recorder */}
            <div className="rounded-xl bg-black/20 border border-white/5 p-4 mt-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Optional self-recording
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Recorded in your browser only. Nothing is uploaded or stored.
                  </p>
                </div>

                {!recording ? (
                  <button
                    type="button"
                    onClick={startRecording}
                    className="button-secondary inline-flex items-center gap-2 text-sm"
                  >
                    <Mic size={16} />
                    Record
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={stopRecording}
                    className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-xl border border-questRed/40 bg-questRed/10 text-questRed"
                  >
                    <MicOff size={16} />
                    Stop
                  </button>
                )}
              </div>

              {recorderError && (
                <p className="text-xs text-questRed mt-3">{recorderError}</p>
              )}

              {recordingUrl && (
                <audio
                  controls
                  src={recordingUrl}
                  className="w-full mt-4"
                />
              )}
            </div>
          </section>

          {/* Self-assessment */}
          {phase === "assess" && !submitted && (
            <section className="panel">
              <div className="flex items-center gap-2 mb-2">
                <ClipboardCheck size={20} className="text-questGreen" />
                <h2 className="text-lg font-bold text-white">
                  Self-Assessment
                </h2>
              </div>

              <p className="text-sm text-gray-400 mb-4">
                Check an item only if you genuinely did it.
              </p>

              <div className="space-y-3">
                {checklist.map((item) => {
                  const checked = Boolean(checkedItems[item.id]);

                  return (
                    <button
                      key={item.id}
                      type="button"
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
                        <span className={checked ? "text-gray-200" : "text-gray-400"}>
                          {item.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5">
                <label className="text-sm font-semibold text-white">
                  Notes for next time (optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  rows={3}
                  placeholder="Words I lacked, structures to revise..."
                  className="w-full mt-2 resize-y rounded-xl bg-black/30 border border-white/10 px-4 py-3 text-gray-100 placeholder-gray-600 focus:outline-none focus:border-orange-400/50"
                />
              </div>

              <button
                type="button"
                onClick={submitAssessment}
                className="button-primary w-full mt-5 inline-flex items-center justify-center gap-2"
              >
                <CheckCircle2 size={18} />
                Submit Assessment
              </button>
            </section>
          )}
        </main>

        {/* Support panel */}
        <aside className="space-y-6">
          <section className="panel">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb size={20} className="text-questGold" />
              <h2 className="text-lg font-bold text-white">Useful Phrases</h2>
            </div>

            <div className="space-y-3">
              {usefulPhrases.map((phrase, index) => (
                <div
                  key={`${phrase.german}-${index}`}
                  className="rounded-xl bg-black/20 border border-white/5 p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm text-gray-200">{phrase.german}</p>
                    {isSpeechAvailable() && (
                      <button
                        type="button"
                        onClick={() => speakGerman(phrase.german)}
                        className="text-questBlue shrink-0 hover:text-questBlue/80 transition-colors"
                        title="Listen"
                      >
                        <Volume2 size={15} />
                      </button>
                    )}
                  </div>
                  {phrase.english && (
                    <p className="text-xs text-gray-500 mt-1">{phrase.english}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {keyVocabulary.length > 0 && (
            <section className="panel">
              <h2 className="font-bold text-white mb-3">Key Vocabulary</h2>
              <div className="flex flex-wrap gap-2">
                {keyVocabulary.map((word, index) => {
                  const label =
                    typeof word === "string"
                      ? word
                      : word.word || word.german || word.term || `Word ${index + 1}`;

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

          <section className="panel">
            <h2 className="font-bold text-white mb-3">Exam Strategy</h2>
            <ol className="space-y-3">
              {[
                "Use the preparation time to note 4 or 5 keywords, not full sentences.",
                "Open with one clear sentence that names the topic.",
                "Give a reason after every opinion: Das liegt daran, dass ...",
                "If you lose a word, paraphrase instead of stopping.",
                "Close deliberately: Abschließend lässt sich sagen, dass ..."
              ].map((tip, index) => (
                <li key={tip} className="flex gap-3">
                  <span className="rounded-full bg-orange-400/10 text-orange-400 w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">
                    {index + 1}
                  </span>
                  <p className="text-sm text-gray-400">{tip}</p>
                </li>
              ))}
            </ol>
          </section>
        </aside>
      </div>

      {/* Navigation */}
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