import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link, NavLink } from 'react-router-dom';
import { FiArrowRight, FiDownload } from 'react-icons/fi';
import { resolveAssetUrl } from '../services/api';

const PublicNavbar = ({ profile }) => {
  const [scrolled, setScrolled] = useState(false);
  const resumeUrl = resolveAssetUrl(profile?.resumeUrl) || '/Manish_Singh_Kushwah_Resume.pdf';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Navbar
      expand="lg"
      sticky="top"
      className={`public-navbar ${scrolled ? 'shadow-sm py-2' : 'py-3'}`}
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2">
          <div
            className="d-flex align-items-center justify-content-center rounded-circle shadow-sm"
            style={{
              width: '38px',
              height: '38px',
              background: 'linear-gradient(135deg, #7C3AED, #6366F1)',
            }}
          >
            <div
              style={{
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                border: '4px solid #ffffff',
                borderTopColor: 'transparent',
                transform: 'rotate(45deg)',
              }}
            />
          </div>
          <div className="d-flex flex-column">
            <span className="fw-bold text-navy" style={{ fontSize: '1rem', lineHeight: '1.2' }}>
              {profile?.fullName || 'Manish Singh Kushwah'}
            </span>
            <span className="text-muted" style={{ fontSize: '0.73rem' }}>
              MERN Stack Developer
            </span>
          </div>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="public-nav-dropdown" className="border-0 shadow-none" />

        <Navbar.Collapse id="public-nav-dropdown">
          <div className="mx-auto my-2 my-lg-0">
            <Nav className="pill-nav-wrap flex-column flex-lg-row">
              <Nav.Link as={NavLink} to="/" end className="nav-link-modern">
                Home
              </Nav.Link>
              <Nav.Link as={NavLink} to="/about" className="nav-link-modern">
                About
              </Nav.Link>
              <Nav.Link as={NavLink} to="/projects" className="nav-link-modern">
                Projects
              </Nav.Link>
              <Nav.Link as={NavLink} to="/contact" className="nav-link-modern">
                Contact
              </Nav.Link>
            </Nav>
          </div>

          <div className="d-flex align-items-center gap-2">
            <a
              href={resumeUrl}
              download="Manish_Singh_Kushwah_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="icon-circle-glass text-decoration-none d-none d-xl-inline-flex"
              title="Download Resume"
              aria-label="Download Resume"
            >
              <FiDownload size={16} />
            </a>
            <Link to="/contact" className="btn-primary-modern text-decoration-none py-2 px-4">
              <span>Hire Me</span>
              <FiArrowRight size={15} />
            </Link>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default PublicNavbar;
