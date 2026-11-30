import React, { useState, useEffect } from 'react';
import { Table, Button, Badge, Card, Spinner, InputGroup, Form, Modal } from 'react-bootstrap';
import { useOutletContext } from 'react-router-dom';
import { FiSearch, FiMail, FiTrash2, FiCheck, FiX, FiEye } from 'react-icons/fi';
import { messageService } from '../services/api';
import ConfirmModal from '../components/ConfirmModal';
import ToastNotification from '../components/ToastNotification';

const ManageMessages = () => {
  const { refreshUnread } = useOutletContext();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Detail Modal
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Delete State
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Toast
  const [toast, setToast] = useState({ show: false, title: '', message: '', type: 'success' });

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const res = await messageService.getMessages({
        search: search.trim() || undefined,
        status: statusFilter !== 'all' ? statusFilter : undefined,
      });
      if (res.data?.data) {
        setMessages(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching messages:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, [search, statusFilter]);

  const handleOpenDetail = async (msg) => {
    setSelectedMessage(msg);
    setShowDetailModal(true);

    if (!msg.isRead) {
      try {
        await messageService.updateMessageStatus(msg._id, { isRead: true });
        msg.isRead = true;
        setMessages([...messages]);
        if (refreshUnread) refreshUnread();
      } catch (err) {
        console.error('Error marking message read:', err);
      }
    }
  };

  const handleToggleRead = async (id, currentStatus) => {
    try {
      await messageService.updateMessageStatus(id, { isRead: !currentStatus });
      fetchMessages();
      if (refreshUnread) refreshUnread();
      setToast({
        show: true,
        title: 'Status Updated',
        message: `Message marked as ${!currentStatus ? 'read' : 'unread'}.`,
        type: 'success',
      });
    } catch (err) {
      setToast({ show: true, title: 'Error', message: 'Failed to update status.', type: 'danger' });
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      setDeleting(true);
      await messageService.deleteMessage(deleteId);
      setShowDeleteModal(false);
      setToast({ show: true, title: 'Success', message: 'Inquiry deleted.', type: 'success' });
      fetchMessages();
      if (refreshUnread) refreshUnread();
    } catch (err) {
      setToast({ show: true, title: 'Delete Failed', message: 'Failed to delete message.', type: 'danger' });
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
        title="Delete Contact Inquiry"
        message="Are you sure you want to delete this message record?"
      />

      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h2 className="fw-extrabold text-navy mb-1">Contact Messages & Inquiries</h2>
          <p className="text-muted small mb-0">
            View, review, filter, and respond to incoming contact submissions.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <Card className="card-clean border p-3 mb-4">
        <div className="row g-3 align-items-center">
          <div className="col-md-8">
            <InputGroup>
              <InputGroup.Text className="bg-white border-end-0 text-muted">
                <FiSearch size={16} />
              </InputGroup.Text>
              <Form.Control
                type="text"
                placeholder="Search by sender name, email, or message keyword..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border-start-0"
              />
            </InputGroup>
          </div>
          <div className="col-md-4">
            <Form.Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Inquiries</option>
              <option value="unread">Unread Only</option>
              <option value="read">Read Only</option>
            </Form.Select>
          </div>
        </div>
      </Card>

      {/* Table */}
      <Card className="card-clean border overflow-hidden">
        <div className="table-responsive">
          <Table className="table-modern mb-0">
            <thead>
              <tr>
                <th>Status</th>
                <th>Sender</th>
                <th>Subject</th>
                <th>Message Excerpt</th>
                <th>Received Date</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-5">
                    <Spinner animation="border" variant="primary" />
                    <p className="text-muted small mt-2">Loading inquiries...</p>
                  </td>
                </tr>
              ) : messages.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-5 text-muted">
                    No messages found matching your criteria.
                  </td>
                </tr>
              ) : (
                messages.map((msg) => (
                  <tr key={msg._id} className={!msg.isRead ? 'table-light' : ''}>
                    <td>
                      {!msg.isRead ? (
                        <Badge bg="danger" className="py-1 px-2">
                          Unread
                        </Badge>
                      ) : (
                        <Badge bg="light" className="text-secondary border py-1 px-2">
                          Read
                        </Badge>
                      )}
                    </td>
                    <td>
                      <div className="fw-bold text-navy">{msg.name}</div>
                      <a href={`mailto:${msg.email}`} className="text-primary small text-decoration-none">
                        {msg.email}
                      </a>
                    </td>
                    <td>
                      <div className="fw-semibold text-navy text-truncate" style={{ maxWidth: '180px' }}>
                        {msg.subject}
                      </div>
                    </td>
                    <td>
                      <div className="text-muted small text-truncate" style={{ maxWidth: '240px' }}>
                        {msg.message}
                      </div>
                    </td>
                    <td className="small text-muted">
                      {new Date(msg.createdAt).toLocaleString()}
                    </td>
                    <td className="text-end">
                      <div className="d-flex justify-content-end gap-2">
                        <Button
                          variant="light"
                          size="sm"
                          className="border text-primary"
                          onClick={() => handleOpenDetail(msg)}
                          title="View Message Details"
                        >
                          <FiEye size={14} />
                        </Button>
                        <Button
                          variant="light"
                          size="sm"
                          className="border text-secondary"
                          onClick={() => handleToggleRead(msg._id, msg.isRead)}
                          title={msg.isRead ? 'Mark as Unread' : 'Mark as Read'}
                        >
                          {msg.isRead ? <FiX size={14} /> : <FiCheck size={14} />}
                        </Button>
                        <Button
                          variant="light"
                          size="sm"
                          className="border text-danger"
                          onClick={() => {
                            setDeleteId(msg._id);
                            setShowDeleteModal(true);
                          }}
                          title="Delete Message"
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

      {/* View Message Detail Modal */}
      <Modal show={showDetailModal} onHide={() => setShowDetailModal(false)} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold text-navy fs-5 d-flex align-items-center gap-2">
            <FiMail className="text-primary" />
            <span>Inquiry Details</span>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="py-4">
          {selectedMessage && (
            <div>
              <div className="d-flex justify-content-between align-items-start border-bottom pb-3 mb-3">
                <div>
                  <h4 className="fw-bold text-navy mb-1">{selectedMessage.subject}</h4>
                  <div className="text-muted small">
                    From: <strong className="text-dark">{selectedMessage.name}</strong> (
                    <a href={`mailto:${selectedMessage.email}`}>{selectedMessage.email}</a>)
                  </div>
                </div>
                <div className="text-muted small">
                  {new Date(selectedMessage.createdAt).toLocaleString()}
                </div>
              </div>

              <div className="p-3 bg-light rounded-3 border mb-4">
                <p className="text-navy mb-0" style={{ whiteSpace: 'pre-wrap', lineHeight: '1.7' }}>
                  {selectedMessage.message}
                </p>
              </div>

              <div className="d-flex justify-content-between align-items-center">
                <a
                  href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(
                    selectedMessage.subject
                  )}`}
                  className="btn-primary-modern text-decoration-none"
                >
                  <FiMail size={16} />
                  <span>Reply via Email</span>
                </a>

                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => {
                    setShowDetailModal(false);
                    setDeleteId(selectedMessage._id);
                    setShowDeleteModal(true);
                  }}
                >
                  <FiTrash2 size={14} className="me-1" />
                  <span>Delete Message</span>
                </Button>
              </div>
            </div>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default ManageMessages;
