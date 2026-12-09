import { useContext } from "react";
import { Link } from "react-router-dom";
import { GameContext } from "../context/GameContext";
import {
  BookOpen,
  Brain,
  Castle,
  CheckCircle2,
  ChevronRight,
  Circle,
  Crown,
  Headphones,
  Lock,
  Map,
  MessageCircle,
  PenLine,
  ScrollText,
  Shield,
  Sparkles,
  Swords,
  Volume2
} from "lucide-react";

const AREAS = [
  {
    id: "a1-village",
    name: "A1 Village",
    level: "A1",
    levels: "Levels 1–10",
    description:
      "Build the foundations: everyday vocabulary, basic sentences and simple communication.",
    status: "coming-soon",
    color: "gray",
    icon: Shield
  },
  {
    id: "a2-town",
    name: "A2 Town",
    level: "A2",
    levels: "Levels 11–25",
    description:
      "Connect ideas, describe past events and handle common grammar structures.",
    status: "coming-soon",
    color: "gray",
    icon: Castle
  },
  {
    id: "b1-city",
    name: "B1 City",
    level: "B1",
    levels: "Levels 26–45",
    description:
      "Develop independent communication with longer texts and clearer arguments.",
    status: "coming-soon",
    color: "gray",
    icon: Castle
  },
  {
    id: "b2-capital",
    name: "B2 Capital",
    level: "B2",
    levels: "Levels 46–70",
    description:
      "Practise complex reading, grammar, vocabulary and productive exam skills.",
    status: "demo",
    color: "blue",
    icon: Crown
  },
  {
    id: "exam-tower",
    name: "Goethe Exam Tower",
    level: "B2 Exam",
    levels: "Level 71+",
    description:
      "Face mixed challenges and prove your skills in the B2 Mini Boss Test.",
    status: "demo",
    color: "gold",
    icon: Swords
  }
];

const SKILLS = [
  {
    id: "b2-reading-demo",
    title: "B2 Reading",
    description: "Three hard German texts with exam-style questions.",
    path: "/reading",
    category: "Reading",
    icon: BookOpen,
    defaultState: "introduced"
  },
  {
    id: "b2-connectors-demo",
    title: "B2 Connectors",
    description: "Train contrast, reason, consequence and paired connectors.",
    path: "/grammar",
    category: "Grammar",
    icon: Brain,
    defaultState: "introduced"
  },
  {
    id: "b2-grammar-dungeon",
    title: "Grammar Dungeon",
    description: "Complete four rooms with 36 original B2 questions.",
    path: "/grammar",
    category: "Grammar",
    icon: Castle,
    defaultState: "introduced"
  },
  {
    id: "b2-grammar-lab",
    title: "Grammar Lab",
    description: "Study focused A2, B1 and B2 curriculum topics.",
    path: "/grammar-lab",
    category: "Grammar",
    icon: ScrollText,
    defaultState: "introduced"
  },
  {
    id: "b2-vocabulary",
    title: "B2 Vocabulary",
    description: "Master 100 useful words across ten serious topics.",
    path: "/vocabulary",
    category: "Vocabulary",
    icon: Sparkles,
    defaultState: "introduced"
  },
  {
    id: "b2-listening",
    title: "Listening Missions",
    description: "Listen to German speech and answer detail questions.",
    path: "/listening",
    category: "Listening",
    icon: Headphones,
    defaultState: "introduced"
  },
  {
    id: "b2-writing",
    title: "Writing Challenges",
    description: "Practise forum posts and formal emails with checklists.",
    path: "/writing",
    category: "Writing",
    icon: PenLine,
    defaultState: "introduced"
  },
  {
    id: "b2-speaking",
    title: "Speaking Challenges",
    description: "Prepare and rehearse structured B2 responses.",
    path: "/speaking",
    category: "Speaking",
    icon: Volume2,
    defaultState: "introduced"
  },
  {
    id: "b2-boss-test",
    title: "B2 Mini Boss Test",
    description: "Reading, grammar, writing and speaking. Pass mark: 75%.",
    path: "/boss-test",
    category: "Exam Strategy",
    icon: Swords,
    defaultState: "introduced"
  }
];

