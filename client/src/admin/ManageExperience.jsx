import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Badge, Row, Col, Card, Spinner } from 'react-bootstrap';
import { FiPlus, FiEdit2, FiTrash2, FiBriefcase, FiBookOpen } from 'react-icons/fi';
import { experienceService } from '../services/api';
import ConfirmModal from '../components/ConfirmModal';
import ToastNotification from '../components/ToastNotification';

const ManageExperience = () => {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Form State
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

  // Delete State
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Toast
  const [toast, setToast] = useState({ show: false, title: '', message: '', type: 'success' });

  const fetchEntries = async () => {
    try {
      setLoading(true);
      const res = await experienceService.getExperience({ all: 'true' });
      if (res.data?.data) {
        setEntries(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching experience/education entries:', err);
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
        setToast({ show: true, title: 'Success', message: 'Record updated successfully!', type: 'success' });
      } else {
        await experienceService.createExperience(formData);
        setToast({ show: true, title: 'Success', message: 'Record created successfully!', type: 'success' });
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
      setToast({ show: true, title: 'Success', message: 'Record deleted.', type: 'success' });
      fetchEntries();
    } catch (err) {
      setToast({
        show: true,
        title: 'Delete Failed',
        message: err.response?.data?.message || 'Error deleting record.',
        type: 'danger',
      });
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
        title="Delete Record"
        message="Are you sure you want to remove this experience or education milestone?"
      />

      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h2 className="fw-extrabold text-navy mb-1">Experience & Education Management</h2>
          <p className="text-muted small mb-0">
            Maintain verified professional engagements, internships, and academic credentials.
          </p>
        </div>

        <Button onClick={handleOpenAdd} className="btn-primary-modern border-0 py-2">
          <FiPlus size={16} />
          <span>Add Entry</span>
        </Button>
      </div>

      {/* Table */}
      <Card className="card-clean border overflow-hidden">
        <div className="table-responsive">
          <Table className="table-modern mb-0">
            <thead>
              <tr>
                <th>Type</th>
                <th>Role / Degree</th>
                <th>Company / Institution</th>
                <th>Timeline</th>
                <th>Visibility</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-5">
                    <Spinner animation="border" variant="primary" />
                    <p className="text-muted small mt-2">Loading timeline records...</p>
                  </td>
                </tr>
              ) : entries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-5 text-muted">
                    No experience or education records found.
                  </td>
                </tr>
              ) : (
                entries.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <Badge
                        bg={item.type === 'Education' ? 'info' : 'primary'}
                        className="py-1 px-2"
                      >
                        {item.type}
                      </Badge>
                    </td>
                    <td>
                      <span className="fw-bold text-navy">{item.title}</span>
                    </td>
                    <td>
                      <span className="text-secondary fw-medium">{item.organization}</span>
                      {item.location && <div className="text-muted small">{item.location}</div>}
                    </td>
                    <td className="small text-muted">
                      {item.startDate} — {item.endDate}
                    </td>
                    <td>
                      {item.isVisible ? (
                        <span className="badge bg-success-subtle text-success border border-success-subtle">
                          Visible
                        </span>
                      ) : (
                        <span className="badge bg-secondary-subtle text-secondary border">
                          Hidden
                        </span>
                      )}
                    </td>
                    <td className="text-end">
                      <div className="d-flex justify-content-end gap-2">
                        <Button
                          variant="light"
                          size="sm"
                          className="border text-primary"
                          onClick={() => handleOpenEdit(item)}
                          title="Edit Entry"
                        >
                          <FiEdit2 size={14} />
                        </Button>
                        <Button
                          variant="light"
                          size="sm"
                          className="border text-danger"
                          onClick={() => {
                            setDeleteId(item._id);
                            setShowDeleteModal(true);
                          }}
                          title="Delete Entry"
                        >
                          <FiTrash2 size={14} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </div>
      </Card>

      {/* Add / Edit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered backdrop="static">
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold text-navy fs-5">
            {isEditing ? 'Edit Career Record' : 'Add Career Milestone'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleFormSubmit}>
          <Modal.Body className="py-3">
            <Row className="g-3">
              <Col md={8}>
                <Form.Group controlId="expTitle">
                  <Form.Label className="fw-semibold text-navy small">Role or Degree Title *</Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    placeholder="e.g. Full Stack MERN Developer or BCA"
                  />
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group controlId="expType">
                  <Form.Label className="fw-semibold text-navy small">Category Type *</Form.Label>
                  <Form.Select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  >
                    <option value="Experience">Experience</option>
                    <option value="Education">Education</option>
                    <option value="Internship">Internship</option>
                    <option value="Training">Training</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={7}>
                <Form.Group controlId="expOrg">
                  <Form.Label className="fw-semibold text-navy small">
                    Organization / Institution *
                  </Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    required
                    placeholder="e.g. Tech Solutions or University Name"
                  />
                </Form.Group>
              </Col>

              <Col md={5}>
                <Form.Group controlId="expLoc">
                  <Form.Label className="fw-semibold text-navy small">Location</Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. Remote / India"
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group controlId="expStart">
                  <Form.Label className="fw-semibold text-navy small">Start Date *</Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    required
                    placeholder="e.g. July 2024"
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group controlId="expEnd">
                  <Form.Label className="fw-semibold text-navy small">End Date</Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    placeholder="e.g. Present or June 2024"
                  />
                </Form.Group>
              </Col>

              <Col xs={12}>
                <Form.Group controlId="expDesc">
                  <Form.Label className="fw-semibold text-navy small">Description *</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                    placeholder="Summary of responsibilities or academic curriculum..."
                  />
                </Form.Group>
              </Col>

              <Col xs={12}>
                <Form.Group controlId="expHighlights">
                  <Form.Label className="fw-semibold text-navy small">
                    Key Highlights / Achievements (One per line)
                  </Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={formData.highlights}
                    onChange={(e) => setFormData({ ...formData, highlights: e.target.value })}
                    placeholder="Architected JWT auth with HTTP-only cookies&#10;Reduced DB query latency by 40%"
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group controlId="expOrder">
                  <Form.Label className="fw-semibold text-navy small">Display Order</Form.Label>
                  <Form.Control
                    type="number"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) || 0 })}
                  />
                </Form.Group>
              </Col>

              <Col md={6} className="d-flex align-items-center pt-3">
                <Form.Check
                  type="checkbox"
                  id="visibleCheck"
                  label="Visible on Public Portfolio"
                  checked={formData.isVisible}
                  onChange={(e) => setFormData({ ...formData, isVisible: e.target.checked })}
                  className="fw-semibold text-navy small"
                />
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="outline-secondary" onClick={() => setShowModal(false)} disabled={submitting}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={submitting} className="btn-primary-modern border-0">
              {submitting ? 'Saving...' : isEditing ? 'Update Entry' : 'Create Entry'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default ManageExperience;
