import React, { useState } from "react";
import Welcome from "../pages/Welcome.jsx";
import Game from "../pages/Game.jsx";


export default function App() {
  const [screen, setScreen] = useState("welcome");
  return screen === "welcome" ? (
    <Welcome onStart={() => setScreen("game")} />
  ) : (
    <Game onExit={() => setScreen("welcome")} />
  );
}