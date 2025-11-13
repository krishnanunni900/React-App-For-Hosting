// src/components/Hero.jsx
import React from "react";

export default function Hero() {
  return (
    <section id="home" className="hero text-center text-light d-flex align-items-center justify-content-center">
      <div className="container">
        <h1 className="display-4 fw-bold mb-3 animate__animated animate__fadeInDown">
          Hi, I'm <span className="text-warning">Krishnanunni U</span>
        </h1>
        <p className="typing-text">MCA Graduate | Aspiring Full Stack Developer</p>
        <a href="#portfolio" className="btn btn-warning btn-lg shadow-lg animate__animated animate__zoomIn">View My Work</a>
      </div>
      <div className="shape shape1"></div>
      <div className="shape shape2"></div>
      <div className="shape shape3"></div>
    </section>
  );
}
