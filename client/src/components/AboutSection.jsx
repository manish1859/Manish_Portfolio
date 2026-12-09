import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FiDownload, FiAward, FiCode, FiLayers, FiBriefcase } from 'react-icons/fi';
import { resolveAssetUrl } from '../services/api';

const AboutSection = ({ profile }) => {
  const stats = profile?.stats || {
    yearsExperience: 2,
    projectsCompleted: 15,
    happyClients: 12,
    codeCommits: 650,
  };

  const resumeUrl = resolveAssetUrl(profile?.resumeUrl) || '/Manish_Singh_Kushwah_Resume.pdf';

  return (
    <section className="section-wrapper" id="about">
      <Container>
        <div className="text-center mb-5">
          <div className="section-badge">Background & Capabilities</div>
          <h2 className="section-title">About Manish Singh Kushwah</h2>
          <p className="section-subtitle">
            A developer dedicated to building reliable, scalable systems with modern technologies.
          </p>
        </div>

        <Row className="gy-4 align-items-center mb-4">
          <Col lg={7}>
            <Card className="card-clean p-4 p-md-5 h-100">
              <h4 className="fw-bold text-navy mb-3">Professional Summary</h4>
              <p className="text-muted mb-4" style={{ lineHeight: '1.8' }}>
                {profile?.aboutMe ||
                  'Hello! I am Manish Singh Kushwah, a dedicated MERN Stack Developer who bridges modern user interface designs with performant backend architectures. With a strong foundation in modern JavaScript, React state management, Express REST architectures, and MongoDB schema design, I transform ideas into clean, scalable, production-grade solutions.'}
              </p>

              <h5 className="fw-bold text-navy mb-3">Education & Career Goals</h5>
              <p className="text-muted mb-4" style={{ lineHeight: '1.8' }}>
                {profile?.educationAndGoals ||
                  'Holding a rigorous background in Computer Applications, my ambition is to engineer world-class digital products, contribute to open-source systems, and collaborate with high-performing engineering teams.'}
              </p>

              <div className="d-flex flex-wrap gap-3 pt-2">
                <a
                  href={resumeUrl}
                  download="Manish_Singh_Kushwah_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary-modern text-decoration-none"
                >
                  <FiDownload size={16} />
                  <span>Download Complete Resume</span>
                </a>
              </div>
            </Card>
          </Col>

          <Col lg={5}>
            <Row className="g-3">
              <Col sm={6}>
                <div className="card-clean p-4 text-center h-100">
                  <div
                    className="d-inline-flex p-3 rounded-3 mb-3"
                    style={{ backgroundColor: '#EDE9FE', color: '#7C3AED' }}
                  >
                    <FiBriefcase size={24} />
                  </div>
                  <h3 className="fw-extrabold text-navy mb-1">{stats.yearsExperience}+</h3>
                  <div className="text-muted small fw-medium">Years Active Experience</div>
                </div>
              </Col>

              <Col sm={6}>
                <div className="card-clean p-4 text-center h-100">
                  <div
                    className="d-inline-flex p-3 rounded-3 mb-3"
                    style={{ backgroundColor: '#EDE9FE', color: '#7C3AED' }}
                  >
                    <FiCode size={24} />
                  </div>
                  <h3 className="fw-extrabold text-navy mb-1">{stats.projectsCompleted}+</h3>
                  <div className="text-muted small fw-medium">Projects Shipped</div>
                </div>
              </Col>

              <Col sm={6}>
                <div className="card-clean p-4 text-center h-100">
                  <div
                    className="d-inline-flex p-3 rounded-3 mb-3"
                    style={{ backgroundColor: '#EDE9FE', color: '#7C3AED' }}
                  >
                    <FiAward size={24} />
                  </div>
                  <h3 className="fw-extrabold text-navy mb-1">{stats.happyClients}+</h3>
                  <div className="text-muted small fw-medium">Satisfied Stakeholders</div>
                </div>
              </Col>

              <Col sm={6}>
                <div className="card-clean p-4 text-center h-100">
                  <div
                    className="d-inline-flex p-3 rounded-3 mb-3"
                    style={{ backgroundColor: '#EDE9FE', color: '#7C3AED' }}
                  >
                    <FiLayers size={24} />
                  </div>
                  <h3 className="fw-extrabold text-navy mb-1">{stats.codeCommits}+</h3>
                  <div className="text-muted small fw-medium">Git Commits</div>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default AboutSection;
