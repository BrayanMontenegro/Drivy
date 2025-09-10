import React from "react";

/**
 * Dado 3D simple con CSS. Props:
 * - value: 1..6 (número actual)
 * - rolling: boolean (true mientras anima)
 * - onClick: función al hacer clic (tirar)
 */
export default function Dice({ value=1, rolling=false, onClick }){
  return (
    <button
      className={`dice ${rolling ? "dice-rolling" : ""}`}
      aria-label={`Dado: ${value}`}
      onClick={onClick}
      disabled={rolling}
      title="Tirar dado"
    >
      {renderFaces(value)}
    </button>
  );
}

function Dot(){
  return <span className="dot" />;
}

function renderFaces(value){
  // Renderizamos los puntos del dado según el valor
  const layouts = {
    1: [[1,1,1],[1,0,1],[1,1,1]],
    2: [[0,0,1],[0,1,0],[1,0,0]],
    3: [[0,0,1],[0,1,0],[1,0,0]], // igual a 2 + centro
    4: [[1,0,1],[0,0,0],[1,0,1]],
    5: [[1,0,1],[0,1,0],[1,0,1]],
    6: [[1,0,1],[1,0,1],[1,0,1]],
  };
  const grid = layouts[value] || layouts[1];
  return (
    <div className="face">
      {grid.flat().map((v, i) => (
        <div key={i} className="cell">{v ? <Dot/> : null}</div>
      ))}
    </div>
  );
}