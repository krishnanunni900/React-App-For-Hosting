import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow-sm ${scrolled ? "scrolled" : ""}`}>
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">MyPortfolio</Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/skills">Skills</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/portfolio">Projects</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
          </ul>

          <div className="d-flex align-items-center ms-3">
            <a
              href="https://www.linkedin.com/in/..."
              target="_blank"
              rel="noreferrer"
              className="text-white mx-2 fs-5"
            >
              <i className="bi bi-linkedin" />
            </a>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="text-white mx-2 fs-5"
            >
              <i className="bi bi-github" />
            </a>
            <a
              href="mailto:krishnanunni900@gmail.com"
              className="text-white mx-2 fs-5"
            >
              <i className="bi bi-envelope-fill" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
