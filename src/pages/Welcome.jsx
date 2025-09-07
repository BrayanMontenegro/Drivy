import React from "react";
import img1 from "../assets/welcome1.jpeg";
import img2 from "../assets/welcome2.jpeg";


export default function Welcome({ onStart }) {
    return (
        <div className="page">
            <div className="card">
                <h1 className="title">Drivy</h1>
                <p className="lead">
                    Aprende seguridad vial de forma divertida. Recorre 34 casillas con
                    preguntas, señales, semáforos y situaciones del día a día. ¡Suma
                    puntos de civismo y conviértete en un héroe de la vía!
                </p>
                <div className="images-row">
                    <img src={img1} alt="Niños cruzando" className="hero-img" />
                    <img src={img2} alt="Semáforo" className="hero-img" />
                </div>
                <button className="btn btn-primary" onClick={onStart}>Iniciar</button>
            </div>
            <footer className="footer">Juego Educativo · 𝑇𝑎𝑡𝑖𝑎𝑛𝑎 🤍 · 34 Casillas · Hotaru 太</footer>
        </div>
    );
}