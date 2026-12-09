import { useContext, useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Gauge,
  Info,
  Moon,
  Save,
  Settings as SettingsIcon,
  Sun,
  Trash2,
  Upload,
  User,
  Volume2,
  VolumeX
} from "lucide-react";
import { GameContext } from "../context/GameContext";
import { isSpeechAvailable, speakGerman, stopSpeaking } from "../utils/speech";

const SPEED_OPTIONS = [
  { value: 0.75, label: "Slow", hint: "0.75x · for careful listening" },
  { value: 0.9, label: "Relaxed", hint: "0.9x · slightly below natural" },
  { value: 1, label: "Natural", hint: "1x · exam speed" },
  { value: 1.15, label: "Fast", hint: "1.15x · stretch practice" }
];

const SAMPLE_SENTENCE =
  "Obwohl die Aufgabe schwierig war, hat sie das Problem schnell gelöst.";

const DEFAULT_SAVE = {
  playerName: "Learner",
  xp: 0,
  germanLevel: "A1",
  rank: "Beginner",
  completedQuests: [],
  passedTests: [],
  masteredWords: [],
  mistakeTags: {},
  unlockedSkills: ["a1-basics", "b2-reading-demo", "b2-connectors-demo"],
  writingAttempts: [],
  speakingAttempts: [],
  listeningAttempts: [],
  grammarMastery: {},
  settings: { darkMode: true, audioSpeed: 1 }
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
    // localStorage may be blocked.
  }
}

function isValidSave(candidate) {
  return (
    candidate &&
    typeof candidate === "object" &&
    !Array.isArray(candidate) &&
    typeof candidate.playerName === "string" &&
    Array.isArray(candidate.completedQuests)
  );
}

