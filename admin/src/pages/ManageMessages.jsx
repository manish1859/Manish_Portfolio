import React, { useState, useEffect } from 'react';
import { Table, Button, Spinner, InputGroup, Form, Modal } from 'react-bootstrap';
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

  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [toast, setToast] = useState({ show: false, title: '', message: '', type: 'success' });

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const res = await messageService.getMessages({
        search: search.trim() || undefined,
        status: statusFilter !== 'all' ? statusFilter : undefined,
      });
      if (res.data?.data) setMessages(res.data.data);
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
      } catch {
        // ignore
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
        title: 'Updated',
        message: `Marked as ${!currentStatus ? 'read' : 'unread'}.`,
        type: 'success',
      });
    } catch {
      setToast({ show: true, title: 'Error', message: 'Status update failed.', type: 'danger' });
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      setDeleting(true);
      await messageService.deleteMessage(deleteId);
      setShowDeleteModal(false);
      setToast({ show: true, title: 'Deleted', message: 'Inquiry deleted.', type: 'success' });
      fetchMessages();
      if (refreshUnread) refreshUnread();
    } catch {
      setToast({ show: true, title: 'Error', message: 'Failed to delete.', type: 'danger' });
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
        title="Delete Contact Message"
        message="Are you sure you want to permanently remove this inquiry?"
      />

      <div className="mb-4">
        <h3 className="fw-extrabold text-navy mb-1">Contact Inquiries</h3>
        <p className="text-muted small mb-0">Search, review, and respond to portfolio messages.</p>
      </div>

      <div className="bento-card p-3 mb-3">
        <div className="row g-2 align-items-center">
          <div className="col-md-8">
            <InputGroup>
              <InputGroup.Text className="bg-transparent border-0 text-muted">
                <FiSearch size={16} />
              </InputGroup.Text>
              <Form.Control
                type="text"
                placeholder="Search by sender name, email, or subject..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border-0 bg-transparent shadow-none"
              />
            </InputGroup>
          </div>
          <div className="col-md-4">
            <Form.Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All Inquiries</option>
              <option value="unread">Unread Only</option>
              <option value="read">Read Only</option>
            </Form.Select>
          </div>
        </div>
      </div>

      <div className="bento-card overflow-hidden">
        <div className="table-responsive">
          <Table className="table-glass mb-0">
            <thead>
              <tr>
                <th>Status</th>
                <th>Sender</th>
                <th>Subject</th>
                <th>Excerpt</th>
                <th>Date</th>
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
              ) : messages.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-5 text-muted small">
                    No messages found.
                  </td>
                </tr>
              ) : (
                messages.map((msg) => (
                  <tr key={msg._id}>
                    <td>
                      <span className={msg.isRead ? 'pill-badge-green' : 'pill-badge-coral'}>
                        {msg.isRead ? 'Read' : 'Unread'}
                      </span>
                    </td>
                    <td>
                      <div className="fw-bold text-navy">{msg.name}</div>
                      <a href={`mailto:${msg.email}`} className="small text-decoration-none" style={{ color: '#7C3AED' }}>
                        {msg.email}
                      </a>
                    </td>
                    <td>
                      <div className="fw-semibold text-navy text-truncate" style={{ maxWidth: '170px' }}>
                        {msg.subject}
                      </div>
                    </td>
                    <td>
                      <div className="text-muted small text-truncate" style={{ maxWidth: '220px' }}>
                        {msg.message}
                      </div>
                    </td>
                    <td className="small text-muted">{new Date(msg.createdAt).toLocaleDateString()}</td>
                    <td className="text-end">
                      <div className="d-flex justify-content-end gap-2">
                        <button
                          type="button"
                          className="icon-circle-btn"
                          style={{ width: '32px', height: '32px' }}
                          onClick={() => handleOpenDetail(msg)}
                          title="View"
                        >
                          <FiEye size={14} />
                        </button>
                        <button
                          type="button"
                          className="icon-circle-btn"
                          style={{ width: '32px', height: '32px' }}
                          onClick={() => handleToggleRead(msg._id, msg.isRead)}
                          title={msg.isRead ? 'Mark Unread' : 'Mark Read'}
                        >
                          {msg.isRead ? <FiX size={14} /> : <FiCheck size={14} />}
                        </button>
                        <button
                          type="button"
                          className="icon-circle-btn text-danger"
                          style={{ width: '32px', height: '32px' }}
                          onClick={() => {
                            setDeleteId(msg._id);
                            setShowDeleteModal(true);
                          }}
                          title="Delete"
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

      <Modal show={showDetailModal} onHide={() => setShowDetailModal(false)} size="lg" centered>
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="fw-bold text-navy fs-5 d-flex align-items-center gap-2">
            <FiMail style={{ color: '#7C3AED' }} />
            <span>Message Details</span>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="py-4">
          {selectedMessage && (
            <div>
              <div className="d-flex justify-content-between align-items-start border-bottom pb-3 mb-3">
                <div>
                  <h5 className="fw-bold text-navy mb-1">{selectedMessage.subject}</h5>
                  <div className="text-muted small">
                    From: <strong className="text-dark">{selectedMessage.name}</strong> ({selectedMessage.email})
                  </div>
                </div>
                <div className="text-muted small">{new Date(selectedMessage.createdAt).toLocaleString()}</div>
              </div>
              <div className="p-3 bg-light rounded-4 border mb-4">
                <p className="text-navy mb-0" style={{ whiteSpace: 'pre-wrap', lineHeight: '1.7' }}>
                  {selectedMessage.message}
                </p>
              </div>
              <div className="d-flex justify-content-between align-items-center">
                <a
                  href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject)}`}
                  className="btn-violet text-decoration-none"
                >
                  <FiMail size={15} />
                  <span>Reply via Email</span>
                </a>
                <Button
                  variant="light"
                  className="rounded-pill text-danger border px-3"
                  onClick={() => {
                    setShowDetailModal(false);
                    setDeleteId(selectedMessage._id);
                    setShowDeleteModal(true);
                  }}
                >
                  <FiTrash2 size={14} className="me-1" />
                  Delete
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
