import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Spinner } from 'react-bootstrap';

// Eagerly loaded initial layout & home page
import PublicLayout from './layouts/PublicLayout';
import Home from './pages/Home';

// Lazy-loaded Public Pages
const About = lazy(() => import('./pages/About'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Lazy-loaded Admin Pages & Guard (excluded from initial public bundle)
const AdminLayout = lazy(() => import('./layouts/AdminLayout'));
const ProtectedRoute = lazy(() => import('./routes/ProtectedRoute'));
const Login = lazy(() => import('./admin/Login'));
const Dashboard = lazy(() => import('./admin/Dashboard'));
const ManageProfile = lazy(() => import('./admin/ManageProfile'));
const ManageProjects = lazy(() => import('./admin/ManageProjects'));
const ManageSkills = lazy(() => import('./admin/ManageSkills'));
const ManageExperience = lazy(() => import('./admin/ManageExperience'));
const ManageMessages = lazy(() => import('./admin/ManageMessages'));
const ManageSettings = lazy(() => import('./admin/ManageSettings'));

const PageLoader = () => (
  <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
    <Spinner animation="border" variant="primary" />
  </div>
);

function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
      {/* Public Portfolio Routes */}
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:id" element={<ProjectDetail />} />
        <Route path="contact" element={<Contact />} />
      </Route>

      {/* Admin Authentication Route */}
      <Route path="/admin/login" element={<Login />} />

      {/* Protected Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="profile" element={<ManageProfile />} />
        <Route path="projects" element={<ManageProjects />} />
        <Route path="skills" element={<ManageSkills />} />
        <Route path="experience" element={<ManageExperience />} />
        <Route path="messages" element={<ManageMessages />} />
        <Route path="settings" element={<ManageSettings />} />
      </Route>

      {/* Catch-all 404 Route */}
      <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default App;
