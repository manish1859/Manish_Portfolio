import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Row, Col, Spinner } from 'react-bootstrap';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { experienceService } from '../services/api';
import ConfirmModal from '../components/ConfirmModal';
import ToastNotification from '../components/ToastNotification';

const ManageExperience = () => {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const initialForm = {
    title: '',
    organization: '',
    type: 'Experience',
    location: '',
    startDate: '',
    endDate: 'Present',
    isCurrent: false,
    description: '',
    highlights: '',
    order: 0,
    isVisible: true,
  };
  const [formData, setFormData] = useState(initialForm);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [toast, setToast] = useState({ show: false, title: '', message: '', type: 'success' });

  const fetchEntries = async () => {
    try {
      setLoading(true);
      const res = await experienceService.getExperience({ all: 'true' });
      if (res.data?.data) setEntries(res.data.data);
    } catch (err) {
      console.error('Error fetching entries:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const handleOpenAdd = () => {
    setIsEditing(false);
    setCurrentId(null);
    setFormData(initialForm);
    setShowModal(true);
  };

  const handleOpenEdit = (entry) => {
    setIsEditing(true);
    setCurrentId(entry._id);
    setFormData({
      title: entry.title || '',
      organization: entry.organization || '',
      type: entry.type || 'Experience',
      location: entry.location || '',
      startDate: entry.startDate || '',
      endDate: entry.endDate || 'Present',
      isCurrent: !!entry.isCurrent,
      description: entry.description || '',
      highlights: Array.isArray(entry.highlights) ? entry.highlights.join('\n') : '',
      order: entry.order || 0,
      isVisible: entry.isVisible !== undefined ? entry.isVisible : true,
    });
    setShowModal(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      if (isEditing) {
        await experienceService.updateExperience(currentId, formData);
        setToast({ show: true, title: 'Updated', message: 'Record updated!', type: 'success' });
      } else {
        await experienceService.createExperience(formData);
        setToast({ show: true, title: 'Created', message: 'Record created!', type: 'success' });
      }
      setShowModal(false);
      fetchEntries();
    } catch (err) {
      setToast({
        show: true,
        title: 'Error',
        message: err.response?.data?.message || 'Failed to save record.',
        type: 'danger',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      setDeleting(true);
      await experienceService.deleteExperience(deleteId);
      setShowDeleteModal(false);
      setToast({ show: true, title: 'Deleted', message: 'Record removed.', type: 'success' });
      fetchEntries();
    } catch {
      setToast({ show: true, title: 'Error', message: 'Delete failed.', type: 'danger' });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <ToastNotification
        show={toast.show}
        onClose={() => setToast({ ...toast, show: false })}
        title={toast.title}
        message={toast.message}
        type={toast.type}
      />

      <ConfirmModal
        show={showDeleteModal}
        onHide={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteConfirm}
        loading={deleting}
        title="Delete Entry"
        message="Are you sure you want to delete this experience/education entry?"
      />

      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h3 className="fw-extrabold text-navy mb-1">Experience & Education</h3>
          <p className="text-muted small mb-0">Manage verified work history, internships, and degrees.</p>
        </div>
        <Button onClick={handleOpenAdd} className="btn-violet">
          <FiPlus size={16} />
          <span>Add Entry</span>
        </Button>
      </div>

      <div className="bento-card overflow-hidden">
        <div className="table-responsive">
          <Table className="table-glass mb-0">
            <thead>
              <tr>
                <th>Type</th>
                <th>Role / Degree</th>
                <th>Organization</th>
                <th>Duration</th>
                <th>Visibility</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-5">
                    <Spinner animation="border" style={{ color: '#7C3AED' }} />
                  </td>
                </tr>
              ) : entries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-5 text-muted small">
                    No entries found.
                  </td>
                </tr>
              ) : (
                entries.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <span className="pill-badge-violet">{item.type}</span>
                    </td>
                    <td className="fw-bold text-navy">{item.title}</td>
                    <td>
                      <div className="text-secondary fw-medium">{item.organization}</div>
                      {item.location && <div className="text-muted small">{item.location}</div>}
                    </td>
                    <td className="small text-muted">
                      {item.startDate} — {item.endDate}
                    </td>
                    <td>
                      <span className={item.isVisible ? 'pill-badge-green' : 'pill-badge-coral'}>
                        {item.isVisible ? 'Visible' : 'Hidden'}
                      </span>
                    </td>
                    <td className="text-end">
                      <div className="d-flex justify-content-end gap-2">
                        <button
                          type="button"
                          className="icon-circle-btn"
                          style={{ width: '32px', height: '32px' }}
                          onClick={() => handleOpenEdit(item)}
                        >
                          <FiEdit2 size={14} />
                        </button>
                        <button
                          type="button"
                          className="icon-circle-btn text-danger"
                          style={{ width: '32px', height: '32px' }}
                          onClick={() => {
                            setDeleteId(item._id);
                            setShowDeleteModal(true);
                          }}
                        >
                          <FiTrash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </div>
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered backdrop="static">
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="fw-bold text-navy fs-5">
            {isEditing ? 'Edit Career Entry' : 'Add Career Milestone'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleFormSubmit}>
          <Modal.Body className="py-3">
            <Row className="g-3">
              <Col md={8}>
                <Form.Label className="fw-semibold text-navy small">Role or Degree Title *</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </Col>
              <Col md={4}>
                <Form.Label className="fw-semibold text-navy small">Type *</Form.Label>
                <Form.Select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                >
                  <option value="Experience">Experience</option>
                  <option value="Education">Education</option>
                  <option value="Internship">Internship</option>
                  <option value="Training">Training</option>
                </Form.Select>
              </Col>
              <Col md={7}>
                <Form.Label className="fw-semibold text-navy small">Company / Institution *</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  required
                />
              </Col>
              <Col md={5}>
                <Form.Label className="fw-semibold text-navy small">Location</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </Col>
              <Col md={6}>
                <Form.Label className="fw-semibold text-navy small">Start Date *</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  required
                />
              </Col>
              <Col md={6}>
                <Form.Label className="fw-semibold text-navy small">End Date</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                />
              </Col>
              <Col xs={12}>
                <Form.Label className="fw-semibold text-navy small">Description *</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                />
              </Col>
              <Col xs={12}>
                <Form.Label className="fw-semibold text-navy small">Highlights (One per line)</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={formData.highlights}
                  onChange={(e) => setFormData({ ...formData, highlights: e.target.value })}
                />
              </Col>
              <Col md={6}>
                <Form.Label className="fw-semibold text-navy small">Order</Form.Label>
                <Form.Control
                  type="number"
                  value={formData.order}
                  onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) || 0 })}
                />
              </Col>
              <Col md={6} className="d-flex align-items-center pt-3">
                <Form.Check
                  type="switch"
                  id="visibleSwitch"
                  label="Visible on Public Portfolio"
                  checked={formData.isVisible}
                  onChange={(e) => setFormData({ ...formData, isVisible: e.target.checked })}
                  className="fw-semibold text-navy small"
                />
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer className="border-0 pt-0">
            <Button variant="light" onClick={() => setShowModal(false)} disabled={submitting} className="rounded-pill px-3 border">
              Cancel
            </Button>
            <Button type="submit" disabled={submitting} className="btn-violet rounded-pill px-4">
              {submitting ? 'Saving...' : isEditing ? 'Update Entry' : 'Create Entry'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default ManageExperience;
