import React from "react";
import { tileLabel } from "../logic/tiles.js";

export default function Board({ tiles, playerPos }) {
    
  const cols = 6;
  const rows = Math.ceil(34 / cols); // 6
  const totalSlots = rows * cols; // 36

  function tileIndexAt(cellIndex) {
    const r = Math.floor(cellIndex / cols);
    const c = cellIndex % cols;
    const base = r * cols;
    const serpentineIndex = r % 2 === 0 ? base + c : base + (cols - 1 - c);
    return serpentineIndex < 34 ? serpentineIndex : null; // 2 últimos vacíos
  }

  return (
    <div className="board" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
      {Array.from({ length: totalSlots }).map((_, cell) => {
        const idx = tileIndexAt(cell);
        const isReal = idx !== null && idx < tiles.length;
        const isPlayer = idx === playerPos;
        return (
          <div key={cell} className={`tile ${isReal ? "tile-real" : "tile-empty"}`}>
            {isReal && (
              <div className="tile-label">
                {idx + 1}. {tileLabel(tiles[idx])}
              </div>
            )}
            {isPlayer && <div className="token" title="Jugador" />}
          </div>
        );
      })}
    </div>
  );
}