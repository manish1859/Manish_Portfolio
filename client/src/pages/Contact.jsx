import React from 'react';
import { useOutletContext } from 'react-router-dom';
import ContactSection from '../components/ContactSection';

const Contact = () => {
  const { profile, settings } = useOutletContext();

  return (
    <div className="py-3">
      <ContactSection profile={profile} settings={settings} />
    </div>
  );
};

export default Contact;