function applyDarkMode(enabled) {
  const root = document.documentElement;

  if (enabled) {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
}

export default function Settings() {
  const game = useContext(GameContext);
  const { save } = game;

  const settings = {
    darkMode: true,
    audioSpeed: 1,
    ...(save.settings || {})
  };

  const [draftName, setDraftName] = useState(save.playerName || "Learner");
  const [darkMode, setDarkMode] = useState(settings.darkMode !== false);
  const [audioSpeed, setAudioSpeed] = useState(Number(settings.audioSpeed) || 1);
  const [message, setMessage] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [importError, setImportError] = useState("");

  const fileInputRef = useRef(null);
  const speechSupported = isSpeechAvailable();

  useEffect(() => {
    applyDarkMode(darkMode);
  }, [darkMode]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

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

  function showMessage(type, text) {
    setMessage({ type, text });
    window.setTimeout(() => setMessage(null), 3500);
  }

  function saveSettings() {
    const cleanName = draftName.trim() || "Learner";

    const nextSave = {
      ...save,
      playerName: cleanName,
      settings: {
        ...settings,
        darkMode,
        audioSpeed
      }
    };

    commitSave(nextSave);
    setDraftName(cleanName);
    showMessage("success", "Settings saved.");
  }

  function testVoice() {
    if (!speechSupported) return;

    stopSpeaking();
    speakGerman(SAMPLE_SENTENCE, { rate: audioSpeed });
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
    showMessage("success", "Save file downloaded.");
  }

  function handleImportFile(event) {
    const file = event.target.files?.[0];
    setImportError("");

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));

        if (!isValidSave(parsed)) {
          setImportError(
            "That file is not a valid Deutsch Quest save. It must contain playerName and completedQuests."
          );
          return;
        }

        const confirmed = window.confirm(
          `Import save for "${parsed.playerName}" with ${parsed.xp || 0} XP? This replaces your current progress.`
        );

        if (!confirmed) return;

        const merged = {
          ...DEFAULT_SAVE,
          ...parsed,
          settings: {
            ...DEFAULT_SAVE.settings,
            ...(parsed.settings || {})
          }
        };

        commitSave(merged);
        setDraftName(merged.playerName);
        setDarkMode(merged.settings.darkMode !== false);
        setAudioSpeed(Number(merged.settings.audioSpeed) || 1);
        showMessage("success", "Save imported successfully.");
      } catch {
        setImportError("Could not read that file. Make sure it is a .json export.");
      }
    };

    reader.readAsText(file);
    event.target.value = "";
  }

  function resetProgress() {
    stopSpeaking();

    if (typeof game.resetProgress === "function") {
      game.resetProgress();
    } else if (typeof game.resetSave === "function") {
      game.resetSave();
    } else if (typeof game.reset === "function") {
      game.reset();
    } else {
      commitSave({ ...DEFAULT_SAVE });
    }

    try {
      const key = findStorageKey(save);
      if (key) {
        localStorage.setItem(key, JSON.stringify(DEFAULT_SAVE));
      }
    } catch {
      // Ignore storage errors.
    }

    setDraftName(DEFAULT_SAVE.playerName);
    setDarkMode(true);
    setAudioSpeed(1);
    setConfirmReset(false);
    showMessage("success", "Progress reset. You are back at A1 with 0 XP.");
  }

  return (
    <div className="page-container">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-8">
        <div>
          <div className="flex items-center gap-2">
            <SettingsIcon size={20} className="text-gray-400" />
            <p className="eyebrow text-gray-400">Configuration</p>
          </div>

          <h1 className="page-title mt-2">Settings</h1>

          <p className="page-description max-w-3xl">
            Adjust your player profile, display and audio preferences, and
            manage your saved progress.
          </p>
        </div>

        <button
          type="button"
          onClick={saveSettings}
          className="button-primary inline-flex items-center justify-center gap-2"
        >
          <Save size={17} />
          Save Settings
        </button>
      </div>

      {message && (
        <div
          className={`rounded-xl border p-4 mb-6 flex items-center gap-3 ${
            message.type === "success"
              ? "border-questGreen/30 bg-questGreen/10 text-questGreen"
              : "border-questRed/30 bg-questRed/10 text-questRed"
          }`}
        >
          {message.type === "success" ? (
            <CheckCircle2 size={18} />
          ) : (
            <AlertTriangle size={18} />
          )}
          <p className="text-sm font-semibold">{message.text}</p>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)] gap-6">
        <main className="space-y-6">
          {/* Player */}
          <section className="panel">
            <div className="flex items-center gap-2 mb-4">
              <User size={20} className="text-questBlue" />
              <h2 className="text-lg font-bold text-white">Player</h2>
            </div>

            <label className="text-sm font-semibold text-gray-300">
              Player name
            </label>

            <input
              type="text"
              value={draftName}
              onChange={(event) => setDraftName(event.target.value)}
              maxLength={24}
              placeholder="Learner"
              className="w-full max-w-md mt-2 rounded-xl bg-black/30 border border-white/10 px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-questBlue/50"
            />

            <p className="text-xs text-gray-500 mt-2">
              Shown on the Dashboard and Profile. Up to 24 characters.
            </p>
          </section>

          {/* Display */}
          <section className="panel">
            <div className="flex items-center gap-2 mb-4">
              {darkMode ? (
                <Moon size={20} className="text-questPurple" />
              ) : (
                <Sun size={20} className="text-questGold" />
              )}
              <h2 className="text-lg font-bold text-white">Display</h2>
            </div>

            <button
              type="button"
              onClick={() => setDarkMode((current) => !current)}
              className="w-full rounded-xl border border-white/10 bg-black/20 p-4 flex items-center justify-between gap-4 hover:border-white/20 transition-colors"
            >
              <div className="text-left">
                <p className="font-semibold text-white">Dark mode</p>
                <p className="text-sm text-gray-400 mt-1">
                  Deutsch Quest is designed dark-first. Light mode is
                  experimental.
                </p>
              </div>

              <span
                className={`relative inline-flex h-7 w-12 shrink-0 rounded-full transition-colors ${
                  darkMode ? "bg-questPurple" : "bg-gray-600"
                }`}
              >
                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
                    darkMode ? "left-6" : "left-1"
                  }`}
                />
              </span>
            </button>
          </section>

          {/* Audio */}
          <section className="panel">
            <div className="flex items-center gap-2 mb-4">
              <Gauge size={20} className="text-cyan-400" />
              <h2 className="text-lg font-bold text-white">Audio</h2>
            </div>

            <p className="text-sm text-gray-400 mb-4">
              Speed for listening missions, vocabulary and speaking prompts.
            </p>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {SPEED_OPTIONS.map((option) => {
                const active = audioSpeed === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setAudioSpeed(option.value)}
                    className={`rounded-xl border p-4 text-left transition-colors ${
                      active
                        ? "border-cyan-400/60 bg-cyan-400/10"
                        : "border-white/10 bg-black/20 hover:border-white/20"
                    }`}
                  >
                    <p
                      className={`font-semibold ${
                        active ? "text-white" : "text-gray-300"
                      }`}
                    >
                      {option.label}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{option.hint}</p>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl bg-black/20 border border-white/5 p-4 mt-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">Voice test</p>
                  <p className="text-xs text-gray-500 mt-1">
                    “{SAMPLE_SENTENCE}”
                  </p>
                </div>

                {speechSupported ? (
                  <button
                    type="button"
                    onClick={testVoice}
                    className="button-secondary inline-flex items-center gap-2 text-sm"
                  >
                    <Volume2 size={16} />
                    Play Sample
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-2 text-sm text-questGold">
                    <VolumeX size={16} />
                    Speech unavailable
                  </span>
                )}
              </div>

              {!speechSupported && (
                <p className="text-xs text-gray-500 mt-3">
                  Your browser has no speech synthesis. Listening missions will
                  show transcripts instead. Chrome and Edge usually include a
                  German voice.
                </p>
              )}
            </div>
          </section>

          {/* Save data */}
          <section className="panel">
            <div className="flex items-center gap-2 mb-4">
              <Download size={20} className="text-questGreen" />
              <h2 className="text-lg font-bold text-white">Save Data</h2>
            </div>

            <p className="text-sm text-gray-400 mb-5">
              Progress is stored in this browser only. Export a backup before
              clearing browser data or switching devices.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={exportSave}
                className="button-secondary inline-flex items-center justify-center gap-2"
              >
                <Download size={17} />
                Export Save (.json)
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="button-secondary inline-flex items-center justify-center gap-2"
              >
                <Upload size={17} />
                Import Save
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportFile}
                className="hidden"
              />
            </div>

            {importError && (
              <p className="text-sm text-questRed mt-3">{importError}</p>
            )}
          </section>

          {/* Danger zone */}
          <section className="panel border border-questRed/30">
            <div className="flex items-center gap-2 mb-4">
              <Trash2 size={20} className="text-questRed" />
              <h2 className="text-lg font-bold text-white">Reset Progress</h2>
            </div>

            <p className="text-sm text-gray-400">
              Deletes XP, completed quests, passed tests, mastered words,
              mistake data and all attempts. This cannot be undone.
            </p>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-questRed/40 bg-questRed/10 px-5 py-3 font-semibold text-questRed hover:bg-questRed/20 transition-colors"
              >
                <Trash2 size={17} />
                Reset All Progress
              </button>
            ) : (
              <div className="rounded-xl border border-questRed/40 bg-questRed/5 p-4 mt-5">
                <div className="flex items-start gap-3">
                  <AlertTriangle size={20} className="text-questRed shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">
                      Are you sure?
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      You currently have {save.xp || 0} XP and{" "}
                      {(save.completedQuests || []).length} completed quests.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 mt-4">
                  <button
                    type="button"
                    onClick={resetProgress}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-questRed px-5 py-3 font-semibold text-white hover:bg-questRed/80 transition-colors"
                  >
                    <Trash2 size={17} />
                    Yes, reset everything
                  </button>

                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="button-secondary inline-flex items-center justify-center gap-2"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </section>
        </main>

        <aside className="space-y-6">
          <section className="panel">
            <div className="flex items-center gap-2 mb-3">
              <Info size={20} className="text-questBlue" />
              <h2 className="font-bold text-white">Current Save</h2>
            </div>

            <div className="space-y-3 text-sm">
              {[
                { label: "Player", value: save.playerName || "Learner" },
                { label: "XP", value: save.xp || 0 },
                { label: "German level", value: save.germanLevel || "A1" },
                { label: "Rank", value: save.rank || "Beginner" },
                {
                  label: "Completed quests",
                  value: (save.completedQuests || []).length
                },
                {
                  label: "Passed tests",
                  value: (save.passedTests || []).length
                },
                {
                  label: "Mastered words",
                  value: (save.masteredWords || []).length
                }
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-3"
                >
                  <span className="text-gray-400">{row.label}</span>
                  <span className="text-white font-semibold">{row.value}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="panel">
            <h2 className="font-bold text-white mb-3">About Deutsch Quest</h2>

            <p className="text-sm text-gray-400">
              Version 1 · browser-only MVP. No account, no server, no paid
              services. Content is original and written for Goethe B2
              preparation.
            </p>

            <p className="text-sm text-gray-500 mt-3">
              Planned for version 2: cloud sync, more A1–B2 content, real
              audio, speech recognition, spaced repetition and a full mock
              exam.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}