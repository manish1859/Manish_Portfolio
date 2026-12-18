import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import { Dropdown, Offcanvas } from 'react-bootstrap';
import {
  FiExternalLink,
  FiRefreshCw,
  FiBell,
  FiUser,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiChevronDown,
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { messageService, profileService, resolveAssetUrl } from '../services/api';

const TopNavLayout = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [unreadCount, setUnreadCount] = useState(0);
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const publicSiteUrl =
    import.meta.env.VITE_PUBLIC_SITE_URL ||
    (import.meta.env.PROD ? 'https://manishsinghkushwah.netlify.app' : 'http://localhost:5173');

  const navItems = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/profile', label: 'Profile' },
    { to: '/projects', label: 'Projects' },
    { to: '/skills', label: 'Skills' },
    { to: '/experience', label: 'Experience' },
    { to: '/messages', label: 'Messages', badge: unreadCount },
    { to: '/settings', label: 'Settings' },
  ];

  const fetchMeta = async () => {
    try {
      const [msgRes, profRes] = await Promise.all([
        messageService.getMessages({ status: 'unread', limit: 1 }),
        profileService.getProfile(),
      ]);
      if (msgRes.data?.unreadCount !== undefined) {
        setUnreadCount(msgRes.data.unreadCount);
      }
      if (profRes.data?.data?.avatar) {
        setAvatarUrl(profRes.data.data.avatar);
      }
    } catch {
      // ignore silent background fetch errors
    }
  };

  useEffect(() => {
    fetchMeta();
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleRefresh = () => {
    fetchMeta();
    setRefreshKey((k) => k + 1);
  };

  return (
    <div className="admin-glass-viewport">
      <div className="admin-glass-shell">
        {/* Top Horizontal Navigation Bar */}
        <header className="glass-topbar">
          {/* Left: Brand Logo */}
          <div className="d-flex align-items-center gap-3">
            <button
              className="icon-circle-btn d-lg-none"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Navigation"
            >
              <FiMenu size={18} />
            </button>

            <Link to="/dashboard" className="d-flex align-items-center gap-2 text-decoration-none">
              <div
                className="d-flex align-items-center justify-content-center rounded-circle shadow-sm"
                style={{
                  width: '38px',
                  height: '38px',
                  background: 'linear-gradient(135deg, #7C3AED, #6366F1)',
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="21"
                  height="21"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M3.9 18.4L5.35 5.6H8.4L12 12L15.6 5.6H18.65L20.1 18.4H16.85L15.8 10.8L12.5 16.8H11.5L8.2 10.8L7.15 18.4H3.9Z"
                    fill="#FFFFFF"
                    stroke="#FFFFFF"
                    strokeWidth="0.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="fw-bold text-navy d-none d-xl-inline" style={{ fontSize: '1rem' }}>
                MK Studio
              </span>
            </Link>
          </div>

          {/* Center: Pill Navigation Tabs */}
          <nav className="pill-nav-container d-none d-lg-inline-flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/dashboard'}
                className={({ isActive }) => `pill-nav-link ${isActive ? 'active' : ''}`}
              >
                <span>{item.label}</span>
                {item.badge > 0 && (
                  <span
                    className="badge rounded-pill"
                    style={{
                      backgroundColor: '#7C3AED',
                      color: '#fff',
                      fontSize: '0.68rem',
                      padding: '2px 7px',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Utility Icon Buttons & Profile Dropdown */}
          <div className="d-flex align-items-center gap-2">
            <a
              href={publicSiteUrl}
              target="_blank"
              rel="noreferrer"
              className="icon-circle-btn text-decoration-none"
              title="Open Public Portfolio"
            >
              <FiExternalLink size={16} />
            </a>

            <button
              type="button"
              onClick={handleRefresh}
              className="icon-circle-btn"
              title="Refresh Data"
            >
              <FiRefreshCw size={15} />
            </button>

            <Link
              to="/messages"
              className="icon-circle-btn position-relative text-decoration-none"
              title="Inbox / Messages"
            >
              <FiBell size={16} />
              {unreadCount > 0 && (
                <span
                  className="position-absolute top-0 end-0 rounded-circle bg-danger border border-white"
                  style={{ width: '10px', height: '10px' }}
                />
              )}
            </Link>

            <Dropdown align="end" className="ms-1">
              <Dropdown.Toggle
                as="button"
                className="d-flex align-items-center gap-2 border-0 bg-transparent p-0 shadow-none"
                style={{ cursor: 'pointer' }}
              >
                <div
                  className="rounded-circle overflow-hidden border border-2 border-white shadow-sm d-flex align-items-center justify-content-center text-white fw-bold"
                  style={{
                    width: '38px',
                    height: '38px',
                    background: 'linear-gradient(135deg, #7C3AED, #6366F1)',
                  }}
                >
                  {avatarUrl ? (
                    <img
                      src={resolveAssetUrl(avatarUrl)}
                      alt={admin?.name || 'Admin'}
                      className="w-100 h-100 object-fit-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  ) : (
                    admin?.name?.charAt(0) || 'M'
                  )}
                </div>
                <FiChevronDown size={14} className="text-muted d-none d-sm-inline" />
              </Dropdown.Toggle>

              <Dropdown.Menu className="border-0 shadow-lg rounded-4 p-2 mt-2" style={{ minWidth: '210px' }}>
                <div className="px-3 py-2 border-bottom mb-1">
                  <div className="fw-bold text-navy small">{admin?.name || 'Manish Singh Kushwah'}</div>
                  <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                    {admin?.email || 'admin@manishportfolio.dev'}
                  </div>
                </div>
                <Dropdown.Item as={Link} to="/profile" className="rounded-3 py-2 d-flex align-items-center gap-2 small">
                  <FiUser size={15} />
                  <span>Manage Profile</span>
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/settings" className="rounded-3 py-2 d-flex align-items-center gap-2 small">
                  <FiSettings size={15} />
                  <span>Site Settings</span>
                </Dropdown.Item>
                <Dropdown.Divider className="my-1" />
                <Dropdown.Item
                  onClick={handleLogout}
                  className="rounded-3 py-2 d-flex align-items-center gap-2 small text-danger fw-medium"
                >
                  <FiLogOut size={15} />
                  <span>Sign Out</span>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </header>

        {/* Mobile Offcanvas Navigation */}
        <Offcanvas show={mobileMenuOpen} onHide={() => setMobileMenuOpen(false)} placement="start">
          <Offcanvas.Header closeButton>
            <Offcanvas.Title className="fw-bold text-navy">MK Studio</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <nav className="d-flex flex-column gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/dashboard'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `pill-nav-link justify-content-between ${isActive ? 'active border' : ''}`
                  }
                >
                  <span>{item.label}</span>
                  {item.badge > 0 && (
                    <span className="badge rounded-pill" style={{ backgroundColor: '#7C3AED' }}>
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              ))}
            </nav>
          </Offcanvas.Body>
        </Offcanvas>

        {/* Main Workspace Body */}
        <main className="flex-grow-1">
          <Outlet key={refreshKey} context={{ refreshUnread: fetchMeta }} />
        </main>
      </div>
    </div>
  );
};

export default TopNavLayout;
