import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import PublicNavbar from '../components/Navbar';
import PublicFooter from '../components/Footer';
import { profileService, settingsService } from '../services/api';

const PublicLayout = () => {
  const [profile, setProfile] = useState(null);
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, settingsRes] = await Promise.all([
          profileService.getProfile(),
          settingsService.getSettings(),
        ]);
        if (profileRes.data?.data) {
          setProfile(profileRes.data.data);
        }
        if (settingsRes.data?.data) {
          setSettings(settingsRes.data.data);
        }
      } catch (err) {
        console.warn('Could not load site metadata for public layout:', err.message);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="d-flex flex-column min-vh-100">
      <PublicNavbar profile={profile} />
      <main className="flex-grow-1" style={{ position: 'relative', zIndex: 1 }}>
        <Outlet context={{ profile, settings }} />
      </main>
      <PublicFooter profile={profile} settings={settings} />
    </div>
  );
};

export default PublicLayout;
