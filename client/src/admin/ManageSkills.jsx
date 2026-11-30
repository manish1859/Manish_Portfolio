import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Badge, Row, Col, Card, Spinner, ProgressBar } from 'react-bootstrap';
import { FiPlus, FiEdit2, FiTrash2, FiCpu } from 'react-icons/fi';
import { skillService } from '../services/api';
import { renderSkillIcon } from '../utils/iconHelper';
import ConfirmModal from '../components/ConfirmModal';
import ToastNotification from '../components/ToastNotification';

const ManageSkills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const initialForm = {
    name: '',
    category: 'Frontend',
    proficiency: 85,
    icon: 'SiReact',
    order: 0,
    isFeatured: true,
  };
  const [formData, setFormData] = useState(initialForm);

  // Delete State
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Toast
  const [toast, setToast] = useState({ show: false, title: '', message: '', type: 'success' });

  const fetchSkills = async () => {
    try {
      setLoading(true);
      const res = await skillService.getSkills();
      if (res.data?.data) {
        setSkills(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching skills:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const handleOpenAdd = () => {
    setIsEditing(false);
    setCurrentId(null);
    setFormData(initialForm);
    setShowModal(true);
  };

  const handleOpenEdit = (skill) => {
    setIsEditing(true);
    setCurrentId(skill._id);
    setFormData({
      name: skill.name || '',
      category: skill.category || 'Frontend',
      proficiency: skill.proficiency || 80,
      icon: skill.icon || 'SiCode',
      order: skill.order || 0,
      isFeatured: skill.isFeatured !== undefined ? skill.isFeatured : true,
    });
    setShowModal(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      if (isEditing) {
        await skillService.updateSkill(currentId, formData);
        setToast({ show: true, title: 'Success', message: 'Skill updated successfully!', type: 'success' });
      } else {
        await skillService.createSkill(formData);
        setToast({ show: true, title: 'Success', message: 'Skill created successfully!', type: 'success' });
      }
      setShowModal(false);
      fetchSkills();
    } catch (err) {
      setToast({
        show: true,
        title: 'Error',
        message: err.response?.data?.message || 'Failed to save skill.',
        type: 'danger',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      setDeleting(true);
      await skillService.deleteSkill(deleteId);
      setShowDeleteModal(false);
      setToast({ show: true, title: 'Success', message: 'Skill deleted.', type: 'success' });
      fetchSkills();
    } catch (err) {
      setToast({
        show: true,
        title: 'Delete Failed',
        message: err.response?.data?.message || 'Error deleting skill.',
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
        title="Delete Skill"
        message="Are you sure you want to delete this technical skill from your profile?"
      />

      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h2 className="fw-extrabold text-navy mb-1">Skills Management</h2>
          <p className="text-muted small mb-0">
            Maintain your technology stack proficiencies and category groups.
          </p>
        </div>

        <Button onClick={handleOpenAdd} className="btn-primary-modern border-0 py-2">
          <FiPlus size={16} />
          <span>Add Skill</span>
        </Button>
      </div>

      {/* Skills Table */}
      <Card className="card-clean border overflow-hidden">
        <div className="table-responsive">
          <Table className="table-modern mb-0">
            <thead>
              <tr>
                <th>Icon</th>
                <th>Skill Name</th>
                <th>Category</th>
                <th>Proficiency</th>
                <th>Order</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-5">
                    <Spinner animation="border" variant="primary" />
                    <p className="text-muted small mt-2">Loading skills from database...</p>
                  </td>
                </tr>
              ) : skills.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-5 text-muted">
                    No skills recorded yet.
                  </td>
                </tr>
              ) : (
                skills.map((s) => (
                  <tr key={s._id}>
                    <td style={{ width: '60px' }}>
                      <div
                        className="d-flex align-items-center justify-content-center rounded-2"
                        style={{ width: '38px', height: '38px', backgroundColor: '#EFF6FF' }}
                      >
                        {renderSkillIcon(s.icon, 20)}
                      </div>
                    </td>
                    <td>
                      <span className="fw-bold text-navy">{s.name}</span>
                    </td>
                    <td>
                      <Badge bg="light" className="text-secondary border">
                        {s.category}
                      </Badge>
                    </td>
                    <td style={{ width: '200px' }}>
                      <div className="d-flex align-items-center gap-2">
                        <ProgressBar
                          now={s.proficiency}
                          variant="primary"
                          className="flex-grow-1"
                          style={{ height: '6px' }}
                        />
                        <span className="small fw-bold text-navy">{s.proficiency}%</span>
                      </div>
                    </td>
                    <td className="fw-semibold text-muted">{s.order}</td>
                    <td className="text-end">
                      <div className="d-flex justify-content-end gap-2">
                        <Button
                          variant="light"
                          size="sm"
                          className="border text-primary"
                          onClick={() => handleOpenEdit(s)}
                          title="Edit Skill"
                        >
                          <FiEdit2 size={14} />
                        </Button>
                        <Button
                          variant="light"
                          size="sm"
                          className="border text-danger"
                          onClick={() => {
                            setDeleteId(s._id);
                            setShowDeleteModal(true);
                          }}
                          title="Delete Skill"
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

      {/* Add / Edit Skill Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered backdrop="static">
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold text-navy fs-5">
            {isEditing ? 'Edit Skill' : 'Add Technical Skill'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleFormSubmit}>
          <Modal.Body className="py-3">
            <Form.Group className="mb-3" controlId="skillName">
              <Form.Label className="fw-semibold text-navy small">Skill Name *</Form.Label>
              <Form.Control
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                placeholder="e.g. React.js, Express.js, MongoDB"
              />
            </Form.Group>

            <Row className="g-3 mb-3">
              <Col md={6}>
                <Form.Group controlId="skillCategory">
                  <Form.Label className="fw-semibold text-navy small">Category *</Form.Label>
                  <Form.Select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Database">Database</option>
                    <option value="Tools">Tools</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group controlId="skillIcon">
                  <Form.Label className="fw-semibold text-navy small">Icon Identifier</Form.Label>
                  <Form.Select
                    value={formData.icon}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  >
                    <option value="SiReact">SiReact (React)</option>
                    <option value="SiNodedotjs">SiNodedotjs (Node.js)</option>
                    <option value="SiExpress">SiExpress (Express)</option>
                    <option value="SiMongodb">SiMongodb (MongoDB)</option>
                    <option value="SiJavascript">SiJavascript (JavaScript)</option>
                    <option value="SiHtml5">SiHtml5 (HTML5)</option>
                    <option value="SiCss3">SiCss3 (CSS3)</option>
                    <option value="SiBootstrap">SiBootstrap (Bootstrap)</option>
                    <option value="SiTailwindcss">SiTailwindcss (Tailwind)</option>
                    <option value="SiNextdotjs">SiNextdotjs (Next.js)</option>
                    <option value="SiGit">SiGit (Git)</option>
                    <option value="SiGithub">SiGithub (GitHub)</option>
                    <option value="SiPostman">SiPostman (Postman)</option>
                    <option value="SiVisualstudiocode">SiVisualstudiocode (VS Code)</option>
                    <option value="SiVite">SiVite (Vite)</option>
                    <option value="SiJsonwebtokens">SiJsonwebtokens (JWT)</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3" controlId="skillProficiency">
              <div className="d-flex justify-content-between">
                <Form.Label className="fw-semibold text-navy small">Proficiency Level *</Form.Label>
                <span className="fw-bold text-primary small">{formData.proficiency}%</span>
              </div>
              <Form.Range
                min={10}
                max={100}
                step={5}
                value={formData.proficiency}
                onChange={(e) => setFormData({ ...formData, proficiency: Number(e.target.value) })}
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="skillOrder">
              <Form.Label className="fw-semibold text-navy small">Display Sort Order</Form.Label>
              <Form.Control
                type="number"
                value={formData.order}
                onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) || 0 })}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="outline-secondary" onClick={() => setShowModal(false)} disabled={submitting}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={submitting} className="btn-primary-modern border-0">
              {submitting ? 'Saving...' : isEditing ? 'Update Skill' : 'Create Skill'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default ManageSkills;
