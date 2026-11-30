import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Table, Badge, Button, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
  FiFolder,
  FiCpu,
  FiBriefcase,
  FiMail,
  FiStar,
  FiArrowRight,
  FiExternalLink,
  FiPlus,
  FiCheckCircle,
} from 'react-icons/fi';
import { dashboardService } from '../services/api';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await dashboardService.getStats();
      if (res.data?.success) {
        setData(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching dashboard stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3 text-muted fw-semibold">Loading real-time database statistics...</p>
      </div>
    );
  }

  const stats = data?.stats || {
    totalProjects: 0,
    featuredProjects: 0,
    totalSkills: 0,
    totalExperience: 0,
    totalMessages: 0,
    unreadMessages: 0,
  };

  const statCards = [
    {
      title: 'Total Projects',
      value: stats.totalProjects,
      sub: `${stats.featuredProjects} Featured`,
      icon: <FiFolder size={24} />,
      color: '#2563EB',
      link: '/admin/projects',
    },
    {
      title: 'Skills Tracked',
      value: stats.totalSkills,
      sub: 'Categorized Across Stack',
      icon: <FiCpu size={24} />,
      color: '#0D9488',
      link: '/admin/skills',
    },
    {
      title: 'Experience & Edu',
      value: stats.totalExperience,
      sub: 'Verified Milestones',
      icon: <FiBriefcase size={24} />,
      color: '#6366F1',
      link: '/admin/experience',
    },
    {
      title: 'Contact Messages',
      value: stats.totalMessages,
      sub: `${stats.unreadMessages} Unread Inquiries`,
      icon: <FiMail size={24} />,
      color: stats.unreadMessages > 0 ? '#EF4444' : '#10B981',
      link: '/admin/messages',
    },
  ];

  return (
    <div>
      {/* Top Banner */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h2 className="fw-extrabold text-navy mb-1">System Overview</h2>
          <p className="text-muted small mb-0">
            Real-time MongoDB metrics and management controls for Manish Singh Kushwah.
          </p>
        </div>

        <div className="d-flex gap-2">
          <Link to="/admin/projects" className="btn-primary-modern text-decoration-none py-2 px-3 small">
            <FiPlus size={16} />
            <span>New Project</span>
          </Link>
          <Link to="/admin/skills" className="btn-secondary-modern text-decoration-none py-2 px-3 small">
            <FiPlus size={16} />
            <span>Add Skill</span>
          </Link>
        </div>
      </div>

      {/* 4 Core Metrics Grid */}
      <Row className="g-3 mb-4">
        {statCards.map((card, idx) => (
          <Col lg={3} sm={6} key={idx}>
            <Card className="card-clean border p-4 h-100">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <span className="text-muted small fw-semibold">{card.title}</span>
                <div
                  className="d-flex align-items-center justify-content-center p-2 rounded-3 text-white"
                  style={{ backgroundColor: card.color, width: '40px', height: '40px' }}
                >
                  {card.icon}
                </div>
              </div>
              <h2 className="fw-extrabold text-navy mb-1">{card.value}</h2>
              <div className="d-flex justify-content-between align-items-center mt-2">
                <span className="text-muted small" style={{ fontSize: '0.8rem' }}>
                  {card.sub}
                </span>
                <Link to={card.link} className="text-primary small fw-semibold text-decoration-none">
                  Manage &rarr;
                </Link>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Tables Grid: Recent Inquiries & Projects */}
      <Row className="g-4">
        {/* Recent Messages */}
        <Col lg={6}>
          <Card className="card-clean border overflow-hidden h-100">
            <div className="p-3 bg-white border-bottom d-flex justify-content-between align-items-center">
              <h5 className="fw-bold text-navy mb-0 d-flex align-items-center gap-2">
                <FiMail size={18} className="text-primary" />
                <span>Recent Inquiries</span>
              </h5>
              <Link to="/admin/messages" className="text-primary small fw-semibold text-decoration-none">
                View All
              </Link>
            </div>

            <div className="table-responsive">
              <Table className="table-modern mb-0">
                <thead>
                  <tr>
                    <th>Sender</th>
                    <th>Subject</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {data?.recentMessages?.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center py-4 text-muted small">
                        No contact inquiries yet.
                      </td>
                    </tr>
                  ) : (
                    data?.recentMessages?.map((msg) => (
                      <tr key={msg._id}>
                        <td>
                          <div className="fw-semibold text-navy">{msg.name}</div>
                          <div className="text-muted small" style={{ fontSize: '0.75rem' }}>
                            {msg.email}
                          </div>
                        </td>
                        <td>
                          <div className="text-truncate" style={{ maxWidth: '160px' }}>
                            {msg.subject}
                          </div>
                        </td>
                        <td>
                          {msg.isRead ? (
                            <Badge bg="light" className="text-secondary border">
                              Read
                            </Badge>
                          ) : (
                            <Badge bg="danger">New / Unread</Badge>
                          )}
                        </td>
                        <td className="text-muted small">
                          {new Date(msg.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </Table>
            </div>
          </Card>
        </Col>

        {/* Recently Updated Projects */}
        <Col lg={6}>
          <Card className="card-clean border overflow-hidden h-100">
            <div className="p-3 bg-white border-bottom d-flex justify-content-between align-items-center">
              <h5 className="fw-bold text-navy mb-0 d-flex align-items-center gap-2">
                <FiFolder size={18} className="text-primary" />
                <span>Active Projects</span>
              </h5>
              <Link to="/admin/projects" className="text-primary small fw-semibold text-decoration-none">
                Manage Projects
              </Link>
            </div>

            <div className="table-responsive">
              <Table className="table-modern mb-0">
                <thead>
                  <tr>
                    <th>Project</th>
                    <th>Category</th>
                    <th>Visibility</th>
                    <th>Featured</th>
                  </tr>
                </thead>
                <tbody>
                  {data?.recentProjects?.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center py-4 text-muted small">
                        No projects in database.
                      </td>
                    </tr>
                  ) : (
                    data?.recentProjects?.map((proj) => (
                      <tr key={proj._id}>
                        <td>
                          <div className="fw-semibold text-navy">{proj.title}</div>
                          <div className="text-muted small" style={{ fontSize: '0.75rem' }}>
                            {proj.technologies?.slice(0, 3).join(', ')}
                          </div>
                        </td>
                        <td>
                          <Badge bg="light" className="text-secondary border">
                            {proj.category}
                          </Badge>
                        </td>
                        <td>
                          {proj.isPublished ? (
                            <span className="text-success small fw-medium d-flex align-items-center gap-1">
                              <FiCheckCircle size={12} />
                              Published
                            </span>
                          ) : (
                            <span className="text-muted small">Draft</span>
                          )}
                        </td>
                        <td>
                          {proj.isFeatured ? (
                            <Badge bg="primary">Featured</Badge>
                          ) : (
                            <span className="text-muted small">-</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </Table>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
