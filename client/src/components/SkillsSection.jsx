import React, { useState } from 'react';
import { Container, Row, Col, Nav } from 'react-bootstrap';
import SkillCard from './SkillCard';
import { SkillSkeleton } from './LoadingSkeleton';

const SkillsSection = ({ skills = [], loading = false }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];

  const filteredSkills =
    activeCategory === 'All'
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section className="section-wrapper" id="skills">
      <Container>
        <div className="text-center mb-5">
          <div className="section-badge">Technical Stack</div>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">
            A comprehensive overview of my tools, frameworks, and programming proficiencies across the stack.
          </p>

          {/* Glass Pill Category Filter Tabs */}
          <Nav className="pill-nav-wrap pill-nav-scrollable justify-content-start justify-content-sm-center mb-2">
            {categories.map((cat) => (
              <Nav.Item key={cat}>
                <Nav.Link
                  active={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`nav-link-modern ${activeCategory === cat ? 'active' : ''}`}
                  style={{ cursor: 'pointer' }}
                >
                  {cat}
                </Nav.Link>
              </Nav.Item>
            ))}
          </Nav>
        </div>

        {loading ? (
          <Row className="g-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <Col lg={3} md={4} sm={6} key={i}>
                <SkillSkeleton />
              </Col>
            ))}
          </Row>
        ) : filteredSkills.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <p>No skills found in this category.</p>
          </div>
        ) : (
          <Row className="g-3">
            {filteredSkills.map((skill) => (
              <Col lg={3} md={4} sm={6} key={skill._id || skill.name}>
                <SkillCard skill={skill} />
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </section>
  );
};

export default SkillsSection;
