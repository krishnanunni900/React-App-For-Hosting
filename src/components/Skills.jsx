// src/components/Skills.jsx
import React from "react";

export default function Skills() {
  return (
    <section id="skills" className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center mb-5" data-aos="fade-up">My Skills</h2>
        <div className="row">
          <div className="col-md-6" data-aos="fade-right">
            <p>HTML</p>
            <div className="progress mb-3"><div className="progress-bar bg-success" style={{width:'90%'}}>90%</div></div>
            <p>CSS</p>
            <div className="progress mb-3"><div className="progress-bar bg-info" style={{width:'85%'}}>85%</div></div>
            <p>Bootstrap</p>
            <div className="progress mb-3"><div className="progress-bar bg-primary" style={{width:'80%'}}>80%</div></div>
          </div>
          <div className="col-md-6" data-aos="fade-left">
            <p>Python</p>
            <div className="progress mb-3"><div className="progress-bar bg-warning text-dark" style={{width:'75%'}}>75%</div></div>
            <p>Django</p>
            <div className="progress mb-3"><div className="progress-bar bg-danger" style={{width:'70%'}}>70%</div></div>
            <p>SQL</p>
            <div className="progress mb-3"><div className="progress-bar bg-secondary" style={{width:'65%'}}>65%</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
