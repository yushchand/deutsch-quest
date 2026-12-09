import { Award, Lock } from "lucide-react";

const variants = {
  default: "border-white/10 bg-white/5 text-slate-300",
  green: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
  blue: "border-sky-400/25 bg-sky-400/10 text-sky-200",
  purple: "border-violet-400/25 bg-violet-400/10 text-violet-200",
  gold: "border-amber-400/30 bg-amber-400/10 text-amber-200",
  red: "border-rose-400/25 bg-rose-400/10 text-rose-200",
  cyan: "border-cyan-400/25 bg-cyan-400/10 text-cyan-200",
  orange: "border-orange-400/25 bg-orange-400/10 text-orange-200"
};

export default function Badge({ children, variant = "default", locked = false, icon: Icon }) {
  const DisplayIcon = locked ? Lock : Icon || Award;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${
        variants[variant] || variants.default
      }`}
    >
      <DisplayIcon size={13} aria-hidden="true" />
      {children}
    </span>
  );
}