import React, { useState, useEffect } from 'react';
import { Row, Col, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
  FiFolder,
  FiMail,
  FiCpu,
  FiBriefcase,
  FiArrowUpRight,
  FiMoreVertical,
  FiCalendar,
} from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { dashboardService, skillService } from '../services/api';

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
};

// Segmented Semi-Circular Arc Gauge (matches reference UI)
const SegmentedArcGauge = ({ percentage = 85 }) => {
  const totalSegments = 22;
  const clamped = Math.max(0, Math.min(100, percentage));
  const activeSegments = Math.round((clamped / 100) * totalSegments);
  const cx = 110;
  const cy = 105;
  const radius = 80;

  const segments = Array.from({ length: totalSegments }).map((_, idx) => {
    const startAngle = 180 + (idx * 180) / totalSegments;
    const endAngle = 180 + ((idx + 1) * 180) / totalSegments - 3.5;
    const rad1 = (startAngle * Math.PI) / 180;
    const rad2 = (endAngle * Math.PI) / 180;

    const x1 = cx + radius * Math.cos(rad1);
    const y1 = cy + radius * Math.sin(rad1);
    const x2 = cx + radius * Math.cos(rad2);
    const y2 = cy + radius * Math.sin(rad2);

    const isActive = idx < activeSegments;
    return (
      <path
        key={idx}
        d={`M ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2}`}
        fill="none"
        stroke={isActive ? '#8B5CF6' : '#E2E8F0'}
        strokeWidth="12"
        strokeLinecap="round"
      />
    );
  });

  return (
    <div className="position-relative d-flex flex-column align-items-center my-2">
      <svg width="220" height="125" viewBox="0 0 220 125">
        {segments}
      </svg>
      <div
        className="position-absolute text-center"
        style={{ bottom: '12px', left: '50%', transform: 'translateX(-50%)' }}
      >
        <div className="fw-extrabold text-navy" style={{ fontSize: '1.75rem', lineHeight: 1.1 }}>
          {clamped.toFixed(1)}%
        </div>
        <div className="text-muted small fw-semibold" style={{ fontSize: '0.75rem' }}>
          Published
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { admin } = useAuth();
  const [data, setData] = useState(null);
  const [skillsGrouped, setSkillsGrouped] = useState({});
  const [loading, setLoading] = useState(true);
  const [activeBarIndex, setActiveBarIndex] = useState(3);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);
        const [dashRes, skillRes] = await Promise.all([
          dashboardService.getStats(),
          skillService.getSkills(),
        ]);
        if (dashRes.data?.success) {
          setData(dashRes.data.data);
        }
        if (skillRes.data?.grouped) {
          setSkillsGrouped(skillRes.data.grouped);
        }
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" style={{ color: '#7C3AED' }} />
        <p className="mt-3 text-muted small fw-semibold">Loading live portfolio analytics...</p>
      </div>
    );
  }

  const stats = data?.stats || {
    totalProjects: 0,
    featuredProjects: 0,
    publishedProjects: 0,
    totalSkills: 0,
    totalExperience: 0,
    totalMessages: 0,
    unreadMessages: 0,
  };

  const profile = data?.profile || {};
  const recentMessages = data?.recentMessages || [];

  // Calculate Profile Completion %
  const completionChecks = [
    !!profile.fullName,
    !!profile.title,
    !!profile.aboutMe,
    !!profile.avatar,
    !!profile.resumeUrl,
    !!profile.socialLinks?.github,
    stats.totalProjects > 0,
    stats.totalSkills > 0,
  ];
  const profileCompletion = Math.round(
    (completionChecks.filter(Boolean).length / completionChecks.length) * 100
  );

  // Publish Rate %
  const publishRate =
    stats.totalProjects > 0 ? (stats.publishedProjects / stats.totalProjects) * 100 : 100;

  // Bar Chart Dataset from real MongoDB counts
  const chartData = [
    { label: 'Frontend', value: skillsGrouped.Frontend?.length || 0, tag: 'Skills' },
    { label: 'Backend', value: skillsGrouped.Backend?.length || 0, tag: 'Skills' },
    { label: 'Database', value: skillsGrouped.Database?.length || 0, tag: 'Skills' },
    { label: 'Projects', value: stats.totalProjects || 0, tag: 'Live' },
    { label: 'Featured', value: stats.featuredProjects || 0, tag: 'Showcase' },
    { label: 'Tools', value: skillsGrouped.Tools?.length || 0, tag: 'Skills' },
    { label: 'Career', value: stats.totalExperience || 0, tag: 'Entries' },
    { label: 'Inbox', value: stats.totalMessages || 0, tag: 'Inquiries' },
  ];

  const maxChartVal = Math.max(...chartData.map((d) => d.value), 5);
  const firstName = (admin?.name || 'Manish').split(' ')[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Greeting Header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <h3 className="fw-extrabold text-navy mb-0" style={{ fontSize: '1.5rem' }}>
          {getGreeting()}, {firstName}!
        </h3>
        <div className="d-flex align-items-center gap-2">
          <span className="pill-badge-violet">MERN Portfolio CMS</span>
        </div>
      </div>

      {/* Main Bento Grid: Left 8 Cols, Right 4 Cols */}
      <Row className="g-3">
        {/* LEFT COLUMN */}
        <Col lg={8}>
          {/* Top Row: 4 Compact KPI Cards */}
          <Row className="g-3 mb-3">
            <Col sm={6} xl={3}>
              <Link to="/projects" className="text-decoration-none">
                <div className="bento-card p-3 h-100">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="bento-kpi-icon">
                      <FiFolder size={18} />
                    </div>
                    <FiMoreVertical size={15} className="text-muted" />
                  </div>
                  <div className="fw-extrabold text-navy" style={{ fontSize: '1.65rem', lineHeight: 1.1 }}>
                    {stats.totalProjects}
                  </div>
                  <div className="text-muted small mt-1" style={{ fontSize: '0.78rem' }}>
                    Total portfolio projects
                  </div>
                </div>
              </Link>
            </Col>

            <Col sm={6} xl={3}>
              <Link to="/messages" className="text-decoration-none">
                <div className="bento-card p-3 h-100">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="bento-kpi-icon">
                      <FiMail size={18} />
                    </div>
                  </div>
                  <div className="fw-extrabold text-navy" style={{ fontSize: '1.65rem', lineHeight: 1.1 }}>
                    {stats.unreadMessages}
                  </div>
                  <div className="text-muted small mt-1" style={{ fontSize: '0.78rem' }}>
                    Unread client inquiries
                  </div>
                </div>
              </Link>
            </Col>

            <Col sm={6} xl={3}>
              <Link to="/skills" className="text-decoration-none">
                <div className="bento-card p-3 h-100">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="bento-kpi-icon">
                      <FiCpu size={18} />
                    </div>
                  </div>
                  <div className="fw-extrabold text-navy" style={{ fontSize: '1.65rem', lineHeight: 1.1 }}>
                    {stats.totalSkills}
                  </div>
                  <div className="text-muted small mt-1" style={{ fontSize: '0.78rem' }}>
                    Tracked tech skills
                  </div>
                </div>
              </Link>
            </Col>

            <Col sm={6} xl={3}>
              <Link to="/experience" className="text-decoration-none">
                <div className="bento-card p-3 h-100">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="bento-kpi-icon">
                      <FiBriefcase size={18} />
                    </div>
                  </div>
                  <div className="fw-extrabold text-navy" style={{ fontSize: '1.65rem', lineHeight: 1.1 }}>
                    {stats.totalExperience}
                  </div>
                  <div className="text-muted small mt-1" style={{ fontSize: '0.78rem' }}>
                    Experience & education
                  </div>
                </div>
              </Link>
            </Col>
          </Row>

          {/* Middle Card: Portfolio Distribution Chart (Striped Lavender Bars) */}
          <div className="bento-card p-4 mb-3">
            <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
              <div>
                <h5 className="fw-bold text-navy mb-1">Portfolio Overview</h5>
                <div className="text-muted small" style={{ fontSize: '0.8rem' }}>
                  Real-time distribution across all database collections
                </div>
              </div>

              <div className="d-flex align-items-center gap-2">
                <span className="btn-pill-white py-1 px-3 small" style={{ fontSize: '0.78rem' }}>
                  <FiCalendar size={13} />
                  <span>Live MongoDB</span>
                </span>
                <Link to="/projects" className="arrow-circle-btn" title="Open Projects">
                  <FiArrowUpRight size={16} />
                </Link>
              </div>
            </div>

            {/* Dual Metric Highlights */}
            <div className="d-flex flex-wrap gap-4 mb-4">
              <div>
                <div className="text-muted small" style={{ fontSize: '0.75rem' }}>
                  Featured Showcase
                </div>
                <div className="d-flex align-items-center gap-2">
                  <span className="fw-extrabold text-navy fs-4">{stats.featuredProjects}</span>
                  <span className="pill-badge-violet">Highlighted</span>
                </div>
              </div>

              <div>
                <div className="text-muted small" style={{ fontSize: '0.75rem' }}>
                  Published Live
                </div>
                <div className="d-flex align-items-center gap-2">
                  <span className="fw-extrabold text-navy fs-4">{stats.publishedProjects}</span>
                  <span className="pill-badge-green">+{publishRate.toFixed(0)}%</span>
                </div>
              </div>
            </div>

            {/* Striped Bar Chart */}
            <div
              className="d-flex align-items-end justify-content-between gap-2 pt-4 pb-1 px-2"
              style={{ height: '190px' }}
            >
              {chartData.map((bar, idx) => {
                const heightPct = Math.max(18, Math.round((bar.value / maxChartVal) * 100));
                const isSelected = activeBarIndex === idx;
                return (
                  <div
                    key={bar.label}
                    onMouseEnter={() => setActiveBarIndex(idx)}
                    onClick={() => setActiveBarIndex(idx)}
                    className="d-flex flex-column align-items-center flex-grow-1 position-relative h-100 justify-content-end"
                    style={{ cursor: 'pointer' }}
                  >
                    {/* Floating Tooltip on active bar */}
                    {isSelected && (
                      <div
                        className="position-absolute bg-white shadow-sm border rounded-3 px-2 py-1 text-center"
                        style={{
                          top: '-8px',
                          zIndex: 5,
                          fontSize: '0.7rem',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        <div className="fw-bold text-navy">{bar.value} {bar.tag}</div>
                      </div>
                    )}

                    {/* Bar Column */}
                    <div
                      className="w-100 rounded-3 transition"
                      style={{
                        maxWidth: '46px',
                        height: `${heightPct}%`,
                        backgroundColor: isSelected ? '#7C3AED' : '#DDD6FE',
                        backgroundImage: isSelected
                          ? 'none'
                          : 'repeating-linear-gradient(-45deg, rgba(255,255,255,0.45), rgba(255,255,255,0.45) 4px, transparent 4px, transparent 8px)',
                        transition: 'all 0.25s ease',
                        boxShadow: isSelected ? '0 6px 16px rgba(124, 58, 237, 0.3)' : 'none',
                      }}
                    />

                    <span
                      className={`mt-2 ${isSelected ? 'fw-bold text-navy' : 'text-muted'}`}
                      style={{ fontSize: '0.72rem' }}
                    >
                      {bar.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Card: Recent Inquiries */}
          <div className="bento-card p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="fw-bold text-navy mb-0">Recent Inquiries</h6>
              <Link to="/messages" className="text-decoration-none small fw-semibold" style={{ color: '#7C3AED' }}>
                View all &rarr;
              </Link>
            </div>

            {recentMessages.length === 0 ? (
              <p className="text-muted small mb-0">No contact inquiries received yet.</p>
            ) : (
              <div className="d-flex flex-column gap-2">
                {recentMessages.slice(0, 4).map((msg) => (
                  <Link
                    key={msg._id}
                    to="/messages"
                    className="d-flex align-items-center justify-content-between p-2 rounded-3 text-decoration-none hover-bg-white"
                    style={{
                      background: 'rgba(255, 255, 255, 0.55)',
                      border: '1px solid rgba(255, 255, 255, 0.8)',
                    }}
                  >
                    <div className="d-flex align-items-center gap-3 min-w-0">
                      <div
                        className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold flex-shrink-0"
                        style={{
                          width: '34px',
                          height: '34px',
                          background: 'linear-gradient(135deg, #8B5CF6, #6366F1)',
                          fontSize: '0.82rem',
                        }}
                      >
                        {msg.name?.charAt(0).toUpperCase() || 'U'}
                      </div>
                      <div className="fw-semibold text-navy small text-truncate" style={{ minWidth: '110px' }}>
                        {msg.name}
                      </div>
                      <div className="text-muted small text-truncate d-none sm:d-block d-md-block">
                        {msg.subject}
                      </div>
                    </div>

                    <div className="d-flex align-items-center gap-3 flex-shrink-0 ms-2">
                      <span className={msg.isRead ? 'pill-badge-green' : 'pill-badge-coral'}>
                        {msg.isRead ? 'Read' : 'Unread'}
                      </span>
                      <span className="text-muted small d-none d-sm-inline" style={{ fontSize: '0.75rem' }}>
                        {new Date(msg.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </Col>

        {/* RIGHT COLUMN */}
        <Col lg={4} className="d-flex flex-column gap-3">
          {/* Top Right: Profile / Formation Status Card */}
          <div className="bento-card p-4">
            <div className="d-flex justify-content-between align-items-start mb-3">
              <div>
                <h5 className="fw-bold text-navy mb-0">Profile status</h5>
                <span className="text-muted small" style={{ fontSize: '0.8rem' }}>
                  {profileCompletion === 100 ? 'Complete & Live' : 'In progress'}
                </span>
              </div>
              <Link to="/profile" className="arrow-circle-btn" title="Edit Profile">
                <FiArrowUpRight size={16} />
              </Link>
            </div>

            <div className="striped-progress-track mb-3">
              <div
                className="striped-progress-fill"
                style={{ width: `${profileCompletion}%` }}
              />
            </div>

            <div className="mb-3">
              <div className="fw-bold text-navy small">Profile Readiness: {profileCompletion}%</div>
              <div className="text-muted small" style={{ fontSize: '0.78rem' }}>
                {profile?.availabilityStatus || 'Available for full-time & freelance'}
              </div>
            </div>

            <Link to="/profile" className="btn-pill-white w-100">
              View & Edit Profile
            </Link>
          </div>

          {/* Bottom Right: Success Rate / Publish Health Card */}
          <div className="bento-card p-4 flex-grow-1 d-flex flex-column justify-content-between">
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <h5 className="fw-bold text-navy mb-0">Publish Rate</h5>
                <span className="text-muted small" style={{ fontSize: '0.78rem' }}>
                  Live projects vs total drafts
                </span>
              </div>
              <Link to="/projects" className="arrow-circle-btn" title="Manage Projects">
                <FiArrowUpRight size={16} />
              </Link>
            </div>

            <SegmentedArcGauge percentage={publishRate} />

            <p className="text-muted text-center small mb-3" style={{ fontSize: '0.78rem', lineHeight: 1.5 }}>
              Keep your portfolio fresh by publishing completed MERN projects and updating your skills.
            </p>

            <div className="d-flex justify-content-around text-center pt-2 border-top" style={{ borderColor: 'rgba(226,232,240,0.6)' }}>
              <div>
                <div className="text-muted small" style={{ fontSize: '0.72rem' }}>Projects</div>
                <div className="fw-extrabold text-navy fs-5">{stats.totalProjects}</div>
              </div>
              <div>
                <div className="text-muted small" style={{ fontSize: '0.72rem' }}>Inquiries</div>
                <div className="fw-extrabold text-navy fs-5">{stats.totalMessages}</div>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </motion.div>
  );
};

export default Dashboard;
