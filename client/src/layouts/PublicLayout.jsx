import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import PublicNavbar from '../components/Navbar';
import PublicFooter from '../components/Footer';
import { profileService, settingsService } from '../services/api';

const PublicLayout = () => {
  const [profile, setProfile] = useState(null);
  const [settings, setSettings] = useState(null);
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  // Always open new routes from the top (bypassing CSS smooth-scroll)
  useEffect(() => {
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    html.scrollTop = 0;
    document.body.scrollTop = 0;
    html.style.scrollBehavior = prevBehavior;
  }, [pathname]);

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
      <motion.div
        style={{
          scaleX,
          transformOrigin: '0%',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, #7C3AED, #6366F1)',
          zIndex: 1040,
          pointerEvents: 'none',
        }}
      />
      <PublicNavbar profile={profile} />
      <main className="flex-grow-1" style={{ position: 'relative', zIndex: 1 }}>
        <Outlet context={{ profile, settings }} />
      </main>
      <PublicFooter profile={profile} settings={settings} />
    </div>
  );
};

export default PublicLayout;
