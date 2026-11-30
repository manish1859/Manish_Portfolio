import React from 'react';
import { Toast, ToastContainer } from 'react-bootstrap';
import { FiCheckCircle, FiAlertCircle, FiInfo } from 'react-icons/fi';

const ToastNotification = ({ show, onClose, title, message, type = 'success' }) => {
  const icons = {
    success: <FiCheckCircle className="text-success me-2" size={18} />,
    danger: <FiAlertCircle className="text-danger me-2" size={18} />,
    info: <FiInfo style={{ color: '#7C3AED' }} className="me-2" size={18} />,
  };

  return (
    <ToastContainer position="bottom-end" className="p-3" style={{ zIndex: 10000 }}>
      <Toast
        show={show}
        onClose={onClose}
        delay={4000}
        autohide
        bg="white"
        className="shadow-lg border-0 rounded-4"
      >
        <Toast.Header closeButton className="rounded-top-4">
          {icons[type] || icons.info}
          <strong className="me-auto text-dark">{title || 'Notification'}</strong>
        </Toast.Header>
        <Toast.Body className="text-secondary small">{message}</Toast.Body>
      </Toast>
    </ToastContainer>
  );
};

export default ToastNotification;
