import React from 'react';
import { Dropdown, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiLogOut, FiUser, FiExternalLink, FiBell } from 'react-icons/fi';

const AdminNavbar = ({ onToggleSidebar, unreadCount = 0 }) => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <header className="admin-topbar">
      <div className="d-flex align-items-center gap-3">
        <button
          className="btn btn-sm btn-light border d-lg-none d-flex align-items-center justify-content-center p-2"
          onClick={onToggleSidebar}
          aria-label="Toggle Navigation"
        >
          <FiMenu size={18} />
        </button>

        <span className="fw-bold text-navy fs-5 d-none d-sm-inline">
          Management Studio
        </span>
      </div>

      <div className="d-flex align-items-center gap-3">
        <Link
          to="/"
          target="_blank"
          className="btn btn-sm btn-outline-secondary d-none d-md-inline-flex align-items-center gap-1"
        >
          <span>Live Site</span>
          <FiExternalLink size={14} />
        </Link>

        {/* Notification Icon */}
        <Link
          to="/admin/messages"
          className="btn btn-light position-relative p-2 rounded-circle border"
          aria-label="Messages Notification"
        >
          <FiBell size={18} className="text-secondary" />
          {unreadCount > 0 && (
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              style={{ fontSize: '0.65rem' }}
            >
              {unreadCount}
            </span>
          )}
        </Link>

        {/* Admin Profile Dropdown */}
        <Dropdown align="end">
          <Dropdown.Toggle
            variant="light"
            id="admin-dropdown"
            className="d-flex align-items-center gap-2 border bg-white py-1 px-2 rounded-3 shadow-none"
          >
            <div
              className="d-flex align-items-center justify-content-center rounded-circle bg-primary text-white fw-bold"
              style={{ width: '32px', height: '32px', fontSize: '0.85rem' }}
            >
              {admin?.name?.charAt(0) || 'A'}
            </div>
            <div className="d-none d-md-block text-start me-1">
              <div className="fw-semibold text-navy small" style={{ lineHeight: '1.2' }}>
                {admin?.name || 'Administrator'}
              </div>
              <div className="text-muted" style={{ fontSize: '0.72rem' }}>
                {admin?.email || 'admin@portfolio.dev'}
              </div>
            </div>
          </Dropdown.Toggle>

          <Dropdown.Menu className="shadow-lg border-0 py-2">
            <Dropdown.Item as={Link} to="/admin/profile" className="d-flex align-items-center gap-2 py-2">
              <FiUser size={16} />
              <span>Edit Profile</span>
            </Dropdown.Item>
            <Dropdown.Divider />
            <Dropdown.Item
              onClick={handleLogout}
              className="d-flex align-items-center gap-2 py-2 text-danger"
            >
              <FiLogOut size={16} />
              <span>Sign Out</span>
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </div>
    </header>
  );
};

export default AdminNavbar;
