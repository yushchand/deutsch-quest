import { Lock } from "lucide-react";
import { Link } from "react-router-dom";
import Badge from "./Badge";

const stateVariant = {
  locked: "default",
  introduced: "blue",
  practising: "purple",
  competent: "green",
  mastered: "gold"
};

export default function SkillNode({ name, description, state = "introduced", path, icon: Icon }) {
  const locked = state === "locked";

  const inner = (
    <div
      className={`rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition ${
        locked ? "opacity-60" : "hover:-translate-y-0.5 hover:bg-white/[0.06]"
      }`}
    >
      <div className="flex items-center justify-between">
        {locked ? <Lock size={20} className="text-slate-500" /> : Icon && <Icon size={20} className="text-sky-300" />}
        <Badge variant={stateVariant[state] || "default"} locked={locked}>
          {state}
        </Badge>
      </div>
      <p className="mt-3 font-bold text-white">{name}</p>
      {description && <p className="mt-1 text-sm text-slate-400">{description}</p>}
    </div>
  );

  if (locked || !path) return inner;

  return <Link to={path}>{inner}</Link>;
}