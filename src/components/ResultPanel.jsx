import { ArrowRight, CheckCircle2, RotateCcw, Target, Trophy, XCircle, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import Badge from "./Badge";
import ProgressBar from "./ProgressBar";
import { formatTag } from "../utils/progress";

export default function ResultPanel({
  title = "Quest complete",
  score,
  total,
  percentage,
  passed,
  passMark = 70,
  xp = 0,
  details = [],
  weakTags = [],
  recommendation,
  unlockedWords = [],
  onRetry,
  children
}) {
  return (
    <section className="panel p-6 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="eyebrow">Result</span>
          <h2 className="mt-1 text-2xl font-black text-white">{title}</h2>
        </div>
        <Badge variant={passed ? "green" : "red"} icon={passed ? Trophy : XCircle}>
          {passed ? "Passed" : "Not passed"} · pass mark {passMark}%
        </Badge>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
          <p className="text-sm text-slate-400">Score</p>
          <p className="mt-1 text-2xl font-black text-white">
            {score}/{total}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
          <p className="text-sm text-slate-400">Accuracy</p>
          <p className="mt-1 text-2xl font-black text-white">{percentage}%</p>
        </div>
        <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4">
          <p className="flex items-center gap-1 text-sm text-amber-200">
            <Zap size={15} /> XP earned
          </p>
          <p className="mt-1 text-2xl font-black text-amber-100">+{xp}</p>
        </div>
      </div>

      <div className="mt-5">
        <ProgressBar
          value={percentage}
          max={100}
          label="Accuracy"
          colour={passed ? "from-emerald-400 to-sky-400" : "from-rose-400 to-amber-400"}
        />
      </div>

      {weakTags.length > 0 && (
        <div className="mt-6 rounded-2xl border border-rose-400/20 bg-rose-400/10 p-4">
          <p className="flex items-center gap-2 font-semibold text-rose-100">
            <Target size={17} />
            Weakness detected: {weakTags.map(formatTag).join(", ")}.
          </p>
          {recommendation && (
            <p className="mt-1 text-sm text-rose-100/80">Recommended: {recommendation.title}.</p>
          )}
        </div>
      )}

      {unlockedWords.length > 0 && (
        <div className="mt-6">
          <p className="text-sm font-semibold text-slate-300">Vocabulary unlocked</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {unlockedWords.map((word) => (
              <Badge key={word} variant="blue">
                {word}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {details.length > 0 && (
        <div className="mt-6">
          <h3 className="text-lg font-bold text-white">Explanations</h3>
          <ol className="mt-3 space-y-3">
            {details.map((detail, index) => (
              <li
                key={detail.questionId || index}
                className={`rounded-2xl border p-4 ${
                  detail.correct
                    ? "border-emerald-400/20 bg-emerald-400/5"
                    : "border-rose-400/20 bg-rose-400/5"
                }`}
              >
                <div className="flex items-start gap-3">
                  {detail.correct ? (
                    <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-emerald-300" />
                  ) : (
                    <XCircle size={20} className="mt-0.5 shrink-0 text-rose-300" />
                  )}
                  <div className="min-w-0">
                    {detail.prompt && (
                      <p className="font-semibold text-white">
                        {index + 1}. {detail.prompt}
                      </p>
                    )}
                    {!detail.correct && (
                      <p className="mt-1 text-sm text-slate-400">
                        Your answer: <span className="text-rose-200">{detail.selected || "none"}</span>
                      </p>
                    )}
                    <p className="mt-1 text-sm text-slate-300">
                      Correct: <span className="text-emerald-200">{detail.correctAnswer}</span>
                    </p>
                    {detail.explanation && (
                      <p className="mt-2 text-sm leading-6 text-slate-400">{detail.explanation}</p>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      {children}

      <div className="mt-6 flex flex-wrap gap-3">
        {onRetry && (
          <button type="button" onClick={onRetry} className="button-secondary">
            <RotateCcw size={17} />
            Try again
          </button>
        )}
        {recommendation && (
          <Link to={recommendation.path} className="button-primary">
            {recommendation.title}
            <ArrowRight size={17} />
          </Link>
        )}
        <Link to="/dashboard" className="button-secondary">
          Dashboard
        </Link>
      </div>
    </section>
  );
}