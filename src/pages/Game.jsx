import React, { useMemo, useState } from "react";
import Board from "../components/Board.jsx";
import { build34Tiles, tileLabel, rollDie, TILE_TYPES } from "../logic/tiles.js";
import { pickRandomQuestion, pickRandomSign, pickRandomLight, pickRandomCard } from "../logic/content.js";
import { QuestionModal, SignModal, LightModal, RandomModal } from "../components/Modals.jsx";

export default function Game({ onExit }) {
  const tiles = useMemo(build34Tiles, []);
  const [pos, setPos] = useState(0);
  const [last, setLast] = useState(null);
  const [log, setLog] = useState(["¡Bienvenido al tablero!"]);
  const [modal, setModal] = useState(null); // { type, payload }
  const [points, setPoints] = useState(0);

  function addLog(msg){ setLog(g => [msg, ...g].slice(0,8)); }
  function addPoints(v){ setPoints(p => p + v); }

  function move() {
    if (modal) return; // evita tirar si hay modal abierto
    const d = rollDie();
    setLast(d);
    const np = (pos + d) % tiles.length;
    setPos(np);
    const landed = tiles[np];
    addLog(`Dado: ${d}. Casilla ${np + 1}: ${tileLabel(landed)}.`);

    // Resuelve tipo de casilla
    switch (landed) {
      case TILE_TYPES.SALIDA:
        addLog("¡Salida! +1 punto por buena actitud.");
        addPoints(1);
        break;
      case TILE_TYPES.PREGUNTA:
        setModal({ type: "QUESTION", payload: pickRandomQuestion("A1") });
        break;
      case TILE_TYPES.SENAL:
        setModal({ type: "SIGN", payload: pickRandomSign() });
        break;
      case TILE_TYPES.SEMAFORO:
        setModal({ type: "LIGHT", payload: pickRandomLight() });
        break;
      case TILE_TYPES.AZAR:
        setModal({ type: "RANDOM", payload: pickRandomCard() });
        break;
      case TILE_TYPES.RETEN:
        addLog("Retén: descansas un turno (sin puntos).");
        break;
      case TILE_TYPES.BONUS:
        addLog("Cruce responsable: +2 puntos.");
        addPoints(2);
        break;
    }
  }

  function handleAnswerQuestion(idx){
    const q = modal?.payload;
    if (idx === q?.correctIndex){
      addLog("✅ ¡Correcto! +2 puntos");
      addPoints(2);
    } else if (idx !== null){
      addLog("❌ Incorrecto. ¡Sigue practicando!");
    }
    setModal(null);
  }

  function handleAccept(delta=0){
    if (delta) addPoints(delta);
    setModal(null);
  }

  return (
    <div className="page">
      <div className="topbar">
        <button className="btn" onClick={onExit}>← Volver</button>
        <div className="spacer" />
        <div className="pill">Puntos: {points}</div>
        <div className="pill">Pos: {pos + 1} / 34</div>
        <div className="pill">Dado: {last ?? "—"}</div>
      </div>

      <Board tiles={tiles} playerPos={pos} />

      <div className="actions">
        <button className="btn btn-primary" onClick={move}>Tirar dado</button>
      </div>

      <div className="log">
        <div className="log-title">Bitácora</div>
        {log.map((l, i) => (
          <div key={i} className="log-item">• {l}</div>
        ))}
      </div>

      {/* Modales según tipo */}
      {modal?.type === "QUESTION" && (
        <QuestionModal q={modal.payload} onAnswer={handleAnswerQuestion} />
      )}
      {modal?.type === "SIGN" && (
        <SignModal sign={modal.payload} onAccept={() => handleAccept(modal.payload.points || 0)} />
      )}
      {modal?.type === "LIGHT" && (
        <LightModal rule={modal.payload} onAccept={() => handleAccept(modal.payload.points || 0)} />
      )}
      {modal?.type === "RANDOM" && (
        <RandomModal card={modal.payload} onAccept={() => handleAccept(modal.payload.points || 0)} />
      )}
    </div>
  );
}