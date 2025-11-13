// src/components/About.jsx
import React from "react";

export default function About() {
  // If using public folder: src="/images/krish-profile.jpg"
  return (
    <section id="about" className="py-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-4 text-center" data-aos="fade-right">
            <img src="/images/krish-pic.jpg" className="profile-img" alt="Profile Photo" />

          </div>
          <div className="col-md-8" data-aos="fade-left">
            <h2>About Me</h2>
            <p className="lead">I'm MCA graduate passionate about technology, coding, and continuous learning. I enjoy building web applications with clean, functional, and user-friendly design.</p>
            <p>I have hands-on experience in <strong>Python, Django, HTML, CSS, and JavaScript</strong>. My goal is to become a full-stack developer capable of delivering efficient and scalable web solutions.</p>
            <button>Email</button>
          </div>
        </div>
      </div>
    </section>
  );
}
