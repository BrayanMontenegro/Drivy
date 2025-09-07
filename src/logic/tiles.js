export const TILE_TYPES = {
  SALIDA: "SALIDA",
  PREGUNTA: "PREGUNTA",
  SENAL: "SENAL",
  SEMAFORO: "SEMAFORO",
  AZAR: "AZAR",
  RETEN: "RETEN",
  BONUS: "BONUS",
};

export function tileLabel(t) {
  switch (t) {
    case TILE_TYPES.SALIDA: return "Salida";
    case TILE_TYPES.PREGUNTA: return "Pregunta";
    case TILE_TYPES.SENAL: return "Señal";
    case TILE_TYPES.SEMAFORO: return "Semáforo";
    case TILE_TYPES.AZAR: return "Azar";
    case TILE_TYPES.RETEN: return "Retén";
    case TILE_TYPES.BONUS: return "Bonus";
    default: return t;
  }
}

export function rollDie() {
  return Math.floor(Math.random() * 6) + 1;
}

export function build34Tiles() {
  const base = [
    TILE_TYPES.SALIDA,
    TILE_TYPES.PREGUNTA,
    TILE_TYPES.SENAL,
    TILE_TYPES.AZAR,
    TILE_TYPES.SEMAFORO,
    TILE_TYPES.PREGUNTA,
    TILE_TYPES.RETEN,
    TILE_TYPES.SENAL,
    TILE_TYPES.AZAR,
    TILE_TYPES.BONUS,
  ];
  const cycle = [
    TILE_TYPES.PREGUNTA,
    TILE_TYPES.SENAL,
    TILE_TYPES.SEMAFORO,
    TILE_TYPES.AZAR,
    TILE_TYPES.PREGUNTA,
    TILE_TYPES.RETEN,
    TILE_TYPES.BONUS,
  ];
  while (base.length < 34) base.push(cycle[base.length % cycle.length]);
  return base.slice(0, 34);
}