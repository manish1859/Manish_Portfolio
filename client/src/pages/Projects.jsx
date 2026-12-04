import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, InputGroup, Nav } from 'react-bootstrap';
import { FiSearch } from 'react-icons/fi';
import ProjectCard from '../components/ProjectCard';
import { CardSkeleton } from '../components/LoadingSkeleton';
import { projectService } from '../services/api';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Full Stack', 'Frontend', 'Backend'];

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const res = await projectService.getProjects({
          search: search.trim() || undefined,
          category: selectedCategory !== 'All' ? selectedCategory : undefined,
        });
        if (res.data?.data) {
          setProjects(res.data.data);
        }
      } catch (err) {
        console.error('Error fetching projects:', err.message);
      } finally {
        setLoading(false);
      }
    };

    if (!search.trim()) {
      fetchProjects();
      return;
    }

    const timer = setTimeout(() => {
      fetchProjects();
    }, 250);

    return () => clearTimeout(timer);
  }, [search, selectedCategory]);

  return (
    <div className="py-5" style={{ minHeight: '80vh' }}>
      <Container>
        <div className="mb-5">
          <div className="section-badge">Portfolio Archive</div>
          <h1 className="display-5 fw-extrabold text-navy mb-2">Projects & Case Studies</h1>
          <p className="text-muted" style={{ maxWidth: '650px' }}>
            Explore full-stack applications, interactive user interfaces, and robust backend microservices.
          </p>
        </div>

        {/* Search & Glass Pill Filter Bar */}
        <div className="card-clean p-3 mb-5">
          <Row className="g-3 align-items-center">
            <Col lg={6} md={12}>
              <InputGroup>
                <InputGroup.Text className="bg-transparent border-0 text-muted">
                  <FiSearch size={16} />
                </InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="Search by title, technology (e.g. React, MongoDB)..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="border-0 bg-transparent shadow-none"
                />
              </InputGroup>
            </Col>

            <Col lg={6} md={12} className="d-flex justify-content-lg-end">
              <Nav className="pill-nav-wrap pill-nav-scrollable">
                {categories.map((cat) => (
                  <Nav.Item key={cat}>
                    <Nav.Link
                      active={selectedCategory === cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`nav-link-modern ${selectedCategory === cat ? 'active' : ''}`}
                      style={{ cursor: 'pointer' }}
                    >
                      {cat}
                    </Nav.Link>
                  </Nav.Item>
                ))}
              </Nav>
            </Col>
          </Row>
        </div>

        {/* Project Results */}
        {loading ? (
          <Row className="g-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Col lg={4} md={6} key={i}>
                <CardSkeleton />
              </Col>
            ))}
          </Row>
        ) : projects.length === 0 ? (
          <div className="text-center py-5 card-clean p-5">
            <h4 className="fw-bold text-navy mb-2">No Projects Found</h4>
            <p className="text-muted mb-0">
              No project matched "{search}". Try searching another keyword or select another category filter.
            </p>
          </div>
        ) : (
          <div>
            <div className="text-muted small mb-3 fw-medium">
              Showing {projects.length} {projects.length === 1 ? 'project' : 'projects'}
            </div>
            <Row className="g-4">
              {projects.map((project) => (
                <Col lg={4} md={6} key={project._id}>
                  <ProjectCard project={project} />
                </Col>
              ))}
            </Row>
          </div>
        )}
      </Container>
    </div>
  );
};

export default Projects;
