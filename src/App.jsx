import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import SkillMap from "./pages/SkillMap";
import ReadingArena from "./pages/ReadingArena";
import GrammarDungeon from "./pages/GrammarDungeon";
import GrammarLab from "./pages/GrammarLab";
import Vocabulary from "./pages/Vocabulary";
import WritingChallenge from "./pages/WritingChallenge";
import SpeakingChallenge from "./pages/SpeakingChallenge";
import ListeningMission from "./pages/ListeningMission";
import BossTest from "./pages/BossTest";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/skill-map" element={<SkillMap />} />
        <Route path="/reading" element={<ReadingArena />} />
        <Route path="/grammar" element={<GrammarDungeon />} />
        <Route path="/grammar-lab" element={<GrammarLab />} />
        <Route path="/vocabulary" element={<Vocabulary />} />
        <Route path="/writing" element={<WritingChallenge />} />
        <Route path="/speaking" element={<SpeakingChallenge />} />
        <Route path="/listening" element={<ListeningMission />} />
        <Route path="/boss-test" element={<BossTest />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}