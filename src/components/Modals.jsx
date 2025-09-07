import React from "react";

export function Modal({ children, onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        {children}
        <div style={{ marginTop: 12, textAlign: "right" }}>
          <button className="btn" onClick={onClose}>Cerrar</button>
        </div>
      </div>
    </div>
  );
}

export function QuestionModal({ q, onAnswer }) {
  return (
    <Modal onClose={() => onAnswer(null)}>
      <h3 className="modal-title">Pregunta</h3>
      <p className="modal-text">{q.text}</p>
      <div className="modal-options">
        {q.options.map((opt, i) => (
          <button key={i} className="btn btn-primary" onClick={() => onAnswer(i)}>
            {opt}
          </button>
        ))}
      </div>
      {q.explain && <p className="modal-hint">💡 {q.explain}</p>}
    </Modal>
  );
}

export function SignModal({ sign, onAccept }) {
  return (
    <Modal onClose={onAccept}>
      <h3 className="modal-title">Señal: {sign.name}</h3>
      <p className="modal-text">{sign.tip}</p>
      <button className="btn btn-primary" onClick={onAccept}>Entendido</button>
    </Modal>
  );
}

export function LightModal({ rule, onAccept }) {
  return (
    <Modal onClose={onAccept}>
      <h3 className="modal-title">Semáforo: {rule.color}</h3>
      <p className="modal-text">{rule.msg}</p>
      <button className="btn btn-primary" onClick={onAccept}>Listo</button>
    </Modal>
  );
}

export function RandomModal({ card, onAccept }) {
  return (
    <Modal onClose={onAccept}>
      <h3 className="modal-title">Situación</h3>
      <p className="modal-text">{card.text}</p>
      <button className="btn btn-primary" onClick={onAccept}>Continuar</button>
    </Modal>
  );
}