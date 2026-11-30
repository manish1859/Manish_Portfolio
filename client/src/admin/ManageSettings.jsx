import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Form, Button, Spinner } from 'react-bootstrap';
import { FiSave, FiSettings, FiGlobe } from 'react-icons/fi';
import { settingsService } from '../services/api';
import ToastNotification from '../components/ToastNotification';

const ManageSettings = () => {
  const [settings, setSettings] = useState({
    siteTitle: '',
    siteDescription: '',
    metaKeywords: '',
    contactEmail: '',
    availabilityStatus: '',
    socialLinks: {
      github: '',
      linkedin: '',
      twitter: '',
    },
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState({ show: false, title: '', message: '', type: 'success' });

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const res = await settingsService.getSettings();
      if (res.data?.data) {
        const data = res.data.data;
        setSettings({
          siteTitle: data.siteTitle || '',
          siteDescription: data.siteDescription || '',
          metaKeywords: Array.isArray(data.metaKeywords) ? data.metaKeywords.join(', ') : '',
          contactEmail: data.contactEmail || '',
          availabilityStatus: data.availabilityStatus || '',
          socialLinks: {
            github: data.socialLinks?.github || '',
            linkedin: data.socialLinks?.linkedin || '',
            twitter: data.socialLinks?.twitter || '',
          },
        });
      }
    } catch (err) {
      console.error('Error fetching settings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSocialChange = (e) => {
    const { name, value } = e.target;
    setSettings((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [name]: value,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const payload = {
        ...settings,
        metaKeywords: settings.metaKeywords.split(',').map((k) => k.trim()).filter(Boolean),
      };
      await settingsService.updateSettings(payload);
      setToast({
        show: true,
        title: 'Settings Saved',
        message: 'Website configuration and SEO metadata successfully updated.',
        type: 'success',
      });
    } catch (err) {
      setToast({
        show: true,
        title: 'Error',
        message: err.response?.data?.message || 'Failed to update settings.',
        type: 'danger',
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3 text-muted fw-semibold">Loading website settings...</p>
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
          <h2 className="fw-extrabold text-navy mb-1">Website Settings & SEO</h2>
          <p className="text-muted small mb-0">
            Control metadata, default contact addresses, search keywords, and site branding.
          </p>
        </div>
      </div>

      <Form onSubmit={handleSubmit}>
        <Row className="g-4">
          <Col lg={8}>
            <Card className="card-clean border p-4 mb-4">
              <h5 className="fw-bold text-navy mb-4 d-flex align-items-center gap-2">
                <FiGlobe className="text-primary" />
                <span>SEO & General Meta Information</span>
              </h5>

              <Form.Group className="mb-3" controlId="siteTitle">
                <Form.Label className="fw-semibold text-navy small">Website Title *</Form.Label>
                <Form.Control
                  type="text"
                  name="siteTitle"
                  value={settings.siteTitle}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="siteDescription">
                <Form.Label className="fw-semibold text-navy small">
                  Meta Description (Search Snippet) *
                </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="siteDescription"
                  value={settings.siteDescription}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="metaKeywords">
                <Form.Label className="fw-semibold text-navy small">
                  SEO Keywords (Comma-separated)
                </Form.Label>
                <Form.Control
                  type="text"
                  name="metaKeywords"
                  value={settings.metaKeywords}
                  onChange={handleChange}
                  placeholder="MERN Stack, Full Stack Developer, React, Node.js"
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="contactEmail">
                <Form.Label className="fw-semibold text-navy small">Primary Contact Email</Form.Label>
                <Form.Control
                  type="email"
                  name="contactEmail"
                  value={settings.contactEmail}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="availabilityStatus">
                <Form.Label className="fw-semibold text-navy small">Default Availability Banner</Form.Label>
                <Form.Control
                  type="text"
                  name="availabilityStatus"
                  value={settings.availabilityStatus}
                  onChange={handleChange}
                  placeholder="e.g. Available for high-impact roles"
                />
              </Form.Group>
            </Card>

            <Card className="card-clean border p-4 mb-4">
              <h5 className="fw-bold text-navy mb-4">Default Social Media Links</h5>
              <Row className="g-3">
                <Col md={4}>
                  <Form.Group controlId="setGithub">
                    <Form.Label className="fw-semibold text-navy small">GitHub</Form.Label>
                    <Form.Control
                      type="url"
                      name="github"
                      value={settings.socialLinks?.github || ''}
                      onChange={handleSocialChange}
                    />
                  </Form.Group>
                </Col>

                <Col md={4}>
                  <Form.Group controlId="setLinkedin">
                    <Form.Label className="fw-semibold text-navy small">LinkedIn</Form.Label>
                    <Form.Control
                      type="url"
                      name="linkedin"
                      value={settings.socialLinks?.linkedin || ''}
                      onChange={handleSocialChange}
                    />
                  </Form.Group>
                </Col>

                <Col md={4}>
                  <Form.Group controlId="setTwitter">
                    <Form.Label className="fw-semibold text-navy small">Twitter / X</Form.Label>
                    <Form.Control
                      type="url"
                      name="twitter"
                      value={settings.socialLinks?.twitter || ''}
                      onChange={handleSocialChange}
                    />
                  </Form.Group>
                </Col>
              </Row>
            </Card>

            <Button
              type="submit"
              disabled={saving}
              className="btn-primary-modern py-2 px-4 border-0"
            >
              {saving ? (
                <>
                  <Spinner size="sm" animation="border" className="me-2" />
                  <span>Saving Settings...</span>
                </>
              ) : (
                <>
                  <FiSave size={16} />
                  <span>Save Website Settings</span>
                </>
              )}
            </Button>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default ManageSettings;
