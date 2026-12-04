import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Badge, Spinner } from 'react-bootstrap';
import { motion } from 'framer-motion';
import {
  FiArrowLeft,
  FiExternalLink,
  FiGithub,
  FiCheckCircle,
  FiCalendar,
  FiTag,
  FiLayers,
} from 'react-icons/fi';
import { projectService, resolveAssetUrl } from '../services/api';

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true);
        const res = await projectService.getProjectById(id);
        if (res.data?.data) {
          setProject(res.data.data);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Project not found');
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  // Ensure project detail always starts from the top when opened or loaded
  useEffect(() => {
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    html.scrollTop = 0;
    document.body.scrollTop = 0;
    html.style.scrollBehavior = prevBehavior;
  }, [id, loading]);

  if (loading) {
    return (
      <Container className="py-5 text-center" style={{ minHeight: '60vh' }}>
        <Spinner animation="border" variant="primary" className="my-5" />
        <p className="text-muted fw-semibold">Loading project details...</p>
      </Container>
    );
  }

  if (error || !project) {
    return (
      <Container className="py-5 text-center" style={{ minHeight: '60vh' }}>
        <div className="card-clean border p-5 max-w-md mx-auto" style={{ maxWidth: '500px', margin: '40px auto' }}>
          <h3 className="fw-bold text-navy mb-3">Project Not Found</h3>
          <p className="text-muted mb-4">{error || 'The requested project could not be located.'}</p>
          <Link to="/projects" className="btn-primary-modern text-decoration-none d-inline-flex">
            <FiArrowLeft size={16} />
            <span>Back to Projects</span>
          </Link>
        </div>
      </Container>
    );
  }

  const {
    title,
    tagline,
    description,
    fullDescription,
    features = [],
    technologies = [],
    category,
    thumbnail,
    images = [],
    liveDemo,
    githubRepo,
    isFeatured,
    createdAt,
  } = project;

  return (
    <motion.div
      className="py-5 bg-main"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <Container>
        {/* Navigation Breadcrumb */}
        <div className="mb-4">
          <Link
            to="/projects"
            className="text-muted text-decoration-none d-inline-flex align-items-center gap-2 small fw-semibold hover-primary"
          >
            <FiArrowLeft size={16} />
            <span>Back to Projects Archive</span>
          </Link>
        </div>

        {/* Title & Header */}
        <div className="mb-5">
          <div className="d-flex flex-wrap gap-2 mb-3">
            {isFeatured && <span className="badge-featured">Featured Project</span>}
            <Badge bg="light" className="text-secondary border py-2 px-3 fw-medium">
              <FiTag className="me-1" size={13} />
              {category}
            </Badge>
          </div>

          <h1 className="display-5 fw-extrabold text-navy mb-3">{title}</h1>
          {tagline && <p className="lead text-muted mb-4">{tagline}</p>}

          {/* Action Links */}
          <div className="d-flex flex-wrap gap-3">
            {liveDemo && (
              <a
                href={liveDemo}
                target="_blank"
                rel="noreferrer"
                className="btn-primary-modern text-decoration-none"
              >
                <FiExternalLink size={16} />
                <span>Visit Live Application</span>
              </a>
            )}
            {githubRepo && (
              <a
                href={githubRepo}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary-modern text-decoration-none"
              >
                <FiGithub size={16} />
                <span>View Source Code</span>
              </a>
            )}
          </div>
        </div>

        {/* Main Hero Image */}
        <div className="card-clean border overflow-hidden mb-5">
          <img
            src={resolveAssetUrl(thumbnail)}
            alt={title}
            className="w-100 object-fit-cover"
            style={{ maxHeight: '480px' }}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80';
            }}
          />
        </div>

        {/* Details Grid */}
        <Row className="gy-4">
          <Col lg={8}>
            <Card className="card-clean border p-4 p-md-5 mb-4">
              <h4 className="fw-bold text-navy mb-3">Project Overview</h4>
              <p className="text-muted mb-4" style={{ lineHeight: '1.8', whiteSpace: 'pre-line' }}>
                {fullDescription || description}
              </p>

              {features && features.length > 0 && (
                <>
                  <h4 className="fw-bold text-navy mt-4 mb-3">Key Features & Architecture</h4>
                  <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                    {features.map((feature, idx) => (
                      <li key={idx} className="d-flex align-items-start gap-3 text-secondary">
                        <FiCheckCircle className="text-primary mt-1 flex-shrink-0" size={18} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </Card>

            {/* Additional Screenshots Carousel or Gallery */}
            {images && images.length > 0 && (
              <div className="mt-4">
                <h4 className="fw-bold text-navy mb-3">Project Screenshots</h4>
                <Row className="g-3">
                  {images.map((imgUrl, idx) => (
                    <Col md={6} key={idx}>
                      <div className="card-clean border overflow-hidden" style={{ height: '220px' }}>
                        <img
                          src={imgUrl}
                          alt={`${title} screenshot ${idx + 1}`}
                          className="w-100 h-100 object-fit-cover"
                        />
                      </div>
                    </Col>
                  ))}
                </Row>
              </div>
            )}
          </Col>

          {/* Sidebar Specs */}
          <Col lg={4}>
            <Card className="card-clean border p-4" style={{ position: 'sticky', top: '96px', zIndex: 1 }}>
              <h5 className="fw-bold text-navy mb-3 d-flex align-items-center gap-2">
                <FiLayers className="text-primary" size={18} />
                <span>Technologies Used</span>
              </h5>

              <div className="d-flex flex-wrap gap-2 mb-4">
                {technologies.map((tech, idx) => (
                  <span key={idx} className="badge-tech px-3 py-2 fs-6">
                    {tech}
                  </span>
                ))}
              </div>

              <hr className="my-3" style={{ borderColor: 'var(--border-color)' }} />

              <h6 className="fw-bold text-navy mb-3">Project Information</h6>
              <ul className="list-unstyled d-flex flex-column gap-2 small text-muted mb-4">
                <li className="d-flex justify-content-between">
                  <span className="fw-semibold text-navy">Category</span>
                  <span>{category}</span>
                </li>
                <li className="d-flex justify-content-between">
                  <span className="fw-semibold text-navy">Type</span>
                  <span>Production / MERN</span>
                </li>
                {createdAt && (
                  <li className="d-flex justify-content-between">
                    <span className="fw-semibold text-navy">Published</span>
                    <span>{new Date(createdAt).toLocaleDateString()}</span>
                  </li>
                )}
              </ul>

              <div className="d-grid gap-2">
                {liveDemo && (
                  <a href={liveDemo} target="_blank" rel="noreferrer" className="btn-primary-modern justify-content-center">
                    <FiExternalLink size={16} />
                    <span>Launch Live App</span>
                  </a>
                )}
                {githubRepo && (
                  <a href={githubRepo} target="_blank" rel="noreferrer" className="btn-secondary-modern justify-content-center">
                    <FiGithub size={16} />
                    <span>View Repository</span>
                  </a>
                )}
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </motion.div>
  );
};

export default ProjectDetail;
