import React, { useState, useEffect } from 'react';
import { Row, Col, Form, Button, Spinner, Alert } from 'react-bootstrap';
import { FiSave, FiUploadCloud, FiLock, FiUser } from 'react-icons/fi';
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
    socialLinks: { github: '', linkedin: '', twitter: '', leetcode: '' },
    stats: { yearsExperience: 2, projectsCompleted: 15, happyClients: 10, codeCommits: 500 },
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

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const res = await profileService.getProfile();
        if (res.data?.data) setProfile(res.data.data);
      } catch (err) {
        console.error('Error fetching profile:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProfile((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSocialChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [name]: value },
    }));
  };

  const handleStatsChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      stats: { ...prev.stats, [name]: Number(value) || 0 },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const formData = new FormData();
      Object.keys(profile).forEach((key) => {
        if (key === 'socialLinks' || key === 'stats') {
          formData.append(key, JSON.stringify(profile[key]));
        } else if (key !== 'avatar' && key !== 'resumeUrl') {
          formData.append(key, profile[key]);
        }
      });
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
          message: 'Profile details and uploaded assets saved successfully.',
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
        setPasswordMsg({ type: 'success', text: 'Admin password updated successfully.' });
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
        <Spinner animation="border" style={{ color: '#7C3AED' }} />
        <p className="mt-3 text-muted small fw-semibold">Loading profile settings...</p>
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

      <div className="mb-4">
        <h3 className="fw-extrabold text-navy mb-1">Profile Management</h3>
        <p className="text-muted small mb-0">
          Update your identity, bio, resume PDF, avatar, social links, and portfolio counters.
        </p>
      </div>

      <Form onSubmit={handleSubmit}>
        <Row className="g-3">
          <Col lg={8}>
            <div className="bento-card p-4 mb-3">
              <h6 className="fw-bold text-navy mb-3 d-flex align-items-center gap-2">
                <FiUser style={{ color: '#7C3AED' }} />
                <span>Primary Identity & Headlines</span>
              </h6>
              <Row className="g-3">
                <Col md={6}>
                  <Form.Group controlId="fullName">
                    <Form.Label className="fw-semibold text-navy small">Full Name *</Form.Label>
                    <Form.Control type="text" name="fullName" value={profile.fullName || ''} onChange={handleChange} required />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group controlId="title">
                    <Form.Label className="fw-semibold text-navy small">Professional Title *</Form.Label>
                    <Form.Control type="text" name="title" value={profile.title || ''} onChange={handleChange} required />
                  </Form.Group>
                </Col>
                <Col xs={12}>
                  <Form.Group controlId="tagline">
                    <Form.Label className="fw-semibold text-navy small">Tagline</Form.Label>
                    <Form.Control type="text" name="tagline" value={profile.tagline || ''} onChange={handleChange} />
                  </Form.Group>
                </Col>
                <Col xs={12}>
                  <Form.Group controlId="aboutMe">
                    <Form.Label className="fw-semibold text-navy small">About Me Content *</Form.Label>
                    <Form.Control as="textarea" rows={5} name="aboutMe" value={profile.aboutMe || ''} onChange={handleChange} required />
                  </Form.Group>
                </Col>
                <Col xs={12}>
                  <Form.Group controlId="educationAndGoals">
                    <Form.Label className="fw-semibold text-navy small">Education & Career Goals</Form.Label>
                    <Form.Control as="textarea" rows={3} name="educationAndGoals" value={profile.educationAndGoals || ''} onChange={handleChange} />
                  </Form.Group>
                </Col>
              </Row>
            </div>

            <div className="bento-card p-4 mb-3">
              <h6 className="fw-bold text-navy mb-3">Social Media & Coding Profiles</h6>
              <Row className="g-3">
                <Col md={6}>
                  <Form.Group controlId="github">
                    <Form.Label className="fw-semibold text-navy small">GitHub URL</Form.Label>
                    <Form.Control type="url" name="github" value={profile.socialLinks?.github || ''} onChange={handleSocialChange} />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group controlId="linkedin">
                    <Form.Label className="fw-semibold text-navy small">LinkedIn URL</Form.Label>
                    <Form.Control type="url" name="linkedin" value={profile.socialLinks?.linkedin || ''} onChange={handleSocialChange} />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group controlId="twitter">
                    <Form.Label className="fw-semibold text-navy small">Twitter / X URL</Form.Label>
                    <Form.Control type="url" name="twitter" value={profile.socialLinks?.twitter || ''} onChange={handleSocialChange} />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group controlId="leetcode">
                    <Form.Label className="fw-semibold text-navy small">LeetCode URL</Form.Label>
                    <Form.Control type="url" name="leetcode" value={profile.socialLinks?.leetcode || ''} onChange={handleSocialChange} />
                  </Form.Group>
                </Col>
              </Row>
            </div>

            <div className="bento-card p-4">
              <h6 className="fw-bold text-navy mb-3">Public Display Statistics</h6>
              <Row className="g-3">
                <Col sm={6} md={3}>
                  <Form.Group controlId="yearsExperience">
                    <Form.Label className="fw-semibold text-navy small">Years Exp.</Form.Label>
                    <Form.Control type="number" name="yearsExperience" value={profile.stats?.yearsExperience || 0} onChange={handleStatsChange} />
                  </Form.Group>
                </Col>
                <Col sm={6} md={3}>
                  <Form.Group controlId="projectsCompleted">
                    <Form.Label className="fw-semibold text-navy small">Projects</Form.Label>
                    <Form.Control type="number" name="projectsCompleted" value={profile.stats?.projectsCompleted || 0} onChange={handleStatsChange} />
                  </Form.Group>
                </Col>
                <Col sm={6} md={3}>
                  <Form.Group controlId="happyClients">
                    <Form.Label className="fw-semibold text-navy small">Clients</Form.Label>
                    <Form.Control type="number" name="happyClients" value={profile.stats?.happyClients || 0} onChange={handleStatsChange} />
                  </Form.Group>
                </Col>
                <Col sm={6} md={3}>
                  <Form.Group controlId="codeCommits">
                    <Form.Label className="fw-semibold text-navy small">Commits</Form.Label>
                    <Form.Control type="number" name="codeCommits" value={profile.stats?.codeCommits || 0} onChange={handleStatsChange} />
                  </Form.Group>
                </Col>
              </Row>
            </div>
          </Col>

          <Col lg={4}>
            <div className="bento-card p-4 mb-3">
              <h6 className="fw-bold text-navy mb-3">Avatar & Resume</h6>
              <div className="text-center mb-3">
                <div
                  className="rounded-circle overflow-hidden border border-2 border-white shadow-sm mx-auto mb-2 d-flex align-items-center justify-content-center"
                  style={{ width: '100px', height: '100px', backgroundColor: '#F1F5F9' }}
                >
                  {avatarFile || (profile.avatar && !avatarError) ? (
                    <img
                      src={avatarFile ? URL.createObjectURL(avatarFile) : resolveAssetUrl(profile.avatar)}
                      alt="Avatar Preview"
                      className="w-100 h-100 object-fit-cover"
                      onError={() => setAvatarError(true)}
                    />
                  ) : (
                    <FiUser size={36} className="text-muted" />
                  )}
                </div>
                <Form.Label className="btn-pill-white py-1 px-3 small mb-0" style={{ cursor: 'pointer' }}>
                  <FiUploadCloud size={14} />
                  <span>Upload Photo</span>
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
              </div>

              <hr className="my-3" style={{ borderColor: 'rgba(226,232,240,0.7)' }} />

              <Form.Label className="fw-semibold text-navy small d-block">Resume (PDF)</Form.Label>
              {profile.resumeUrl && (
                <div className="small text-muted mb-2 text-truncate">
                  Current: <code>{profile.resumeUrl}</code>
                </div>
              )}
              <Form.Label className="btn-pill-white w-100 py-2 small mb-0" style={{ cursor: 'pointer' }}>
                <FiUploadCloud size={14} />
                <span className="text-truncate">{resumeFile ? resumeFile.name : 'Replace Resume PDF'}</span>
                <input type="file" accept=".pdf" hidden onChange={(e) => setResumeFile(e.target.files[0])} />
              </Form.Label>
            </div>

            <div className="bento-card p-4 mb-3">
              <h6 className="fw-bold text-navy mb-3">Availability & Contact</h6>
              <Form.Check
                type="switch"
                id="hireSwitch"
                label="Available for Opportunities"
                name="isAvailableForHire"
                checked={profile.isAvailableForHire}
                onChange={handleChange}
                className="fw-semibold text-navy small mb-3"
              />
              <Form.Group className="mb-3" controlId="availabilityStatus">
                <Form.Label className="fw-semibold text-navy small">Status Text</Form.Label>
                <Form.Control type="text" name="availabilityStatus" value={profile.availabilityStatus || ''} onChange={handleChange} />
              </Form.Group>
              <Form.Group className="mb-3" controlId="email">
                <Form.Label className="fw-semibold text-navy small">Email</Form.Label>
                <Form.Control type="email" name="email" value={profile.email || ''} onChange={handleChange} />
              </Form.Group>
              <Form.Group controlId="location">
                <Form.Label className="fw-semibold text-navy small">Location</Form.Label>
                <Form.Control type="text" name="location" value={profile.location || ''} onChange={handleChange} />
              </Form.Group>
            </div>

            <Button type="submit" disabled={saving} className="btn-violet w-100 justify-content-center py-2 mb-3">
              {saving ? <Spinner size="sm" animation="border" /> : <FiSave size={16} />}
              <span>{saving ? 'Saving...' : 'Save All Changes'}</span>
            </Button>

            <div className="bento-card p-4">
              <h6 className="fw-bold text-navy mb-3 d-flex align-items-center gap-2">
                <FiLock size={15} />
                <span>Update Password</span>
              </h6>
              {passwordMsg.text && (
                <Alert variant={passwordMsg.type} className="small py-2 mb-3 rounded-3">
                  {passwordMsg.text}
                </Alert>
              )}
              <Form onSubmit={handlePasswordSubmit}>
                <Form.Control
                  type="password"
                  placeholder="Current Password"
                  value={passwords.currentPassword}
                  onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                  size="sm"
                  className="mb-2"
                />
                <Form.Control
                  type="password"
                  placeholder="New Password"
                  value={passwords.newPassword}
                  onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                  size="sm"
                  className="mb-3"
                />
                <Button type="submit" disabled={passwordSaving} className="btn-pill-white w-100 py-1 small">
                  {passwordSaving ? 'Updating...' : 'Change Password'}
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default ManageProfile;
