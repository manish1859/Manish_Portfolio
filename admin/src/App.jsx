import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import TopNavLayout from './components/TopNavLayout';
import ProtectedRoute from './routes/ProtectedRoute';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ManageProfile from './pages/ManageProfile';
import ManageProjects from './pages/ManageProjects';
import ManageSkills from './pages/ManageSkills';
import ManageExperience from './pages/ManageExperience';
import ManageMessages from './pages/ManageMessages';
import ManageSettings from './pages/ManageSettings';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <TopNavLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="profile" element={<ManageProfile />} />
        <Route path="projects" element={<ManageProjects />} />
        <Route path="skills" element={<ManageSkills />} />
        <Route path="experience" element={<ManageExperience />} />
        <Route path="messages" element={<ManageMessages />} />
        <Route path="settings" element={<ManageSettings />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;
