// src/components/Resume.jsx
import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

export default function Resume() {
  return (
    <section id="resume" className="py-5 resume-section">
      <Container>
        <h2 className="text-center mb-5" data-aos="fade-up">
          <span className="text-primary">Academics & Resume</span>
        </h2>

        <Row className="gy-4">
          {/* Education */}
          <Col md={6} data-aos="fade-right">
            <Card className="resume-card glass-card p-3">
              <Card.Body>
                <h4 className="fw-bold mb-3">
                  <i className="bi bi-mortarboard-fill text-primary me-2"></i>
                  Education
                </h4>
                <ul className="timeline list-unstyled">
                  <li className="mb-4">
                    <h5>MCA - Computer Applications</h5>
                    <p className="text-muted">XYZ University (2023 - 2025)</p>
                    <p>Focused on software development, web applications, and AI-based systems.</p>
                  </li>
                  <li>
                    <h5>BSc - Computer Science</h5>
                    <p className="text-muted">ABC College (2020 - 2023)</p>
                    <p>Learned programming fundamentals, data structures, and database design.</p>
                  </li>
                </ul>
              </Card.Body>
            </Card>
          </Col>

          {/* Experience */}
          <Col md={6} data-aos="fade-left">
            <Card className="resume-card glass-card p-3">
              <Card.Body>
                <h4 className="fw-bold mb-3">
                  <i className="bi bi-briefcase-fill text-success me-2"></i>
                  Experience
                </h4>
                <ul className="timeline list-unstyled">
                  <li className="mb-4">
                    <h5>Full Stack Developer Intern</h5>
                    <p className="text-muted">Richinnovations Technologies, 2025</p>
                    <p>Developed front-end UI and integrated APIs using React and Django.</p>
                  </li>
                  <li>
                    <h5>Academic Project: Runway Detection & Localization</h5>
                    <p className="text-muted">Deep Learning using Mask R-CNN and YOLO</p>
                    <p>Worked on AI-based computer vision project for aerial image processing.</p>
                  </li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <div className="text-center mt-5" data-aos="zoom-in">
          <Button
            variant="primary"
            href="/resume.pdf"
            target="_blank"
            className="px-4 py-2 rounded-pill shadow-sm"
          >
            <i className="bi bi-download me-2"></i> Download Resume
          </Button>
        </div>
      </Container>
    </section>
  );
}
