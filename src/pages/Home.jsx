import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { GameContext } from "../context/GameContext";
import { Sword, Map, Zap, RotateCcw, Star, BookOpen } from "lucide-react";

export default function Home() {
  const { save, resetProgress } = useContext(GameContext);
  const navigate = useNavigate();

  function handleReset() {
    if (
      window.confirm(
        "Reset all progress? This cannot be undone."
      )
    ) {
      resetProgress();
    }
  }

  const isReturning = save.xp > 0 || save.completedQuests.length > 0;

  return (
    <div className="min-h-screen bg-void flex flex-col items-center justify-center px-4 py-16">
      {/* Hero */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 bg-panel border border-questBlue/30 rounded-full px-4 py-1.5 mb-6">
          <Zap size={14} className="text-questGold" />
          <span className="eyebrow text-questBlue">
            A1 → B2 · Goethe Exam Prep
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-4">
          <span className="text-white">Deutsch</span>{" "}
          <span className="text-questBlue">Quest</span>
        </h1>

        <p className="page-description text-lg mb-2">
          Train from A1 to B2 through exam-style German quests.
        </p>

        {isReturning && (
          <div className="inline-flex items-center gap-2 mt-3 bg-panelLight border border-questGold/30 rounded-full px-4 py-1.5">
            <Star size={13} className="text-questGold" />
            <span className="text-sm text-questGold font-medium">
              Welcome back, {save.playerName}! · {save.xp} XP · {save.germanLevel}
            </span>
          </div>
        )}
      </div>

      {/* Main buttons */}
      <div className="w-full max-w-sm flex flex-col gap-3 mb-10">
        <button
          onClick={() => navigate(isReturning ? "/dashboard" : "/dashboard")}
          className="button-primary flex items-center justify-center gap-2 py-4 text-lg"
        >
          <Sword size={20} />
          {isReturning ? "Continue Quest" : "Start Quest"}
        </button>

        <button
          onClick={() => navigate("/skill-map")}
          className="button-secondary flex items-center justify-center gap-2 py-3"
        >
          <Map size={18} />
          Skill Map
        </button>

        <button
          onClick={() => navigate("/boss-test")}
          className="flex items-center justify-center gap-2 py-3 rounded-xl font-semibold border border-questGold/40 text-questGold bg-questGold/5 hover:bg-questGold/10 transition-colors"
        >
          <Zap size={18} />
          B2 Demo Boss Test
        </button>

        <button
          onClick={() => navigate("/reading")}
          className="flex items-center justify-center gap-2 py-3 rounded-xl font-semibold border border-questBlue/30 text-questBlue bg-questBlue/5 hover:bg-questBlue/10 transition-colors"
        >
          <BookOpen size={18} />
          B2 Reading Arena
        </button>
      </div>

      {/* Quick stat strip */}
      {isReturning && (
        <div className="w-full max-w-sm grid grid-cols-3 gap-3 mb-10">
          {[
            { label: "XP", value: save.xp },
            { label: "Level", value: save.germanLevel },
            {
              label: "Quests",
              value: save.completedQuests.length
            }
          ].map((stat) => (
            <div
              key={stat.label}
              className="panel text-center py-3"
            >
              <p className="text-xl font-bold text-white">
                {stat.value}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Area cards */}
      <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
        {[
          {
            title: "Reading Arena",
            desc: "Hard B2 texts. 5 questions each.",
            color: "questBlue",
            border: "border-questBlue/30",
            path: "/reading"
          },
          {
            title: "Grammar Dungeon",
            desc: "4 rooms. 36 original B2 questions.",
            color: "questPurple",
            border: "border-questPurple/30",
            path: "/grammar"
          },
          {
            title: "Grammar Lab",
            desc: "Study A2→B2 by topic.",
            color: "questGreen",
            border: "border-questGreen/30",
            path: "/grammar-lab"
          },
          {
            title: "Vocabulary",
            desc: "100 B2 words in 10 topics.",
            color: "questGold",
            border: "border-questGold/30",
            path: "/vocabulary"
          },
          {
            title: "Writing Challenge",
            desc: "Forum posts and formal emails.",
            color: "orange-400",
            border: "border-orange-400/30",
            path: "/writing"
          },
          {
            title: "Listening Mission",
            desc: "German audio + comprehension.",
            color: "cyan-400",
            border: "border-cyan-400/30",
            path: "/listening"
          }
        ].map((card) => (
          <button
            key={card.title}
            onClick={() => navigate(card.path)}
            className={`panel panel-hover text-left p-4 border ${card.border}`}
          >
            <p className={`font-bold text-${card.color} mb-1`}>
              {card.title}
            </p>
            <p className="text-sm text-gray-400">{card.desc}</p>
          </button>
        ))}
      </div>

      {/* Reset */}
      <button
        onClick={handleReset}
        className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-questRed transition-colors"
      >
        <RotateCcw size={12} />
        Reset all progress
      </button>
    </div>
  );
}