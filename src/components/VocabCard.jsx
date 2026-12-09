import { useState } from "react";
import { Check, Eye, EyeOff, Star } from "lucide-react";

export default function VocabCard({ word, mastered = false, onToggle }) {
  const [showMeaning, setShowMeaning] = useState(false);
  const display = word.article ? `${word.article} ${word.german}` : word.german;

  return (
    <article
      className={`panel flex h-full flex-col p-5 ${
        mastered ? "border-emerald-400/30 bg-emerald-400/5" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{word.topic}</p>
          <p className="mt-1 text-xl font-bold text-white">{display}</p>
          {word.plural && <p className="text-sm text-slate-400">Plural: die {word.plural}</p>}
        </div>
        {mastered && <Check size={20} className="shrink-0 text-emerald-300" />}
      </div>

      <p className="prose-german mt-3 flex-1 text-base">{word.exampleGerman}</p>

      {showMeaning && (
        <p className="mt-3 rounded-xl border border-sky-400/20 bg-sky-400/10 p-3 text-sm text-sky-100">
          {word.english}
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setShowMeaning((value) => !value)}
          className="button-secondary px-3 py-2 text-sm"
        >
          {showMeaning ? <EyeOff size={15} /> : <Eye size={15} />}
          {showMeaning ? "Hide meaning" : "Show meaning"}
        </button>
        <button
          type="button"
          onClick={() => onToggle(word.id)}
          className={`${mastered ? "button-secondary" : "button-primary"} px-3 py-2 text-sm`}
        >
          <Star size={15} />
          {mastered ? "Unmark" : "Mastered"}
        </button>
      </div>
    </article>
  );
}