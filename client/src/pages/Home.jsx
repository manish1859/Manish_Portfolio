import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import SkillsSection from '../components/SkillsSection';
import ProjectsSection from '../components/ProjectsSection';
import ExperienceSection from '../components/ExperienceSection';
import ContactSection from '../components/ContactSection';
import { projectService, skillService, experienceService } from '../services/api';

const ScrollReveal = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 22 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

const Home = () => {
  const { profile, settings } = useOutletContext();
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [experience, setExperience] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolioData = async () => {
      try {
        setLoading(true);
        const [projRes, skillRes, expRes] = await Promise.all([
          projectService.getProjects(),
          skillService.getSkills(),
          experienceService.getExperience(),
        ]);

        if (projRes.data?.data) setProjects(projRes.data.data);
        if (skillRes.data?.data) setSkills(skillRes.data.data);
        if (expRes.data?.data) setExperience(expRes.data.data);
      } catch (err) {
        console.error('Error fetching home portfolio data:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolioData();
  }, []);

  return (
    <div>
      <HeroSection profile={profile} />
      <ScrollReveal>
        <AboutSection profile={profile} />
      </ScrollReveal>
      <ScrollReveal>
        <SkillsSection skills={skills} loading={loading} />
      </ScrollReveal>
      <ScrollReveal>
        <ProjectsSection projects={projects} loading={loading} />
      </ScrollReveal>
      <ScrollReveal>
        <ExperienceSection experience={experience} loading={loading} />
      </ScrollReveal>
      <ScrollReveal>
        <ContactSection profile={profile} settings={settings} />
      </ScrollReveal>
    </div>
  );
};

export default Home;
