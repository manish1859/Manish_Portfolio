import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Alert } from 'react-bootstrap';
import { FiSend, FiMail, FiMapPin, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { messageService } from '../services/api';

const ContactSection = ({ profile, settings }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });
  const [nameError, setNameError] = useState('');

  const email = profile?.email || settings?.contactEmail || 'manishsinghkushwah@example.com';
  const location = profile?.location || 'India';

  const validateName = (value) => {
    const trimmed = value.trim();
    if (trimmed && !/^[a-zA-Z0-9 ]+$/.test(trimmed)) {
      return 'Name cannot contain special characters.';
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === 'name') {
      setNameError(validateName(value));
    }
    if (feedback.message) setFeedback({ type: '', message: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const currentNameError = validateName(formData.name);
    if (currentNameError) {
      setNameError(currentNameError);
      return;
    }

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setFeedback({
        type: 'danger',
        message: 'Please complete all required fields before submitting.',
      });
      return;
    }

    try {
      setLoading(true);
      const res = await messageService.createMessage(formData);
      if (res.data?.success) {
        setFeedback({
          type: 'success',
          message: res.data.message || 'Thank you! Your message has been received.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch (err) {
      setFeedback({
        type: 'danger',
        message: err.response?.data?.message || 'Failed to send message. Please try again later.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-wrapper" id="contact">
      <Container>
        <div className="text-center mb-5">
          <div className="section-badge">Get In Touch</div>
          <h2 className="section-title">Send a Message</h2>
          <p className="section-subtitle">
            Interested in discussing full-time opportunities, freelance projects, or technical collaboration? Let's connect.
          </p>
        </div>

        <Row className="gy-4 justify-content-center">
          <Col lg={4}>
            <Card className="card-clean p-4 h-100">
              <h5 className="fw-bold text-navy mb-3">Direct Contact</h5>
              <p className="text-muted small mb-4">
                I am actively considering software engineering roles, team engagements, and technical consultation.
              </p>

              <div className="d-flex flex-column gap-3 mb-4">
                <div className="d-flex align-items-center gap-3">
                  <div
                    className="d-flex align-items-center justify-content-center rounded-circle"
                    style={{
                      width: '42px',
                      height: '42px',
                      flexShrink: 0,
                      backgroundColor: '#EDE9FE',
                      color: '#7C3AED',
                    }}
                  >
                    <FiMail size={18} />
                  </div>
                  <div>
                    <div className="text-muted small">Direct Email</div>
                    <a href={`mailto:${email}`} className="text-navy fw-semibold small text-decoration-none">
                      {email}
                    </a>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-3">
                  <div
                    className="d-flex align-items-center justify-content-center rounded-circle"
                    style={{
                      width: '42px',
                      height: '42px',
                      flexShrink: 0,
                      backgroundColor: '#EDE9FE',
                      color: '#7C3AED',
                    }}
                  >
                    <FiMapPin size={18} />
                  </div>
                  <div>
                    <div className="text-muted small">Base Location</div>
                    <div className="text-navy fw-semibold small">{location} (Open to Global Remote)</div>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-white bg-opacity-75 rounded-3 border mt-auto">
                <div className="d-flex align-items-center gap-2 mb-1">
                  <span className="status-dot"></span>
                  <span className="fw-semibold text-navy small">Current Status</span>
                </div>
                <p className="text-muted small mb-0">
                  {profile?.availabilityStatus || 'Available for full-time roles & freelance opportunities'}
                </p>
              </div>
            </Card>
          </Col>

          <Col lg={7}>
            <Card className="card-clean p-4 p-md-5">
              <h4 className="fw-bold text-navy mb-3">Contact Form</h4>

              {feedback.message && (
                <Alert variant={feedback.type} className="d-flex align-items-center gap-2 rounded-3">
                  {feedback.type === 'success' ? <FiCheckCircle size={18} /> : <FiAlertCircle size={18} />}
                  <span>{feedback.message}</span>
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <Row className="g-3">
                  <Col md={6}>
                    <Form.Group controlId="contactName">
                      <Form.Label className="fw-semibold text-navy small">Your Full Name *</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        isInvalid={Boolean(nameError)}
                        required
                        className="py-2"
                        style={nameError ? { borderColor: '#dc3545', borderBottom: '2px solid #dc3545' } : undefined}
                      />
                      {nameError && (
                        <Form.Control.Feedback type="invalid" className="d-block">
                          {nameError}
                        </Form.Control.Feedback>
                      )}
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group controlId="contactEmail">
                      <Form.Label className="fw-semibold text-navy small">Your Email Address *</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your mail"
                        required
                        className="py-2"
                      />
                    </Form.Group>
                  </Col>

                  <Col xs={12}>
                    <Form.Group controlId="contactSubject">
                      <Form.Label className="fw-semibold text-navy small">Inquiry Subject *</Form.Label>
                      <Form.Control
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Full Stack Role Opportunity / Project Inquiry"
                        required
                        className="py-2"
                      />
                    </Form.Group>
                  </Col>

                  <Col xs={12}>
                    <Form.Group controlId="contactMessage">
                      <Form.Label className="fw-semibold text-navy small">Message *</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={5}
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Describe your project"
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col xs={12} className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary-modern border-0 py-2 px-4"
                    >
                      {loading ? (
                        <span>Sending Message...</span>
                      ) : (
                        <>
                          <FiSend size={16} />
                          <span>Send Inquiry</span>
                        </>
                      )}
                    </button>
                  </Col>
                </Row>
              </Form>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ContactSection;
