const accents = {
  sky: "from-sky-400/20 to-sky-400/0 text-sky-300",
  purple: "from-violet-400/20 to-violet-400/0 text-violet-300",
  green: "from-emerald-400/20 to-emerald-400/0 text-emerald-300",
  gold: "from-amber-400/20 to-amber-400/0 text-amber-300",
  red: "from-rose-400/20 to-rose-400/0 text-rose-300"
};

export default function StatCard({ label, value, description, icon: Icon, accent = "sky" }) {
  return (
    <article className="panel relative overflow-hidden p-5">
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${
          accents[accent] || accents.sky
        }`}
      />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-400">{label}</p>
          <p className="mt-1 text-2xl font-black text-white">{value}</p>
          {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
        </div>
        {Icon && (
          <div className="rounded-xl border border-white/10 bg-black/20 p-2.5">
            <Icon size={21} />
          </div>
        )}
      </div>
    </article>
  );
}