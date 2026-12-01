import React, { useState, useEffect } from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FiDownload, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import ExperienceSection from '../components/ExperienceSection';
import { experienceService, resolveAssetUrl } from '../services/api';

const About = () => {
  const { profile } = useOutletContext();
  const [experience, setExperience] = useState([]);
  const [loading, setLoading] = useState(true);

  const resumeUrl = resolveAssetUrl(profile?.resumeUrl) || '/Manish_Singh_Kushwah_Resume.pdf';

  useEffect(() => {
    const fetchExp = async () => {
      try {
        const res = await experienceService.getExperience();
        if (res.data?.data) setExperience(res.data.data);
      } catch (err) {
        console.error('Error fetching experience on About page:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchExp();
  }, []);

  return (
    <div className="py-5">
      <Container>
        <div className="mb-5">
          <div className="section-badge">Career Profile</div>
          <h1 className="display-5 fw-extrabold text-navy mb-3">About Manish Singh Kushwah</h1>
          <p className="lead text-muted" style={{ maxWidth: '750px' }}>
            Full Stack MERN Developer committed to writing clean, maintainable, and high-performance software.
          </p>
        </div>

        <Row className="gy-4 mb-5">
          <Col lg={8}>
            <Card className="card-clean border p-4 p-md-5 mb-4">
              <h4 className="fw-bold text-navy mb-3">Who I Am</h4>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                {profile?.aboutMe ||
                  'Hello! I am Manish Singh Kushwah, a passionate Full Stack Developer with hands-on expertise building production-ready applications with the MERN stack. I specialize in developing intuitive frontend interfaces using React, Bootstrap, and modern CSS, paired with secure, performant RESTful APIs and MongoDB databases.'}
              </p>

              <h4 className="fw-bold text-navy mt-4 mb-3">Core Engineering Philosophy</h4>
              <div className="d-flex flex-column gap-3 mb-4">
                <div className="d-flex align-items-start gap-3">
                  <FiCheckCircle className="text-primary mt-1 flex-shrink-0" size={18} />
                  <div>
                    <strong className="text-navy">Simplicity & Readability:</strong>
                    <span className="text-muted ms-2">
                      Code is read far more often than it is written. I structure components and endpoints for maintainability and scalability.
                    </span>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3">
                  <FiCheckCircle className="text-primary mt-1 flex-shrink-0" size={18} />
                  <div>
                    <strong className="text-navy">Security by Default:</strong>
                    <span className="text-muted ms-2">
                      Implementing secure HTTP-only cookie JWTs, input validation, bcrypt password hashing, and CORS safeguards across every layer.
                    </span>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3">
                  <FiCheckCircle className="text-primary mt-1 flex-shrink-0" size={18} />
                  <div>
                    <strong className="text-navy">Performance & Optimization:</strong>
                    <span className="text-muted ms-2">
                      Optimized MongoDB schema indexing, minimal re-renders in React, and lightweight assets ensure snappy user experiences.
                    </span>
                  </div>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-3 pt-3 border-top">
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
                <Link to="/contact" className="btn-secondary-modern text-decoration-none">
                  <span>Contact Me Directly</span>
                  <FiArrowRight size={16} />
                </Link>
              </div>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="card-clean border p-4 mb-4">
              <h5 className="fw-bold text-navy mb-3">Quick Facts</h5>
              <ul className="list-unstyled d-flex flex-column gap-3 small text-muted mb-0">
                <li className="d-flex justify-content-between border-bottom pb-2">
                  <span className="fw-semibold text-navy">Specialization</span>
                  <span>MERN Full Stack</span>
                </li>
                <li className="d-flex justify-content-between border-bottom pb-2">
                  <span className="fw-semibold text-navy">Experience</span>
                  <span>{profile?.stats?.yearsExperience || 2}+ Years</span>
                </li>
                <li className="d-flex justify-content-between border-bottom pb-2">
                  <span className="fw-semibold text-navy">Completed Projects</span>
                  <span>{profile?.stats?.projectsCompleted || 15}+</span>
                </li>
                <li className="d-flex justify-content-between border-bottom pb-2">
                  <span className="fw-semibold text-navy">Availability</span>
                  <span className="text-success fw-medium">Open for Opportunities</span>
                </li>
                <li className="d-flex justify-content-between pb-1">
                  <span className="fw-semibold text-navy">Location</span>
                  <span>{profile?.location || 'India (Remote / Hybrid)'}</span>
                </li>
              </ul>
            </Card>
          </Col>
        </Row>
      </Container>

      <ExperienceSection experience={experience} loading={loading} />
    </div>
  );
};

export default About;
