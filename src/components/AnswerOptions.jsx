import { CheckCircle2, XCircle } from "lucide-react";

const letters = ["A", "B", "C", "D", "E", "F"];

export default function AnswerOptions({ question, selected, onSelect, revealed = false }) {
  return (
    <div className="grid gap-3">
      {question.options.map((option, index) => {
        const isSelected = selected === option;
        const isCorrect = option === question.correctAnswer;

        let classes = "option-button";

        if (revealed && isCorrect) {
          classes += " border-emerald-400/60 bg-emerald-400/15 text-emerald-100";
        } else if (revealed && isSelected && !isCorrect) {
          classes += " border-rose-400/60 bg-rose-400/15 text-rose-100";
        } else if (isSelected) {
          classes += " border-sky-400/70 bg-sky-400/15 text-white";
        }

        return (
          <button
            key={option}
            type="button"
            disabled={revealed}
            onClick={() => onSelect(question.id, option)}
            className={`${classes} flex items-start gap-3 disabled:cursor-default`}
          >
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/20 text-xs font-bold">
              {letters[index] || index + 1}
            </span>
            <span className="flex-1 leading-6">{option}</span>
            {revealed && isCorrect && <CheckCircle2 size={20} className="shrink-0 text-emerald-300" />}
            {revealed && isSelected && !isCorrect && (
              <XCircle size={20} className="shrink-0 text-rose-300" />
            )}
          </button>
        );
      })}
    </div>
  );
}