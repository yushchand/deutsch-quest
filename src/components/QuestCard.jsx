import { ArrowRight, CheckCircle2, Lock, Play, Swords } from "lucide-react";
import { Link } from "react-router-dom";
import Badge from "./Badge";

export default function QuestCard({
  title,
  description,
  path,
  onClick,
  reward,
  type = "Quest",
  difficulty,
  completed = false,
  locked = false,
  icon: Icon = Swords
}) {
  const content = (
    <article className={`panel h-full p-5 ${locked ? "cursor-not-allowed opacity-60" : "panel-hover"}`}>
      <div className="flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-sky-300">
            {locked ? <Lock size={22} /> : <Icon size={22} />}
          </div>
          {completed ? (
            <Badge variant="green" icon={CheckCircle2}>
              Completed
            </Badge>
          ) : locked ? (
            <Badge locked>Locked</Badge>
          ) : (
            <Badge variant="blue" icon={Play}>
              {type}
            </Badge>
          )}
        </div>

        <h3 className="mt-5 text-xl font-bold text-white">{title}</h3>
        <p className="mt-2 flex-1 leading-6 text-slate-400">{description}</p>

        <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
          {difficulty && <span className="badge">{difficulty}</span>}
          {reward ? <span className="badge border-amber-400/20 text-amber-200">+{reward} XP</span> : null}
        </div>

        {!locked && (
          <span className="mt-4 inline-flex items-center gap-1 font-semibold text-sky-300">
            {completed ? "Play again" : "Start"} <ArrowRight size={16} />
          </span>
        )}
      </div>
    </article>
  );

  if (locked) return <div>{content}</div>;

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className="block h-full w-full text-left">
        {content}
      </button>
    );
  }

  return (
    <Link to={path || "/"} className="block h-full">
      {content}
    </Link>
  );
}