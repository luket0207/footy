import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./game/home/home";
import TeamSelection from "./game/teamSelection/teamSelection";

const NotFound = () => <div>404</div>;

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/team-selection" element={<TeamSelection />} />

      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}