const STATE_STYLES = {
  locked: {
    label: "Locked",
    icon: Lock,
    badge: "bg-gray-500/10 text-gray-400 border-gray-500/20",
    border: "border-gray-700",
    iconBox: "bg-gray-500/10 text-gray-500"
  },
  introduced: {
    label: "Introduced",
    icon: Circle,
    badge: "bg-questBlue/10 text-questBlue border-questBlue/20",
    border: "border-questBlue/20",
    iconBox: "bg-questBlue/10 text-questBlue"
  },
  practising: {
    label: "Practising",
    icon: Brain,
    badge: "bg-questPurple/10 text-questPurple border-questPurple/20",
    border: "border-questPurple/30",
    iconBox: "bg-questPurple/10 text-questPurple"
  },
  competent: {
    label: "Competent",
    icon: Shield,
    badge: "bg-questGreen/10 text-questGreen border-questGreen/20",
    border: "border-questGreen/30",
    iconBox: "bg-questGreen/10 text-questGreen"
  },
  mastered: {
    label: "Mastered",
    icon: CheckCircle2,
    badge: "bg-questGold/10 text-questGold border-questGold/20",
    border: "border-questGold/30",
    iconBox: "bg-questGold/10 text-questGold"
  }
};

function getSkillState(save, skill) {
  const unlocked = save.unlockedSkills || [];
  const mastery = save.grammarMastery || {};

  if (
    skill.id === "b2-reading-demo" ||
    skill.id === "b2-connectors-demo" ||
    unlocked.includes(skill.id)
  ) {
    const record =
      mastery[skill.id] ||
      mastery[
        skill.id === "b2-connectors-demo"
          ? "b2-connectors-paired"
          : skill.id
      ];

    const attempts = record?.attempts || 0;
    const correct = record?.correct || 0;
    const accuracy = attempts ? (correct / attempts) * 100 : 0;

    if (record?.state === "mastered" || (attempts >= 30 && accuracy >= 90)) {
      return "mastered";
    }

    if (record?.state === "competent" || (attempts >= 20 && accuracy >= 75)) {
      return "competent";
    }

    if (record?.state === "practising" || attempts >= 5) {
      return "practising";
    }

    return "introduced";
  }

  /*
   * The B2 demo remains open in version 1, so its core activity cards
   * are introduced rather than locked even if they are not yet stored
   * in unlockedSkills.
   */
  return skill.defaultState || "locked";
}

function getAreaStyle(area) {
  if (area.color === "blue") {
    return {
      border: "border-questBlue/30",
      icon: "bg-questBlue/10 text-questBlue",
      level: "text-questBlue",
      badge: "bg-questBlue/10 text-questBlue border-questBlue/20"
    };
  }

  if (area.color === "gold") {
    return {
      border: "border-questGold/30",
      icon: "bg-questGold/10 text-questGold",
      level: "text-questGold",
      badge: "bg-questGold/10 text-questGold border-questGold/20"
    };
  }

  return {
    border: "border-gray-700",
    icon: "bg-gray-500/10 text-gray-500",
    level: "text-gray-400",
    badge: "bg-gray-500/10 text-gray-400 border-gray-500/20"
  };
}

