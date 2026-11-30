import React, { useState, useEffect } from 'react';
import { Row, Col, Form, Button, Spinner } from 'react-bootstrap';
import { FiSave, FiGlobe } from 'react-icons/fi';
import { settingsService } from '../services/api';
import ToastNotification from '../components/ToastNotification';

const ManageSettings = () => {
  const [settings, setSettings] = useState({
    siteTitle: '',
    siteDescription: '',
    metaKeywords: '',
    contactEmail: '',
    availabilityStatus: '',
    socialLinks: { github: '', linkedin: '', twitter: '' },
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState({ show: false, title: '', message: '', type: 'success' });

  useEffect(() => {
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
    fetchSettings();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings((prev) => ({ ...prev, [name]: value }));
  };

  const handleSocialChange = (e) => {
    const { name, value } = e.target;
    setSettings((prev) => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [name]: value },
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
        message: 'Website SEO metadata and configuration updated.',
        type: 'success',
      });
    } catch (err) {
      setToast({
        show: true,
        title: 'Error',
        message: err.response?.data?.message || 'Failed to save settings.',
        type: 'danger',
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" style={{ color: '#7C3AED' }} />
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
        <h3 className="fw-extrabold text-navy mb-1">Website Settings & SEO</h3>
        <p className="text-muted small mb-0">Manage global metadata, contact coordinates, and social links.</p>
      </div>

      <Form onSubmit={handleSubmit}>
        <Row className="g-3">
          <Col lg={8}>
            <div className="bento-card p-4 mb-3">
              <h6 className="fw-bold text-navy mb-3 d-flex align-items-center gap-2">
                <FiGlobe style={{ color: '#7C3AED' }} />
                <span>SEO & Meta Configuration</span>
              </h6>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold text-navy small">Website Title *</Form.Label>
                <Form.Control type="text" name="siteTitle" value={settings.siteTitle} onChange={handleChange} required />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold text-navy small">Meta Description *</Form.Label>
                <Form.Control as="textarea" rows={3} name="siteDescription" value={settings.siteDescription} onChange={handleChange} required />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold text-navy small">SEO Keywords (Comma-separated)</Form.Label>
                <Form.Control type="text" name="metaKeywords" value={settings.metaKeywords} onChange={handleChange} />
              </Form.Group>
              <Row className="g-3">
                <Col md={6}>
                  <Form.Label className="fw-semibold text-navy small">Contact Email</Form.Label>
                  <Form.Control type="email" name="contactEmail" value={settings.contactEmail} onChange={handleChange} />
                </Col>
                <Col md={6}>
                  <Form.Label className="fw-semibold text-navy small">Availability Banner</Form.Label>
                  <Form.Control type="text" name="availabilityStatus" value={settings.availabilityStatus} onChange={handleChange} />
                </Col>
              </Row>
            </div>

            <div className="bento-card p-4 mb-3">
              <h6 className="fw-bold text-navy mb-3">Default Social Media Links</h6>
              <Row className="g-3">
                <Col md={4}>
                  <Form.Label className="fw-semibold text-navy small">GitHub</Form.Label>
                  <Form.Control type="url" name="github" value={settings.socialLinks?.github || ''} onChange={handleSocialChange} />
                </Col>
                <Col md={4}>
                  <Form.Label className="fw-semibold text-navy small">LinkedIn</Form.Label>
                  <Form.Control type="url" name="linkedin" value={settings.socialLinks?.linkedin || ''} onChange={handleSocialChange} />
                </Col>
                <Col md={4}>
                  <Form.Label className="fw-semibold text-navy small">Twitter / X</Form.Label>
                  <Form.Control type="url" name="twitter" value={settings.socialLinks?.twitter || ''} onChange={handleSocialChange} />
                </Col>
              </Row>
            </div>

            <Button type="submit" disabled={saving} className="btn-violet px-4 py-2">
              {saving ? <Spinner size="sm" animation="border" /> : <FiSave size={16} />}
              <span>{saving ? 'Saving...' : 'Save Settings'}</span>
            </Button>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default ManageSettings;
