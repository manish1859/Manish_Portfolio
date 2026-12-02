import React, { useState } from 'react';
import { Container, Row, Col, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import ProjectCard from './ProjectCard';
import { CardSkeleton } from './LoadingSkeleton';

const ProjectsSection = ({ projects = [], loading = false }) => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Full Stack', 'Frontend', 'Backend'];

  const filteredProjects =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section className="section-wrapper" id="projects">
      <Container>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4">
          <div>
            <div className="section-badge">Featured Work</div>
            <h2 className="section-title mb-2">Selected Projects</h2>
            <p className="text-muted mb-0">
              Real-world full-stack and frontend systems built with MongoDB, Express, React, and Node.js.
            </p>
          </div>

          <div className="mt-3 mt-md-0">
            <Link to="/projects" className="btn-secondary-modern text-decoration-none">
              <span>View All Projects</span>
              <FiArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Glass Pill Filter Tabs */}
        <Nav className="pill-nav-wrap pill-nav-scrollable mb-4">
          {categories.map((cat) => (
            <Nav.Item key={cat}>
              <Nav.Link
                active={filter === cat}
                onClick={() => setFilter(cat)}
                className={`nav-link-modern ${filter === cat ? 'active' : ''}`}
                style={{ cursor: 'pointer' }}
              >
                {cat}
              </Nav.Link>
            </Nav.Item>
          ))}
        </Nav>

        {loading ? (
          <Row className="g-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <Col lg={4} md={6} key={i}>
                <CardSkeleton />
              </Col>
            ))}
          </Row>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-5 card-clean p-5">
            <h5 className="text-navy fw-bold">No Projects Found</h5>
            <p className="text-muted small">No projects match the selected category.</p>
          </div>
        ) : (
          <Row className="g-4">
            {filteredProjects.map((project) => (
              <Col lg={4} md={6} key={project._id}>
                <ProjectCard project={project} />
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </section>
  );
};

export default ProjectsSection;
