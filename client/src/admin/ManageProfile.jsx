import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Form, Button, Spinner, Alert } from 'react-bootstrap';
import { FiSave, FiUploadCloud, FiLock, FiCheckCircle, FiUser } from 'react-icons/fi';
import { profileService, authService, resolveAssetUrl } from '../services/api';
import ToastNotification from '../components/ToastNotification';

const ManageProfile = () => {
  const [profile, setProfile] = useState({
    fullName: '',
    title: '',
    tagline: '',
    bio: '',
    aboutMe: '',
    educationAndGoals: '',
    email: '',
    phone: '',
    location: '',
    isAvailableForHire: true,
    availabilityStatus: '',
    avatar: '',
    resumeUrl: '',
    socialLinks: {
      github: '',
      linkedin: '',
      // twitter: '',
      // leetcode: '',
    },
    stats: {
      yearsExperience: 0,
      projectsCompleted: 0,
      happyClients: 0,
      codeCommits: 0,
    },
  });

  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarError, setAvatarError] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '' });
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordMsg, setPasswordMsg] = useState({ type: '', text: '' });
  const [toast, setToast] = useState({ show: false, title: '', message: '', type: 'success' });

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await profileService.getProfile();
      if (res.data?.data) {
        setProfile(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching profile:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProfile((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSocialChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [name]: value,
      },
    }));
  };

  const handleStatsChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        [name]: Number(value) || 0,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const formData = new FormData();

      // Append text fields
      Object.keys(profile).forEach((key) => {
        if (key === 'socialLinks' || key === 'stats') {
          formData.append(key, JSON.stringify(profile[key]));
        } else if (key !== 'avatar' && key !== 'resumeUrl') {
          formData.append(key, profile[key]);
        }
      });

      // Append files if selected
      if (avatarFile) formData.append('avatar', avatarFile);
      if (resumeFile) formData.append('resume', resumeFile);

      const res = await profileService.updateProfile(formData);
      if (res.data?.success) {
        setProfile(res.data.data);
        setAvatarFile(null);
        setResumeFile(null);
        setToast({
          show: true,
          title: 'Profile Updated',
          message: 'Profile details and assets have been saved successfully.',
          type: 'success',
        });
      }
    } catch (err) {
      setToast({
        show: true,
        title: 'Update Failed',
        message: err.response?.data?.message || 'Error saving profile.',
        type: 'danger',
      });
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!passwords.currentPassword || !passwords.newPassword) {
      setPasswordMsg({ type: 'danger', text: 'Please fill in both password fields.' });
      return;
    }
    try {
      setPasswordSaving(true);
      setPasswordMsg({ type: '', text: '' });
      const res = await authService.updatePassword(passwords);
      if (res.data?.success) {
        setPasswordMsg({ type: 'success', text: 'Admin password successfully updated.' });
        setPasswords({ currentPassword: '', newPassword: '' });
      }
    } catch (err) {
      setPasswordMsg({
        type: 'danger',
        text: err.response?.data?.message || 'Failed to update password.',
      });
    } finally {
      setPasswordSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3 text-muted fw-semibold">Loading profile configuration...</p>
      </div>
    );
  }

  return (
    <div>
      <ToastNotification
        show={toast.show}
        onClose={() => setToast({ ...toast, show: false })}
        title={toast.title}
        message={toast.message}
        type={toast.type}
      />

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-extrabold text-navy mb-1">Profile Management</h2>
          <p className="text-muted small mb-0">
            Customize bio, personal statements, contact coordinates, uploaded resume, and social profiles.
          </p>
        </div>
      </div>

      <Form onSubmit={handleSubmit}>
        <Row className="g-4">
          {/* Main Info */}
          <Col lg={8}>
            <Card className="card-clean border p-4 mb-4">
              <h5 className="fw-bold text-navy mb-4 d-flex align-items-center gap-2">
                <FiUser className="text-primary" />
                <span>Primary Identity & Headlines</span>
              </h5>

              <Row className="g-3">
                <Col md={6}>
                  <Form.Group controlId="fullName">
                    <Form.Label className="fw-semibold text-navy small">Full Name *</Form.Label>
                    <Form.Control
                      type="text"
                      name="fullName"
                      value={profile.fullName || ''}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="title">
                    <Form.Label className="fw-semibold text-navy small">Professional Title *</Form.Label>
                    <Form.Control
                      type="text"
                      name="title"
                      value={profile.title || ''}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                </Col>

                <Col xs={12}>
                  <Form.Group controlId="tagline">
                    <Form.Label className="fw-semibold text-navy small">Tagline / Subheading</Form.Label>
                    <Form.Control
                      type="text"
                      name="tagline"
                      value={profile.tagline || ''}
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Col>

                <Col xs={12}>
                  <Form.Group controlId="aboutMe">
                    <Form.Label className="fw-semibold text-navy small">About Me Content *</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={5}
                      name="aboutMe"
                      value={profile.aboutMe || ''}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                </Col>

                <Col xs={12}>
                  <Form.Group controlId="educationAndGoals">
                    <Form.Label className="fw-semibold text-navy small">Education & Career Goals</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      name="educationAndGoals"
                      value={profile.educationAndGoals || ''}
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Col>
              </Row>
            </Card>

            {/* Social Links & Metrics */}
            <Card className="card-clean border p-4 mb-4">
              <h5 className="fw-bold text-navy mb-4">Social Media & Coding Profiles</h5>
              <Row className="g-3">
                <Col md={6}>
                  <Form.Group controlId="github">
                    <Form.Label className="fw-semibold text-navy small">GitHub URL</Form.Label>
                    <Form.Control
                      type="url"
                      name="github"
                      value={profile.socialLinks?.github || ''}
                      onChange={handleSocialChange}
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="linkedin">
                    <Form.Label className="fw-semibold text-navy small">LinkedIn URL</Form.Label>
                    <Form.Control
                      type="url"
                      name="linkedin"
                      value={profile.socialLinks?.linkedin || ''}
                      onChange={handleSocialChange}
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="twitter">
                    <Form.Label className="fw-semibold text-navy small">Twitter / X URL</Form.Label>
                    <Form.Control
                      type="url"
                      name="twitter"
                      value={profile.socialLinks?.twitter || ''}
                      onChange={handleSocialChange}
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="leetcode">
                    <Form.Label className="fw-semibold text-navy small">LeetCode / Dev Profile</Form.Label>
                    <Form.Control
                      type="url"
                      name="leetcode"
                      value={profile.socialLinks?.leetcode || ''}
                      onChange={handleSocialChange}
                    />
                  </Form.Group>
                </Col>
              </Row>
            </Card>

            {/* Professional Stats */}
            <Card className="card-clean border p-4 mb-4">
              <h5 className="fw-bold text-navy mb-4">Display Statistics (Numbers on About Section)</h5>
              <Row className="g-3">
                <Col sm={6} md={3}>
                  <Form.Group controlId="yearsExperience">
                    <Form.Label className="fw-semibold text-navy small">Years Experience</Form.Label>
                    <Form.Control
                      type="number"
                      name="yearsExperience"
                      value={profile.stats?.yearsExperience || 0}
                      onChange={handleStatsChange}
                    />
                  </Form.Group>
                </Col>

                <Col sm={6} md={3}>
                  <Form.Group controlId="projectsCompleted">
                    <Form.Label className="fw-semibold text-navy small">Projects Completed</Form.Label>
                    <Form.Control
                      type="number"
                      name="projectsCompleted"
                      value={profile.stats?.projectsCompleted || 0}
                      onChange={handleStatsChange}
                    />
                  </Form.Group>
                </Col>

                <Col sm={6} md={3}>
                  <Form.Group controlId="happyClients">
                    <Form.Label className="fw-semibold text-navy small">Happy Clients</Form.Label>
                    <Form.Control
                      type="number"
                      name="happyClients"
                      value={profile.stats?.happyClients || 0}
                      onChange={handleStatsChange}
                    />
                  </Form.Group>
                </Col>

                <Col sm={6} md={3}>
                  <Form.Group controlId="codeCommits">
                    <Form.Label className="fw-semibold text-navy small">Git Commits</Form.Label>
                    <Form.Control
                      type="number"
                      name="codeCommits"
                      value={profile.stats?.codeCommits || 0}
                      onChange={handleStatsChange}
                    />
                  </Form.Group>
                </Col>
              </Row>
            </Card>
          </Col>

          {/* Right Column: Assets & Availability */}
          <Col lg={4}>
            {/* Avatar & Resume Upload */}
            <Card className="card-clean border p-4 mb-4">
              <h5 className="fw-bold text-navy mb-3">Profile Assets</h5>

              {/* Current Avatar Preview */}
              <div className="text-center mb-3">
                <div
                  className="rounded-circle overflow-hidden border shadow-sm mx-auto mb-2 d-flex align-items-center justify-content-center"
                  style={{ width: '110px', height: '110px', backgroundColor: '#F1F5F9' }}
                >
                  {avatarFile || (profile.avatar && !avatarError) ? (
                    <img
                      src={avatarFile ? URL.createObjectURL(avatarFile) : resolveAssetUrl(profile.avatar)}
                      alt="Profile Preview"
                      className="w-100 h-100 object-fit-cover"
                      onError={() => setAvatarError(true)}
                    />
                  ) : (
                    <FiUser size={40} className="text-muted" />
                  )}
                </div>
                <Form.Group controlId="avatarUpload">
                  <Form.Label className="btn btn-sm btn-outline-primary mb-0" style={{ cursor: 'pointer' }}>
                    <FiUploadCloud className="me-1" />
                    <span>Upload New Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => {
                        setAvatarFile(e.target.files[0]);
                        setAvatarError(false);
                      }}
                    />
                  </Form.Label>
                </Form.Group>
              </div>

              <hr className="my-3" />

              {/* Resume File Upload */}
              <div>
                <Form.Label className="fw-semibold text-navy small d-block">
                  Resume File (PDF)
                </Form.Label>
                {profile.resumeUrl && (
                  <div className="small text-muted mb-2 text-truncate">
                    Current: <code>{profile.resumeUrl}</code>
                  </div>
                )}
                <Form.Group controlId="resumeUpload">
                  <Form.Label className="btn btn-sm btn-outline-secondary w-100 mb-0" style={{ cursor: 'pointer' }}>
                    <FiUploadCloud className="me-1" />
                    <span>{resumeFile ? resumeFile.name : 'Replace Resume (PDF)'}</span>
                    <input
                      type="file"
                      accept=".pdf"
                      hidden
                      onChange={(e) => setResumeFile(e.target.files[0])}
                    />
                  </Form.Label>
                </Form.Group>
              </div>
            </Card>

            {/* Availability & Contact Coordinates */}
            <Card className="card-clean border p-4 mb-4">
              <h5 className="fw-bold text-navy mb-3">Status & Contact</h5>

              <Form.Group className="mb-3" controlId="isAvailableForHire">
                <Form.Check
                  type="switch"
                  id="hireSwitch"
                  label="Available for Opportunities"
                  name="isAvailableForHire"
                  checked={profile.isAvailableForHire}
                  onChange={handleChange}
                  className="fw-semibold text-navy small"
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="availabilityStatus">
                <Form.Label className="fw-semibold text-navy small">Status Text</Form.Label>
                <Form.Control
                  type="text"
                  name="availabilityStatus"
                  value={profile.availabilityStatus || ''}
                  onChange={handleChange}
                  placeholder="e.g. Available for full-time & freelance"
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="email">
                <Form.Label className="fw-semibold text-navy small">Email Address</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={profile.email || ''}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="location">
                <Form.Label className="fw-semibold text-navy small">Location</Form.Label>
                <Form.Control
                  type="text"
                  name="location"
                  value={profile.location || ''}
                  onChange={handleChange}
                />
              </Form.Group>
            </Card>

            {/* Save Button Floating / Sticky */}
            <Button
              type="submit"
              disabled={saving}
              className="btn-primary-modern w-100 justify-content-center py-2 mb-4 border-0"
            >
              {saving ? (
                <>
                  <Spinner size="sm" animation="border" className="me-2" />
                  <span>Saving Updates...</span>
                </>
              ) : (
                <>
                  <FiSave size={16} />
                  <span>Save All Changes</span>
                </>
              )}
            </Button>

            {/* Password Management */}
            <Card className="card-clean border p-4">
              <h6 className="fw-bold text-navy mb-3 d-flex align-items-center gap-2">
                <FiLock className="text-secondary" />
                <span>Change Admin Password</span>
              </h6>

              {passwordMsg.text && (
                <Alert variant={passwordMsg.type} className="small py-2 mb-3">
                  {passwordMsg.text}
                </Alert>
              )}

              <Form onSubmit={handlePasswordSubmit}>
                <Form.Group className="mb-2" controlId="currentPassword">
                  <Form.Label className="text-muted small">Current Password</Form.Label>
                  <Form.Control
                    type="password"
                    value={passwords.currentPassword}
                    onChange={(e) =>
                      setPasswords({ ...passwords, currentPassword: e.target.value })
                    }
                    size="sm"
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="newPassword">
                  <Form.Label className="text-muted small">New Password</Form.Label>
                  <Form.Control
                    type="password"
                    value={passwords.newPassword}
                    onChange={(e) =>
                      setPasswords({ ...passwords, newPassword: e.target.value })
                    }
                    size="sm"
                  />
                </Form.Group>

                <Button
                  type="submit"
                  variant="outline-primary"
                  size="sm"
                  disabled={passwordSaving}
                  className="w-100 fw-semibold"
                >
                  {passwordSaving ? 'Updating...' : 'Update Password'}
                </Button>
              </Form>
            </Card>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default ManageProfile;
