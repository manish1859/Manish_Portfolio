import React from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { FiBriefcase, FiBookOpen, FiCalendar, FiMapPin, FiCheckCircle } from 'react-icons/fi';

const ExperienceSection = ({ experience = [] }) => {
  const workList = experience.filter(
    (item) => item.type === 'Experience' || item.type === 'Internship'
  );
  const eduList = experience.filter(
    (item) => item.type === 'Education' || item.type === 'Training' || item.type === 'Certification'
  );

  return (
    <section className="section-wrapper" id="experience">
      <Container>
        <div className="text-center mb-5">
          <div className="section-badge">Career Track</div>
          <h2 className="section-title">Experience & Education</h2>
          <p className="section-subtitle">
            Verified academic milestones and hands-on software development engagements.
          </p>
        </div>

        <Row className="gy-5">
          {/* Work Experience */}
          <Col lg={6}>
            <div className="d-flex align-items-center gap-2 mb-4">
              <div
                className="d-flex align-items-center justify-content-center p-2 rounded-3"
                style={{ backgroundColor: '#EDE9FE', color: '#7C3AED' }}
              >
                <FiBriefcase size={20} />
              </div>
              <h4 className="fw-bold text-navy mb-0">Professional Experience</h4>
            </div>

            <div className="d-flex flex-column gap-4">
              {workList.length === 0 ? (
                <p className="text-muted small">No work experience listed yet.</p>
              ) : (
                workList.map((item) => (
                  <Card key={item._id} className="card-clean p-4">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div>
                        <h5 className="fw-bold text-navy mb-1">{item.title}</h5>
                        <div className="fw-semibold small" style={{ color: '#7C3AED' }}>
                          {item.organization}
                        </div>
                      </div>
                      <Badge
                        bg="white"
                        className="text-dark border rounded-pill px-3 py-1 small fw-semibold"
                      >
                        {item.type}
                      </Badge>
                    </div>

                    <div className="d-flex align-items-center gap-3 text-muted small mb-3">
                      <span className="d-flex align-items-center gap-1">
                        <FiCalendar size={13} />
                        {item.startDate} — {item.endDate}
                      </span>
                      {item.location && (
                        <span className="d-flex align-items-center gap-1">
                          <FiMapPin size={13} />
                          {item.location}
                        </span>
                      )}
                    </div>

                    <p className="text-muted small mb-3" style={{ lineHeight: '1.65' }}>
                      {item.description}
                    </p>

                    {item.highlights && item.highlights.length > 0 && (
                      <ul className="list-unstyled mb-0 d-flex flex-column gap-2 small">
                        {item.highlights.map((h, i) => (
                          <li key={i} className="d-flex align-items-start gap-2 text-secondary">
                            <FiCheckCircle className="mt-1 flex-shrink-0" size={14} style={{ color: '#7C3AED' }} />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </Card>
                ))
              )}
            </div>
          </Col>

          {/* Education */}
          <Col lg={6}>
            <div className="d-flex align-items-center gap-2 mb-4">
              <div
                className="d-flex align-items-center justify-content-center p-2 rounded-3"
                style={{ backgroundColor: '#EDE9FE', color: '#7C3AED' }}
              >
                <FiBookOpen size={20} />
              </div>
              <h4 className="fw-bold text-navy mb-0">Education & Qualifications</h4>
            </div>

            <div className="d-flex flex-column gap-4">
              {eduList.length === 0 ? (
                <p className="text-muted small">No education entries listed yet.</p>
              ) : (
                eduList.map((item) => (
                  <Card key={item._id} className="card-clean p-4">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div>
                        <h5 className="fw-bold text-navy mb-1">{item.title}</h5>
                        <div className="fw-semibold small" style={{ color: '#7C3AED' }}>
                          {item.organization}
                        </div>
                      </div>
                      <Badge
                        bg="white"
                        className="text-dark border rounded-pill px-3 py-1 small fw-semibold"
                      >
                        {item.type}
                      </Badge>
                    </div>

                    <div className="d-flex align-items-center gap-3 text-muted small mb-3">
                      <span className="d-flex align-items-center gap-1">
                        <FiCalendar size={13} />
                        {item.startDate} — {item.endDate}
                      </span>
                      {item.location && (
                        <span className="d-flex align-items-center gap-1">
                          <FiMapPin size={13} />
                          {item.location}
                        </span>
                      )}
                    </div>

                    <p className="text-muted small mb-3" style={{ lineHeight: '1.65' }}>
                      {item.description}
                    </p>

                    {item.highlights && item.highlights.length > 0 && (
                      <ul className="list-unstyled mb-0 d-flex flex-column gap-2 small">
                        {item.highlights.map((h, i) => (
                          <li key={i} className="d-flex align-items-start gap-2 text-secondary">
                            <FiCheckCircle className="mt-1 flex-shrink-0" size={14} style={{ color: '#7C3AED' }} />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </Card>
                ))
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ExperienceSection;
