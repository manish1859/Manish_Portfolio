import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FiDownload, FiArrowRight, FiGithub, FiLinkedin, FiMail, FiCheckCircle, FiUser } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { resolveAssetUrl } from '../services/api';

const HeroSection = ({ profile }) => {
  const name = profile?.fullName || 'Manish Singh Kushwah';
  const title = profile?.title || 'Full Stack Developer | MERN Stack Developer';
  const tagline =
    profile?.tagline ||
    'Building scalable web applications, robust REST APIs, and intuitive digital experiences.';
  const resumeUrl = resolveAssetUrl(profile?.resumeUrl) || '/Manish_Singh_Kushwah_Resume.pdf';
  const github = profile?.socialLinks?.github || 'https://github.com/manishsinghkushwah';
  const linkedin = profile?.socialLinks?.linkedin || 'https://linkedin.com/in/manishsinghkushwah';
  const avatar = resolveAssetUrl(profile?.avatar);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [avatar]);

  return (
    <section className="position-relative overflow-hidden py-3 py-md-5">
      <Container className="py-2 py-lg-4">
        <div
          className="card-clean p-3 p-sm-4 p-md-5 position-relative overflow-hidden"
          style={{ borderRadius: '24px' }}
        >
          <Row className="align-items-center gy-5">
            <Col lg={7}>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="section-badge">
                  <span className="status-dot"></span>
                  <span>{profile?.availabilityStatus || 'Available for full-time roles & projects'}</span>
                </div>

                <h1 className="display-4 fw-extrabold text-navy mb-3" style={{ letterSpacing: '-0.03em' }}>
                  Hi, I'm{' '}
                  <span
                    style={{
                      background: 'linear-gradient(135deg, #7C3AED, #4F46E5)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {name}
                  </span>
                </h1>

                <h2 className="h4 text-secondary fw-semibold mb-4">{title}</h2>

                <p className="lead text-muted mb-4 fs-6" style={{ maxWidth: '580px', lineHeight: '1.75' }}>
                  {tagline}
                </p>

                {/* Primary CTAs */}
                <div className="d-flex flex-wrap gap-3 mb-5">
                  <Link to="/projects" className="btn-primary-modern text-decoration-none">
                    <span>View Projects</span>
                    <FiArrowRight size={16} />
                  </Link>

                  <a
                    href={resumeUrl}
                    download="Manish_Singh_Kushwah_Resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary-modern text-decoration-none"
                  >
                    <FiDownload size={16} style={{ color: '#7C3AED' }} />
                    <span>Download Resume</span>
                  </a>

                  <Link to="/contact" className="btn-secondary-modern text-decoration-none">
                    <FiMail size={16} />
                    <span>Contact Me</span>
                  </Link>
                </div>

                {/* Social & Trust Strip */}
                <div
                  className="d-flex flex-wrap align-items-center gap-4 pt-3 border-top"
                  style={{ borderColor: 'rgba(226, 232, 240, 0.7)' }}
                >
                  <span className="text-muted small fw-semibold">Connect:</span>
                  <div className="d-flex gap-2">
                    <a
                      href={github}
                      target="_blank"
                      rel="noreferrer"
                      className="icon-circle-glass text-decoration-none"
                      aria-label="GitHub"
                    >
                      <FiGithub size={17} />
                    </a>
                    <a
                      href={linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="icon-circle-glass text-decoration-none"
                      aria-label="LinkedIn"
                    >
                      <FiLinkedin size={17} />
                    </a>
                  </div>
                  <div className="vr my-1 text-muted d-none d-sm-block"></div>
                  <div className="d-flex align-items-center gap-2 small text-muted">
                    <FiCheckCircle className="text-success" size={16} />
                    <span className="fw-medium">Verified MERN Stack Specialist</span>
                  </div>
                </div>
              </motion.div>
            </Col>

            <Col lg={5} className="text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55 }}
                className="position-relative d-inline-block w-100"
                style={{ maxWidth: '370px' }}
              >
                <div className="p-2 p-sm-3 bg-white bg-opacity-75 shadow-lg rounded-4 border border-white position-relative">
                  <div
                    className="hero-avatar-box rounded-4 overflow-hidden position-relative d-flex align-items-center justify-content-center"
                  >
                    {avatar && !imgError ? (
                      <img
                        src={avatar}
                        alt={name}
                        className="w-100 h-100 object-fit-cover"
                        onError={() => setImgError(true)}
                      />
                    ) : (
                      <div className="d-flex flex-column align-items-center justify-content-center text-primary opacity-75">
                        <FiUser size={72} />
                      </div>
                    )}
                  </div>

                  {/* Floating Glass Metric Badge */}
                  <div
                    className="position-absolute bottom-0 start-50 translate-middle-x mb-3 mb-sm-4 p-2 p-sm-3 rounded-4 shadow-lg border border-white d-flex align-items-center gap-2 gap-sm-3"
                    style={{
                      width: '90%',
                      background: 'rgba(255, 255, 255, 0.90)',
                      backdropFilter: 'blur(16px)',
                    }}
                  >
                    <div
                      className="d-flex align-items-center justify-content-center rounded-3 text-white fw-bold px-2 py-2 flex-shrink-0"
                      style={{
                        background: 'linear-gradient(135deg, #7C3AED, #6366F1)',
                        fontSize: '0.8rem',
                      }}
                    >
                      MERN
                    </div>
                    <div className="text-start" style={{ minWidth: 0 }}>
                      <div className="fw-bold text-navy small text-truncate">Full Stack Architect</div>
                      <div className="text-muted text-truncate" style={{ fontSize: '0.7rem' }}>
                        React • Express • Node • MongoDB
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;