export default function SkillMap() {
  const { save } = useContext(GameContext);

  const skillStates = SKILLS.map((skill) => ({
    ...skill,
    state: getSkillState(save, skill)
  }));

  const counts = skillStates.reduce(
    (result, skill) => {
      result[skill.state] += 1;
      return result;
    },
    {
      locked: 0,
      introduced: 0,
      practising: 0,
      competent: 0,
      mastered: 0
    }
  );

  return (
    <div className="page-container">
      <div className="mb-8">
        <div className="flex items-center gap-2">
          <Map className="text-questBlue" size={20} />
          <p className="eyebrow text-questBlue">World Progression</p>
        </div>

        <h1 className="page-title mt-2">Skill Map</h1>

        <p className="page-description max-w-3xl">
          Travel from A1 Village to the Goethe Exam Tower. The B2 demo
          remains open, regardless of your current player level.
        </p>
      </div>

      {/* Progress rule */}
      <div className="panel border border-questGold/20 mb-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="rounded-2xl bg-questGold/10 p-3 text-questGold w-fit">
            <Crown size={28} />
          </div>

          <div className="flex-1">
            <h2 className="text-lg font-bold text-white">
              XP shows effort. Tests prove your level.
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              Complete practice quests to earn XP, then pass boss tests
              to prove progress. XP alone does not raise your German
              proficiency.
            </p>
          </div>

          <div className="flex gap-3">
            <div className="rounded-xl bg-black/20 border border-white/5 px-4 py-3 text-center">
              <p className="text-xl font-bold text-questGold">{save.xp}</p>
              <p className="text-xs text-gray-500">XP</p>
            </div>

            <div className="rounded-xl bg-black/20 border border-white/5 px-4 py-3 text-center">
              <p className="text-xl font-bold text-questBlue">
                {save.germanLevel}
              </p>
              <p className="text-xs text-gray-500">Level</p>
            </div>
          </div>
        </div>
      </div>

      {/* World path */}
      <section className="mb-10">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <p className="eyebrow text-questPurple">Quest World</p>
            <h2 className="text-2xl font-bold text-white mt-1">
              A1 Village to Goethe Exam Tower
            </h2>
          </div>

          <span className="badge bg-questBlue/10 text-questBlue border border-questBlue/20">
            B2 Demo Open
          </span>
        </div>

        <div className="space-y-3">
          {AREAS.map((area, index) => {
            const Icon = area.icon;
            const style = getAreaStyle(area);
            const isDemo = area.status === "demo";

            return (
              <div key={area.id}>
                <div
                  className={`panel border ${style.border} ${
                    isDemo ? "panel-hover" : "opacity-70"
                  }`}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div
                      className={`rounded-2xl p-3 w-fit ${style.icon}`}
                    >
                      <Icon size={28} />
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-bold text-white">
                          {area.name}
                        </h3>

                        <span
                          className={`badge border ${style.badge}`}
                        >
                          {area.level}
                        </span>

                        <span className="text-xs text-gray-500">
                          {area.levels}
                        </span>
                      </div>

                      <p className="text-sm text-gray-400 mt-2">
                        {area.description}
                      </p>
                    </div>

                    {isDemo ? (
                      <div className="flex items-center gap-2 text-sm font-semibold text-questGreen">
                        <CheckCircle2 size={17} />
                        Playable Demo
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Lock size={16} />
                        Coming Soon
                      </div>
                    )}
                  </div>
                </div>

                {index < AREAS.length - 1 && (
                  <div className="h-5 w-px bg-gray-700 ml-7" />
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* State legend */}
      <section className="mb-6">
        <p className="eyebrow text-questGreen">Skill Mastery</p>
        <h2 className="text-2xl font-bold text-white mt-1 mb-4">
          B2 Demo Skills
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-5">
          {Object.entries(STATE_STYLES).map(([state, style]) => {
            const Icon = style.icon;

            return (
              <div
                key={state}
                className="rounded-xl bg-black/20 border border-white/5 p-3"
              >
                <div className="flex items-center gap-2">
                  <Icon size={15} className="text-gray-400" />
                  <span className="text-xs text-gray-400">
                    {style.label}
                  </span>
                </div>
                <p className="text-xl font-bold text-white mt-2">
                  {counts[state]}
                </p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {skillStates.map((skill) => {
            const SkillIcon = skill.icon;
            const style = STATE_STYLES[skill.state];
            const StateIcon = style.icon;
            const locked = skill.state === "locked";

            const cardContent = (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div className={`rounded-xl p-3 ${style.iconBox}`}>
                    <SkillIcon size={23} />
                  </div>

                  <span
                    className={`badge border inline-flex items-center gap-1.5 ${style.badge}`}
                  >
                    <StateIcon size={12} />
                    {style.label}
                  </span>
                </div>

                <p className="text-xs text-gray-500 mt-4">
                  {skill.category}
                </p>

                <h3 className="text-lg font-bold text-white mt-1">
                  {skill.title}
                </h3>

                <p className="text-sm text-gray-400 mt-2 min-h-10">
                  {skill.description}
                </p>

                <div className="flex items-center justify-between mt-5">
                  <span className="text-xs text-gray-500">
                    {locked ? "Complete prerequisites first" : "Open quest"}
                  </span>

                  {locked ? (
                    <Lock size={17} className="text-gray-600" />
                  ) : (
                    <ChevronRight size={18} className="text-questBlue" />
                  )}
                </div>
              </>
            );

            if (locked) {
              return (
                <div
                  key={skill.id}
                  className={`panel border ${style.border} opacity-60`}
                >
                  {cardContent}
                </div>
              );
            }

            return (
              <Link
                key={skill.id}
                to={skill.path}
                className={`panel panel-hover border ${style.border}`}
              >
                {cardContent}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Mastery explanation */}
      <div className="panel mt-8">
        <div className="flex items-start gap-3">
          <MessageCircle
            className="text-questPurple shrink-0 mt-1"
            size={22}
          />

          <div>
            <h2 className="text-lg font-bold text-white">
              How mastery develops
            </h2>

            <p className="text-sm text-gray-400 mt-2">
              A skill becomes <strong className="text-white">practising</strong>{" "}
              after at least 5 tracked attempts. It becomes{" "}
              <strong className="text-white">competent</strong> after at
              least 20 attempts with 75% accuracy. Harder checkpoints and
              future content can move it to mastered.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}