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

  {
    id: "q4",
    level: "A1",
    type: "multiple",
    text: "ayudar a un ciego cruzar la calle es correcto-",
    options: ["si,es correcto", "No, no es correcto", "dejo que cruce la calle solo"],
    correctIndex: 0,
    explain: "si el ciego cruza la calle solo, es un peligro.",
  },

    {
    id: "q5",
    level: "A1",
    type: "multiple",
    text: "puedo ir en una llamada mientras condusco el auto?",
    options: ["si, es correcto", "No, no lo veo correcto", "si puedo ir en una llamada mientras manejo el auto"],
    correctIndex: 1,
    explain: "el telefono suele ser una distraccion.",
  },
  
 { 
    id: "q6",
    level: "A1",
    type: "multiple",
    text: "solo cruzamos la calle por el paso o senda peatonal, aunque el semaforo este en verde",
    options: ["no, no debemos cruzar", "no, el semaforo tiene que estar en rojo", "si, si debo cruzar"],
    correctIndex: 2,
    explain: "la luz roja imdica que no se puede pasar.",
  },
  
  
 { 
    id: "q7",
    level: "A2",
    type: "multiple",
    text: "cruzar la calle entre 2 vehiculos estacionados es buena opcion",
    options: ["si, con cuidado de que no me atropelle un auto", "no, no es buena opcion", "si, si es buena opcion"],
    correctIndex: 1,
    explain: "puede ocacionar un accidente.",
  },

  {
    id: "q8",
    level: "A2",
    type: "multiple",
    text: "debo de seguir las indicaciones de las señales de transito",
    options: ["aveces", "si, debo de seguir las indicaciones", "no,las debo de seguir"],
    correctIndex: 1,
    explain: "podemos evitar accidentes.",
  },
  
  
{
    id: "q10",
    level: "A2",
    type: "multiple",
    text: "es util el uso del casco",
    options: ["si, es util", "aveces", "no es util"],
    correctIndex: 0,
    explain: "el casco esta especialmente recomendado para evitar insolacion.",
  },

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