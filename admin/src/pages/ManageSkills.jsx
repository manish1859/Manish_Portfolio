import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Row, Col, Spinner } from 'react-bootstrap';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { skillService } from '../services/api';
import { renderSkillIcon } from '../utils/iconHelper';
import ConfirmModal from '../components/ConfirmModal';
import ToastNotification from '../components/ToastNotification';

const ManageSkills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const initialForm = {
    name: '',
    category: 'Frontend',
    proficiency: 85,
    icon: 'SiReact',
    order: 0,
    isFeatured: true,
  };
  const [formData, setFormData] = useState(initialForm);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [toast, setToast] = useState({ show: false, title: '', message: '', type: 'success' });

  const fetchSkills = async () => {
    try {
      setLoading(true);
      const res = await skillService.getSkills();
      if (res.data?.data) setSkills(res.data.data);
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
      icon: skill.icon || 'SiReact',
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
        setToast({ show: true, title: 'Updated', message: 'Skill updated!', type: 'success' });
      } else {
        await skillService.createSkill(formData);
        setToast({ show: true, title: 'Added', message: 'Skill added!', type: 'success' });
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
      setToast({ show: true, title: 'Deleted', message: 'Skill removed.', type: 'success' });
      fetchSkills();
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
        title="Delete Skill"
        message="Are you sure you want to delete this skill?"
      />

      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h3 className="fw-extrabold text-navy mb-1">Skills Management</h3>
          <p className="text-muted small mb-0">Manage technical categories, icons, and proficiency levels.</p>
        </div>
        <Button onClick={handleOpenAdd} className="btn-violet">
          <FiPlus size={16} />
          <span>Add Skill</span>
        </Button>
      </div>

      <div className="bento-card overflow-hidden">
        <div className="table-responsive">
          <Table className="table-glass mb-0">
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
                    <Spinner animation="border" style={{ color: '#7C3AED' }} />
                  </td>
                </tr>
              ) : skills.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-5 text-muted small">
                    No skills found.
                  </td>
                </tr>
              ) : (
                skills.map((s) => (
                  <tr key={s._id}>
                    <td style={{ width: '56px' }}>
                      <div
                        className="d-flex align-items-center justify-content-center rounded-3"
                        style={{ width: '38px', height: '38px', backgroundColor: '#EDE9FE' }}
                      >
                        {renderSkillIcon(s.icon, 20)}
                      </div>
                    </td>
                    <td className="fw-bold text-navy">{s.name}</td>
                    <td>
                      <span className="pill-badge-violet">{s.category}</span>
                    </td>
                    <td style={{ width: '220px' }}>
                      <div className="d-flex align-items-center gap-2">
                        <div className="striped-progress-track flex-grow-1" style={{ height: '12px', padding: '2px' }}>
                          <div className="striped-progress-fill" style={{ width: `${s.proficiency}%` }} />
                        </div>
                        <span className="small fw-bold text-navy">{s.proficiency}%</span>
                      </div>
                    </td>
                    <td className="fw-semibold text-muted">{s.order}</td>
                    <td className="text-end">
                      <div className="d-flex justify-content-end gap-2">
                        <button
                          type="button"
                          className="icon-circle-btn"
                          style={{ width: '32px', height: '32px' }}
                          onClick={() => handleOpenEdit(s)}
                        >
                          <FiEdit2 size={14} />
                        </button>
                        <button
                          type="button"
                          className="icon-circle-btn text-danger"
                          style={{ width: '32px', height: '32px' }}
                          onClick={() => {
                            setDeleteId(s._id);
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

      <Modal show={showModal} onHide={() => setShowModal(false)} centered backdrop="static">
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="fw-bold text-navy fs-5">
            {isEditing ? 'Edit Skill' : 'Add Technical Skill'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleFormSubmit}>
          <Modal.Body className="py-3">
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold text-navy small">Skill Name *</Form.Label>
              <Form.Control
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </Form.Group>
            <Row className="g-3 mb-3">
              <Col md={6}>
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
              </Col>
              <Col md={6}>
                <Form.Label className="fw-semibold text-navy small">Icon</Form.Label>
                <Form.Select
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                >
                  <option value="SiReact">React</option>
                  <option value="SiNodedotjs">Node.js</option>
                  <option value="SiExpress">Express</option>
                  <option value="SiMongodb">MongoDB</option>
                  <option value="SiJavascript">JavaScript</option>
                  <option value="SiHtml5">HTML5</option>
                  <option value="SiCss">CSS3</option>
                  <option value="SiBootstrap">Bootstrap</option>
                  <option value="SiTailwindcss">Tailwind</option>
                  <option value="SiNextdotjs">Next.js</option>
                  <option value="SiGit">Git</option>
                  <option value="SiGithub">GitHub</option>
                  <option value="SiPostman">Postman</option>
                  <option value="VscCode">VS Code</option>
                  <option value="SiVite">Vite</option>
                  <option value="SiJsonwebtokens">JWT</option>
                </Form.Select>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <div className="d-flex justify-content-between">
                <Form.Label className="fw-semibold text-navy small">Proficiency *</Form.Label>
                <span className="fw-bold small" style={{ color: '#7C3AED' }}>{formData.proficiency}%</span>
              </div>
              <Form.Range
                min={10}
                max={100}
                step={5}
                value={formData.proficiency}
                onChange={(e) => setFormData({ ...formData, proficiency: Number(e.target.value) })}
              />
            </Form.Group>
            <Form.Group>
              <Form.Label className="fw-semibold text-navy small">Display Order</Form.Label>
              <Form.Control
                type="number"
                value={formData.order}
                onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) || 0 })}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer className="border-0 pt-0">
            <Button variant="light" onClick={() => setShowModal(false)} disabled={submitting} className="rounded-pill px-3 border">
              Cancel
            </Button>
            <Button type="submit" disabled={submitting} className="btn-violet rounded-pill px-4">
              {submitting ? 'Saving...' : isEditing ? 'Update Skill' : 'Create Skill'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default ManageSkills;
