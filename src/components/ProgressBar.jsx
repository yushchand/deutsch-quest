export default function ProgressBar({
  value = 0,
  max = 100,
  label,
  colour = "from-sky-400 to-indigo-500",
  showNumbers = true
}) {
  const safeMax = Math.max(1, Number(max || 1));
  const safeValue = Math.min(safeMax, Math.max(0, Number(value || 0)));
  const percentage = Math.round((safeValue / safeMax) * 100);

  return (
    <div className="w-full">
      {(label || showNumbers) && (
        <div className="mb-2 flex items-center justify-between gap-3 text-sm">
          <span className="font-medium text-slate-300">{label || "Progress"}</span>
          {showNumbers && (
            <span className="text-slate-400">
              {safeValue}/{safeMax}
            </span>
          )}
        </div>
      )}
      <div
        className="h-2.5 overflow-hidden rounded-full bg-black/30"
        role="progressbar"
        aria-valuenow={safeValue}
        aria-valuemin={0}
        aria-valuemax={safeMax}
      >
        <div
          className={`h-full rounded-full bg-gradient-to-r ${colour} transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}