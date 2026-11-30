import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi';

const PublicFooter = ({ profile, settings }) => {
  const currentYear = new Date().getFullYear();
  const github =
    profile?.socialLinks?.github || settings?.socialLinks?.github || 'https://github.com/manishsinghkushwah';
  const linkedin =
    profile?.socialLinks?.linkedin || settings?.socialLinks?.linkedin || 'https://linkedin.com/in/manishsinghkushwah';
  const twitter =
    profile?.socialLinks?.twitter || settings?.socialLinks?.twitter || 'https://twitter.com/manish_dev';
  const email = profile?.email || settings?.contactEmail || 'manishsinghkushwah@example.com';

  return (
    <footer
      className="py-5 mt-auto border-top"
      style={{
        background: 'rgba(255, 255, 255, 0.72)',
        backdropFilter: 'blur(20px)',
        borderColor: 'rgba(255, 255, 255, 0.85)',
      }}
    >
      <Container>
        <Row className="gy-4 align-items-center">
          <Col lg={5} md={6}>
            <div className="d-flex align-items-center gap-2 mb-2">
              <div
                className="d-flex align-items-center justify-content-center rounded-circle"
                style={{
                  width: '32px',
                  height: '32px',
                  background: 'linear-gradient(135deg, #7C3AED, #6366F1)',
                }}
              >
                <div
                  style={{
                    width: '14px',
                    height: '14px',
                    borderRadius: '50%',
                    border: '3px solid #ffffff',
                    borderTopColor: 'transparent',
                    transform: 'rotate(45deg)',
                  }}
                />
              </div>
              <span className="fw-bold text-navy fs-5">
                {profile?.fullName || 'Manish Singh Kushwah'}
              </span>
            </div>
            <p className="text-muted small mb-3" style={{ maxWidth: '380px' }}>
              MERN Stack Developer engineering high-quality web applications, performant APIs, and modern user experiences.
            </p>
            <div className="d-inline-flex align-items-center px-3 py-1 rounded-pill bg-white border text-muted small shadow-sm">
              <span className="status-dot"></span>
              <span>{profile?.availabilityStatus || 'Available for full-time roles & projects'}</span>
            </div>
          </Col>

          <Col lg={3} md={6}>
            <h6 className="fw-bold text-navy mb-3">Quick Navigation</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li>
                <Link to="/" className="text-muted text-decoration-none">
                  Home / Overview
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted text-decoration-none">
                  About Me & Career
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-muted text-decoration-none">
                  Featured Projects
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted text-decoration-none">
                  Get In Touch
                </Link>
              </li>
              <li>
                <a
                  href={
                    import.meta.env.VITE_ADMIN_URL ||
                    (import.meta.env.PROD
                      ? 'https://manishadmin.netlify.app/login'
                      : 'http://localhost:5174/login')
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted text-decoration-none"
                >
                  Admin Studio
                </a>
              </li>
            </ul>
          </Col>

          <Col lg={4} md={12}>
            <h6 className="fw-bold text-navy mb-3">Connect Online</h6>
            <div className="d-flex gap-2 mb-3">
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="icon-circle-glass text-decoration-none"
                aria-label="GitHub Profile"
              >
                <FiGithub size={17} />
              </a>
              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                className="icon-circle-glass text-decoration-none"
                aria-label="LinkedIn Profile"
              >
                <FiLinkedin size={17} />
              </a>
              <a
                href={twitter}
                target="_blank"
                rel="noreferrer"
                className="icon-circle-glass text-decoration-none"
                aria-label="Twitter Profile"
              >
                <FiTwitter size={17} />
              </a>
              <a
                href={`mailto:${email}`}
                className="icon-circle-glass text-decoration-none"
                aria-label="Direct Email"
              >
                <FiMail size={17} />
              </a>
            </div>
            <p className="text-muted small mb-0">
              Direct Inquiries:{' '}
              <a href={`mailto:${email}`} className="fw-semibold" style={{ color: '#7C3AED' }}>
                {email}
              </a>
            </p>
          </Col>
        </Row>

        <hr className="my-4" style={{ borderColor: 'rgba(226, 232, 240, 0.7)' }} />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 small text-muted">
          <div>
            &copy; {currentYear} {profile?.fullName || 'Manish Singh Kushwah'}. All rights reserved.
          </div>
          <div>Built with React.js, Express.js, Node.js & MongoDB Atlas.</div>
        </div>
      </Container>
    </footer>
  );
};

export default PublicFooter;
