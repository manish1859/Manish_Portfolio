import React from 'react';
import { Modal, Button } from 'react-bootstrap';
import { FiAlertTriangle } from 'react-icons/fi';

const ConfirmModal = ({ show, onHide, onConfirm, title, message, confirmText = 'Delete', confirmVariant = 'danger', loading = false }) => {
  return (
    <Modal show={show} onHide={onHide} centered backdrop="static">
      <Modal.Header closeButton className="border-0 pb-0">
        <Modal.Title className="d-flex align-items-center gap-2 text-navy fs-5">
          <FiAlertTriangle className="text-danger" size={22} />
          {title || 'Confirm Action'}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="py-3 text-muted">
        {message || 'Are you sure you want to proceed with this operation? This action cannot be undone.'}
      </Modal.Body>
      <Modal.Footer className="border-0 pt-0">
        <Button variant="outline-secondary" onClick={onHide} disabled={loading} className="px-3">
          Cancel
        </Button>
        <Button variant={confirmVariant} onClick={onConfirm} disabled={loading} className="px-4 fw-semibold">
          {loading ? 'Processing...' : confirmText}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ConfirmModal;
