import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Badge, Row, Col, Card, Spinner, InputGroup } from 'react-bootstrap';
import {
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiExternalLink,
  FiSearch,
  FiStar,
  FiEye,
  FiEyeOff,
  FiUploadCloud,
} from 'react-icons/fi';
import { projectService } from '../services/api';
import ConfirmModal from '../components/ConfirmModal';
import ToastNotification from '../components/ToastNotification';

const ManageProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const initialForm = {
    title: '',
    tagline: '',
    category: 'Full Stack',
    description: '',
    fullDescription: '',
    technologies: '',
    features: '',
    liveDemo: '',
    githubRepo: '',
    thumbnail: '',
    isFeatured: false,
    isPublished: true,
    order: 0,
  };
  const [formData, setFormData] = useState(initialForm);
  const [thumbnailFile, setThumbnailFile] = useState(null);

  // Delete State
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Toast
  const [toast, setToast] = useState({ show: false, title: '', message: '', type: 'success' });

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await projectService.getProjects({ all: 'true' });
      if (res.data?.data) {
        setProjects(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching projects:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleOpenAdd = () => {
    setIsEditing(false);
    setCurrentId(null);
    setFormData(initialForm);
    setThumbnailFile(null);
    setShowModal(true);
  };

  const handleOpenEdit = (project) => {
    setIsEditing(true);
    setCurrentId(project._id);
    setFormData({
      title: project.title || '',
      tagline: project.tagline || '',
      category: project.category || 'Full Stack',
      description: project.description || '',
      fullDescription: project.fullDescription || '',
      technologies: Array.isArray(project.technologies) ? project.technologies.join(', ') : '',
      features: Array.isArray(project.features) ? project.features.join('\n') : '',
      liveDemo: project.liveDemo || '',
      githubRepo: project.githubRepo || '',
      thumbnail: project.thumbnail || '',
      isFeatured: !!project.isFeatured,
      isPublished: project.isPublished !== undefined ? project.isPublished : true,
      order: project.order || 0,
    });
    setThumbnailFile(null);
    setShowModal(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      const data = new FormData();

      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      if (thumbnailFile) {
        data.append('thumbnail', thumbnailFile);
      }

      if (isEditing) {
        await projectService.updateProject(currentId, data);
        setToast({ show: true, title: 'Success', message: 'Project updated successfully!', type: 'success' });
      } else {
        await projectService.createProject(data);
        setToast({ show: true, title: 'Success', message: 'Project added successfully!', type: 'success' });
      }

      setShowModal(false);
      fetchProjects();
    } catch (err) {
      setToast({
        show: true,
        title: 'Error',
        message: err.response?.data?.message || 'Failed to save project.',
        type: 'danger',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      setDeleting(true);
      await projectService.deleteProject(deleteId);
      setShowDeleteModal(false);
      setToast({ show: true, title: 'Success', message: 'Project deleted.', type: 'success' });
      fetchProjects();
    } catch (err) {
      setToast({
        show: true,
        title: 'Delete Failed',
        message: err.response?.data?.message || 'Error deleting project.',
        type: 'danger',
      });
    } finally {
      setDeleting(false);
    }
  };

  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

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
        title="Delete Project"
        message="Are you sure you want to delete this project? This will remove it from MongoDB permanently."
      />

      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h2 className="fw-extrabold text-navy mb-1">Project Management</h2>
          <p className="text-muted small mb-0">
            Create, edit, organize, and publish full stack projects.
          </p>
        </div>

        <Button onClick={handleOpenAdd} className="btn-primary-modern border-0 py-2">
          <FiPlus size={16} />
          <span>Add New Project</span>
        </Button>
      </div>

      {/* Search Bar */}
      <Card className="card-clean border p-3 mb-4">
        <InputGroup>
          <InputGroup.Text className="bg-white border-end-0 text-muted">
            <FiSearch size={16} />
          </InputGroup.Text>
          <Form.Control
            type="text"
            placeholder="Search projects by title or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border-start-0"
          />
        </InputGroup>
      </Card>

      {/* Projects Table */}
      <Card className="card-clean border overflow-hidden">
        <div className="table-responsive">
          <Table className="table-modern mb-0">
            <thead>
              <tr>
                <th>Preview</th>
                <th>Title & Category</th>
                <th>Tech Stack</th>
                <th>Status</th>
                <th>Order</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-5">
                    <Spinner animation="border" variant="primary" />
                    <p className="text-muted small mt-2">Loading projects from MongoDB...</p>
                  </td>
                </tr>
              ) : filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-5 text-muted">
                    No projects found. Click "Add New Project" to get started.
                  </td>
                </tr>
              ) : (
                filteredProjects.map((p) => (
                  <tr key={p._id}>
                    <td style={{ width: '70px' }}>
                      <div
                        className="rounded-2 overflow-hidden border"
                        style={{ width: '56px', height: '40px', backgroundColor: '#F1F5F9' }}
                      >
                        <img
                          src={p.thumbnail}
                          alt={p.title}
                          className="w-100 h-100 object-fit-cover"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80';
                          }}
                        />
                      </div>
                    </td>
                    <td>
                      <div className="fw-bold text-navy">{p.title}</div>
                      <div className="d-flex align-items-center gap-2 mt-1">
                        <Badge bg="light" className="text-secondary border small">
                          {p.category}
                        </Badge>
                        {p.isFeatured && <Badge bg="primary">Featured</Badge>}
                      </div>
                    </td>
                    <td>
                      <div className="d-flex flex-wrap gap-1" style={{ maxWidth: '240px' }}>
                        {p.technologies?.slice(0, 3).map((t, idx) => (
                          <span key={idx} className="badge-tech" style={{ fontSize: '0.7rem' }}>
                            {t}
                          </span>
                        ))}
                        {p.technologies?.length > 3 && (
                          <span className="badge-tech text-muted" style={{ fontSize: '0.7rem' }}>
                            +{p.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    </td>
                    <td>
                      {p.isPublished ? (
                        <span className="badge bg-success-subtle text-success border border-success-subtle">
                          Published
                        </span>
                      ) : (
                        <span className="badge bg-secondary-subtle text-secondary border">
                          Draft
                        </span>
                      )}
                    </td>
                    <td className="fw-semibold text-muted">{p.order}</td>
                    <td className="text-end">
                      <div className="d-flex justify-content-end gap-2">
                        <Button
                          variant="light"
                          size="sm"
                          className="border text-primary"
                          onClick={() => handleOpenEdit(p)}
                          title="Edit Project"
                        >
                          <FiEdit2 size={14} />
                        </Button>
                        <Button
                          variant="light"
                          size="sm"
                          className="border text-danger"
                          onClick={() => {
                            setDeleteId(p._id);
                            setShowDeleteModal(true);
                          }}
                          title="Delete Project"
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

      {/* Add / Edit Project Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered backdrop="static">
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold text-navy fs-5">
            {isEditing ? 'Edit Project' : 'Add New Project'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleFormSubmit}>
          <Modal.Body className="py-3">
            <Row className="g-3">
              <Col md={8}>
                <Form.Group controlId="projTitle">
                  <Form.Label className="fw-semibold text-navy small">Project Title *</Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    placeholder="e.g. DevCollab Pro"
                  />
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group controlId="projCategory">
                  <Form.Label className="fw-semibold text-navy small">Category *</Form.Label>
                  <Form.Select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option value="Full Stack">Full Stack</option>
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="MERN Stack">MERN Stack</option>
                    <option value="API / Tools">API / Tools</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col xs={12}>
                <Form.Group controlId="projTagline">
                  <Form.Label className="fw-semibold text-navy small">Tagline</Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.tagline}
                    onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                    placeholder="Short catchy one-sentence summary"
                  />
                </Form.Group>
              </Col>

              <Col xs={12}>
                <Form.Group controlId="projDesc">
                  <Form.Label className="fw-semibold text-navy small">Short Description *</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                    placeholder="Displayed on project cards"
                  />
                </Form.Group>
              </Col>

              <Col xs={12}>
                <Form.Group controlId="projFullDesc">
                  <Form.Label className="fw-semibold text-navy small">Full Detailed Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    value={formData.fullDescription}
                    onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
                    placeholder="Comprehensive case study overview displayed on project details page"
                  />
                </Form.Group>
              </Col>

              <Col xs={12}>
                <Form.Group controlId="projTech">
                  <Form.Label className="fw-semibold text-navy small">
                    Technologies (Comma-separated) *
                  </Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.technologies}
                    onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                    required
                    placeholder="React.js, Node.js, Express.js, MongoDB Atlas, Bootstrap 5"
                  />
                </Form.Group>
              </Col>

              <Col xs={12}>
                <Form.Group controlId="projFeatures">
                  <Form.Label className="fw-semibold text-navy small">
                    Key Features (One feature per line)
                  </Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={formData.features}
                    onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                    placeholder="Real-time status updates via WebSockets&#10;JWT authentication with HTTP-only cookies&#10;Kanban sprint board"
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group controlId="projLive">
                  <Form.Label className="fw-semibold text-navy small">Live Demo URL</Form.Label>
                  <Form.Control
                    type="url"
                    value={formData.liveDemo}
                    onChange={(e) => setFormData({ ...formData, liveDemo: e.target.value })}
                    placeholder="https://..."
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group controlId="projGithub">
                  <Form.Label className="fw-semibold text-navy small">GitHub Repository URL</Form.Label>
                  <Form.Control
                    type="url"
                    value={formData.githubRepo}
                    onChange={(e) => setFormData({ ...formData, githubRepo: e.target.value })}
                    placeholder="https://github.com/..."
                  />
                </Form.Group>
              </Col>

              <Col md={8}>
                <Form.Group controlId="projThumbnailFile">
                  <Form.Label className="fw-semibold text-navy small">Thumbnail Image</Form.Label>
                  <div className="d-flex gap-2 align-items-center">
                    <Form.Control
                      type="file"
                      accept="image/*"
                      onChange={(e) => setThumbnailFile(e.target.files[0])}
                    />
                  </div>
                  {formData.thumbnail && !thumbnailFile && (
                    <div className="small text-muted mt-1 text-truncate">
                      Current URL: <code>{formData.thumbnail}</code>
                    </div>
                  )}
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group controlId="projOrder">
                  <Form.Label className="fw-semibold text-navy small">Display Order</Form.Label>
                  <Form.Control
                    type="number"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) || 0 })}
                  />
                </Form.Group>
              </Col>

              <Col xs={12} className="d-flex gap-4 pt-2">
                <Form.Check
                  type="checkbox"
                  id="featuredCheck"
                  label="Featured Project Badge"
                  checked={formData.isFeatured}
                  onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                  className="fw-semibold text-navy small"
                />

                <Form.Check
                  type="checkbox"
                  id="publishedCheck"
                  label="Published on Public Site"
                  checked={formData.isPublished}
                  onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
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
              {submitting ? 'Saving...' : isEditing ? 'Update Project' : 'Create Project'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default ManageProjects;
