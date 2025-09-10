// src/pages/Game.jsx (solo cambia/añade lo necesario)
import React, { useMemo, useState } from "react";
import Board from "../components/Board.jsx";
import { build34Tiles, tileLabel, rollDie, TILE_TYPES } from "../logic/tiles.js";
import { pickRandomQuestion, pickRandomSign, pickRandomLight, pickRandomCard } from "../logic/content.js";
import { QuestionModal, SignModal, LightModal, RandomModal } from "../components/Modals.jsx";
import Dice from "../components/Dice.jsx";

export default function Game({ onExit }) {
  const tiles = useMemo(build34Tiles, []);
  const [pos, setPos] = useState(0);
  const [last, setLast] = useState(1);
  const [rolling, setRolling] = useState(false);
  const [log, setLog] = useState(["¡Bienvenido al tablero!"]);
  const [modal, setModal] = useState(null);
  const [points, setPoints] = useState(0);
  const [skip, setSkip] = useState(false); // retén: pierde un turno

  function addLog(msg){ setLog(g => [msg, ...g].slice(0,8)); }
  function addPoints(v){ setPoints(p => p + v); }

  async function throwDice(){
    if (rolling || modal) return;
    // Si está en retén, consume el turno sin tirar
    if (skip){
      addLog("Retén: pierdes este turno.");
      setSkip(false);
      if (navigator.vibrate) navigator.vibrate(80);
      return;
    }

    setRolling(true);
    const d = rollDie();
    // pequeña demora para que se note la animación
    await new Promise(r => setTimeout(r, 600));
    setLast(d);
    setRolling(false);

    const np = (pos + d) % tiles.length;
    setPos(np);
    const landed = tiles[np];
    addLog(`Dado: ${d}. Casilla ${np + 1}: ${tileLabel(landed)}.`);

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
        addLog("Retén: perderás el próximo turno.");
        setSkip(true);
        break;
      case TILE_TYPES.BONUS:
        addLog("Cruce responsable: +2 puntos.");
        addPoints(2);
        break;
    }

    if (navigator.vibrate) navigator.vibrate([20, 30, 20]);
  }

  function handleAnswerQuestion(idx){
    const q = modal?.payload;
    if (idx === q?.correctIndex){ addLog("✅ ¡Correcto! +2 puntos"); addPoints(2); }
    else if (idx !== null){ addLog("❌ Incorrecto. ¡Sigue practicando!"); }
    setModal(null);
  }

  function handleAccept(delta=0){ if (delta) addPoints(delta); setModal(null); }

  return (
    <div className="page">
      <div className="topbar">
        <button className="btn" onClick={onExit}>← Volver</button>
        <div className="spacer" />
        <div className="pill">Puntos: {points}</div>
        <div className="pill">Pos: {pos + 1} / 34</div>
        <div className="pill">Dado: {last}</div>
      </div>

      <Board tiles={tiles} playerPos={pos} />

      <div className="actions" style={{ gap: 12 }}>
        <Dice value={last} rolling={rolling} onClick={throwDice} />
        <button className="btn btn-primary" onClick={throwDice} disabled={rolling}>
          {rolling ? "Tirando..." : "Tirar dado"}
        </button>
      </div>

      <div className="log">
        <div className="log-title">Bitácora</div>
        {log.map((l, i) => (
          <div key={i} className="log-item">• {l}</div>
        ))}
      </div>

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