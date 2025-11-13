// src/components/Portfolio.jsx
import React from "react";

const projects = [
  {
    title: "Runway Detection",
    desc: "Deep learning project using YOLO, ResNet50, and Mask R-CNN for runway localization in aerial images.",
    img: "https://img.aeroexpo.online/images_ar/photo-mg/171108-10480009.jpg"
  },
  {
    title: "Legal Info Retrieval",
    desc: "Django-based system for searching and retrieving legal documents efficiently with role-based access.",
    img: "https://www.ydesfemmesmtl.org/wp-content/uploads/2025/06/legal-info-cover.png"
  },
  {
    title: "Portfolio Website",
    desc: "A personal responsive portfolio built using HTML, CSS, and Bootstrap 5 with AOS animations.",
    img: "https://www.leadquizzes.com/images/website-portfolio-for-developer-1.png"
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-5">
      <div className="container">
        <h2 className="text-center mb-5" data-aos="fade-up">My Projects</h2>
        <div className="row g-4">
          {projects.map((p, idx) => (
            <div className="col-md-4" key={idx} data-aos={idx===0?"flip-left": idx===1?"flip-up":"flip-right"}>
              <div className="card shadow">
                <img src={p.img} className="card-img-top" alt={p.title}/>
                <div className="card-body">
                  <h5 className="card-title">{p.title}</h5>
                  <p className="card-text">{p.desc}</p>
                  <a href="#" className="btn btn-outline-primary">View Project</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
