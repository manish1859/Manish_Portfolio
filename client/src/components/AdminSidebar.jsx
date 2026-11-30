import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  FiGrid,
  FiUser,
  FiFolder,
  FiCpu,
  FiBriefcase,
  FiMail,
  FiSettings,
  FiExternalLink,
  FiX,
} from 'react-icons/fi';

const AdminSidebar = ({ isOpen, onClose, unreadMessages = 0 }) => {
  const navItems = [
    { to: '/admin/dashboard', icon: <FiGrid size={18} />, label: 'Dashboard Overview' },
    { to: '/admin/profile', icon: <FiUser size={18} />, label: 'Profile Manager' },
    { to: '/admin/projects', icon: <FiFolder size={18} />, label: 'Projects CRUD' },
    { to: '/admin/skills', icon: <FiCpu size={18} />, label: 'Skills & Tech' },
    { to: '/admin/experience', icon: <FiBriefcase size={18} />, label: 'Experience & Edu' },
    {
      to: '/admin/messages',
      icon: <FiMail size={18} />,
      label: 'Inquiries',
      badge: unreadMessages > 0 ? unreadMessages : null,
    },
    { to: '/admin/settings', icon: <FiSettings size={18} />, label: 'Website Settings' },
  ];

  return (
    <aside className={`admin-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-brand d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center gap-2">
          <div
            className="d-flex align-items-center justify-content-center text-white fw-bold rounded-3"
            style={{
              width: '34px',
              height: '34px',
              background: 'linear-gradient(135deg, #2563EB, #3B82F6)',
              fontSize: '1rem',
            }}
          >
            MK
          </div>
          <div>
            <div className="fw-bold text-white fs-6" style={{ lineHeight: '1.2' }}>
              Admin Console
            </div>
            <div className="text-secondary small" style={{ fontSize: '0.72rem' }}>
              v1.0 • MERN Stack
            </div>
          </div>
        </div>

        <button
          className="btn btn-sm btn-link text-secondary d-lg-none p-0"
          onClick={onClose}
          aria-label="Close Sidebar"
        >
          <FiX size={20} />
        </button>
      </div>

      <nav className="d-flex flex-column py-3 flex-grow-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/admin/dashboard'}
            className={({ isActive }) =>
              `nav-item-link text-decoration-none ${isActive ? 'active' : ''}`
            }
            onClick={onClose}
          >
            {item.icon}
            <span className="flex-grow-1">{item.label}</span>
            {item.badge && (
              <span className="badge bg-danger rounded-pill px-2 py-1 small">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer link to public portfolio */}
      <div className="p-3 border-top" style={{ borderColor: 'rgba(255, 255, 255, 0.08)' }}>
        <Link
          to="/"
          target="_blank"
          className="d-flex align-items-center justify-content-between text-decoration-none text-light small px-3 py-2 rounded-2 bg-white bg-opacity-10 hover-bg-opacity-20"
        >
          <span>View Public Site</span>
          <FiExternalLink size={14} />
        </Link>
      </div>
    </aside>
  );
};

export default AdminSidebar;
