// src/components/Contact.jsx
import React from "react";

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Implement contact handling: mailto, API call, or formspree
    alert("Thanks! Message sending not wired yet.");
  };

  return (
    <section id="contact" className="py-5 bg-light">
      <div className="container" data-aos="fade-up">
        <h2 className="text-center mb-4">Contact Me</h2>
        <form className="w-75 mx-auto" onSubmit={handleSubmit}>
          <div className="mb-3">
            <input type="text" className="form-control" placeholder="Your Name" required/>
          </div>
          <div className="mb-3">
            <input type="email" className="form-control" placeholder="Your Email" required/>
          </div>
          <div className="mb-3">
            <textarea className="form-control" rows="4" placeholder="Your Message" required></textarea>
          </div>
          <div className="text-center">
            <button type="submit" className="btn btn-warning">Send Message</button>
          </div>
        </form>
      </div>
    </section>
  );
}
