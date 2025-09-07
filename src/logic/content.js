export const QUESTIONS = [
  {
    id: "q1",
    level: "A1",
    type: "multiple",
    text: "¿Qué debes hacer ante una señal de ALTO?",
    options: [
      "Acelerar si no viene nadie",
      "Detenerte completamente y ceder el paso",
      "Pitar para que te dejen pasar",
    ],
    correctIndex: 1,
    explain: "La señal de ALTO exige detención total antes de continuar.",
  },
  {
    id: "q2",
    level: "A1",
    type: "multiple",
    text: "En un paso peatonal, el peatón...",
    options: ["Tiene prioridad", "Debe esperar siempre", "Solo si el semáforo está en rojo"],
    correctIndex: 0,
    explain: "En un cruce peatonal marcado, el peatón tiene prioridad.",
  },

  {
    id: "q3",
    level: "A1",
    type: "multiple",
    text: "Si el semaforo estas en rojo se puede pasa?",
    options: ["Si, puede pasar", "No, no puede", "Talves"],
    correctIndex: 1,
    explain: "En un cruce peatonal marcado, el peatón tiene prioridad.",
  },
  // 👉 Agrega más preguntas copiando este formato
];

// Señales con breve tip. Usa name como clave corta
export const SIGNS = [
  { name: "ALTO", tip: "Detente por completo y cede el paso.", points: +2 },
  { name: "CEDA EL PASO", tip: "Cede prioridad si otro usuario está en la vía.", points: +1 },
  { name: "PROHIBIDO ESTACIONAR", tip: "No bloquees accesos ni cruces.", points: +1 },
  { name: "VELOCIDAD MÁXIMA", tip: "Respeta el límite señalado.", points: +1 },
  { name: "NO GIRAR A DERECHA", tip: "No se pude girar a la derecha.", points: -2 },
  { name: "PASO PEATONAL", tip: "Prioriza a personas que cruzan.", points: +2 },
];

// Reglas del semáforo (pueden dar consejos y puntos)
export const TRAFFIC_LIGHT_RULES = [
  { color: "ROJO", msg: "Detenerse.", points: 0 },
  { color: "AMARILLO", msg: "Precaución y prepárate a detenerte.", points: +1 },
  { color: "VERDE", msg: "Avanza con atención.", points: +1 },
];

// Cartas de Azar (comportamientos cotidianos)
export const RANDOM_CARDS = [
  { id: "r1", text: "Usaste cinturón de seguridad correctamente.", points: +2 },
  { id: "r2", text: "Te estacionaste en zona prohibida.", points: -2 },
  { id: "r3", text: "Cedes el asiento a un adulto mayor en el bus.", points: +1 },
  { id: "r4", text: "Usaste el teléfono mientras conducías (simulado).", points: -3 },
  { id: "r5", text: "Usaste las direccionales al girar.", points: +2 },
];

// 🔎 Helpers para escoger elementos aleatorios por nivel/tema
export function pickRandomQuestion(level = null) {
  const pool = level ? QUESTIONS.filter(q => q.level === level) : QUESTIONS;
  return pool[Math.floor(Math.random() * pool.length)];
}
export function pickRandomSign() {
  return SIGNS[Math.floor(Math.random() * SIGNS.length)];
}
export function pickRandomLight() {
  return TRAFFIC_LIGHT_RULES[Math.floor(Math.random() * TRAFFIC_LIGHT_RULES.length)];
}
export function pickRandomCard() {
  return RANDOM_CARDS[Math.floor(Math.random() * RANDOM_CARDS.length)];
}