import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  BookOpen,
  Castle,
  FlaskConical,
  GraduationCap,
  Headphones,
  Home,
  LayoutDashboard,
  Map,
  Menu,
  Mic,
  PenLine,
  Settings,
  Swords,
  User,
  X,
  Zap
} from "lucide-react";
import { useGame } from "../context/GameContext";
import { getGameLevel } from "../utils/progress";

const links = [
  { to: "/", label: "Home", icon: Home },
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/skill-map", label: "Skill Map", icon: Map },
  { to: "/reading", label: "Reading", icon: BookOpen },
  { to: "/grammar", label: "Grammar", icon: Swords },
  { to: "/grammar-lab", label: "Grammar Lab", icon: FlaskConical },
  { to: "/vocabulary", label: "Vocabulary", icon: GraduationCap },
  { to: "/writing", label: "Writing", icon: PenLine },
  { to: "/speaking", label: "Speaking", icon: Mic },
  { to: "/listening", label: "Listening", icon: Headphones },
  { to: "/boss-test", label: "Boss Test", icon: Castle },
  { to: "/profile", label: "Profile", icon: User },
  { to: "/settings", label: "Settings", icon: Settings }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { save } = useGame();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
      isActive
        ? "bg-sky-400/15 text-sky-200 shadow-glowBlue"
        : "text-slate-400 hover:bg-white/5 hover:text-white"
    }`;

  const navList = (
    <nav className="flex flex-col gap-1">
      {links.map((link) => (
        <NavLink key={link.to} to={link.to} end={link.to === "/"} className={linkClass}>
          <link.icon size={18} />
          {link.label}
        </NavLink>
      ))}
    </nav>
  );

  const playerBox = (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <p className="truncate font-bold text-white">{save.playerName}</p>
      <p className="mt-1 text-xs text-slate-400">
        {save.germanLevel} · {save.rank}
      </p>
      <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-amber-200">
        <Zap size={15} />
        {save.xp} XP · Lv. {getGameLevel(save.xp)}
      </p>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-white/10 lg:bg-panel/80 lg:px-4 lg:py-6">
        <div className="mb-6 px-2">
          <p className="eyebrow">A1 → B2</p>
          <p className="text-2xl font-black text-white">Deutsch Quest</p>
        </div>
        {navList}
        <div className="mt-auto pt-6">{playerBox}</div>
      </aside>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-panel/95 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <div>
            <p className="text-lg font-black text-white">Deutsch Quest</p>
            <p className="text-xs text-slate-400">
              {save.germanLevel} · {save.xp} XP
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-white"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div className="border-t border-white/10 px-4 py-4">
            {navList}
            <div className="mt-4">{playerBox}</div>
          </div>
        )}
      </header>
    </>
  );
}