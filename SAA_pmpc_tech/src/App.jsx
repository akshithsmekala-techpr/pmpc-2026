import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import MainPageFormat from "./MainPage/MainPageFormat";
import GamePage from "./games/GamePage";
import Game6 from "./games/Game6";

function App() {

  // 🔒 stage progression
  const [stage, setStage] = useState(0);

  return (
    <Routes>

      {/* 🏠 MAIN MENU */}
      <Route
        path="/"
        element={<MainPageFormat stage={stage} />}
      />

      {/* 🎮 GAMES 1–5 */}
      <Route
        path="/game/:id"
        element={<GamePage stage={stage} setStage={setStage} />}
      />

      {/* 🪙 GAME 6 (Coin Factory) */}
      <Route
        path="/game/6"
        element={<Game6 setStage={setStage} />}
      />

    </Routes>
  );
}

export default App;