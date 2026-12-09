import { CheckCircle2, XCircle } from "lucide-react";
import ProgressBar from "./ProgressBar";

export default function ChecklistFeedback({ title = "Checklist", checks = [], percentage = 0, passMark = 70 }) {
  const passed = percentage >= passMark;

  return (
    <section className="rounded-2xl border border-white/10 bg-black/20 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <span className={`text-sm font-semibold ${passed ? "text-emerald-300" : "text-rose-300"}`}>
          {percentage}% · {passed ? "pass" : `needs ${passMark}%`}
        </span>
      </div>

      <div className="mt-3">
        <ProgressBar
          value={percentage}
          max={100}
          showNumbers={false}
          label="Checklist score"
          colour={passed ? "from-emerald-400 to-sky-400" : "from-rose-400 to-amber-400"}
        />
      </div>

      <ul className="mt-4 space-y-2">
        {checks.map((check) => (
          <li
            key={check.id || check.label}
            className={`flex items-start gap-3 rounded-xl border p-3 ${
              check.passed
                ? "border-emerald-400/20 bg-emerald-400/5"
                : "border-rose-400/20 bg-rose-400/5"
            }`}
          >
            {check.passed ? (
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-300" />
            ) : (
              <XCircle size={18} className="mt-0.5 shrink-0 text-rose-300" />
            )}
            <div>
              <p className="font-medium text-slate-200">{check.label}</p>
              {check.detail && <p className="text-sm text-slate-400">{check.detail}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}