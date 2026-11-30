import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';
import AdminNavbar from '../components/AdminNavbar';
import { messageService } from '../services/api';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchUnreadCount = async () => {
    try {
      const res = await messageService.getMessages({ status: 'unread', limit: 1 });
      if (res.data?.unreadCount !== undefined) {
        setUnreadCount(res.data.unreadCount);
      }
    } catch (e) {
      // Quiet fail if network/auth
    }
  };

  useEffect(() => {
    fetchUnreadCount();
  }, []);

  return (
    <div className="admin-wrapper">
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        unreadMessages={unreadCount}
      />

      <div className="admin-content-area">
        <AdminNavbar
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          unreadCount={unreadCount}
        />

        <main className="admin-body">
          <Outlet context={{ refreshUnread: fetchUnreadCount }} />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
