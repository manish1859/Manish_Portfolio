import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FiHome } from 'react-icons/fi';

const NotFound = () => {
  return (
    <Container className="py-5 text-center d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '70vh' }}>
      <div className="display-1 fw-extrabold text-primary mb-3">404</div>
      <h2 className="fw-bold text-navy mb-3">Page Not Found</h2>
      <p className="text-muted mb-4" style={{ maxWidth: '480px' }}>
        The page you are looking for doesn't exist or has been moved. Check the URL or return to the home page.
      </p>
      <Link to="/" className="btn-primary-modern text-decoration-none">
        <FiHome size={18} />
        <span>Return to Home</span>
      </Link>
    </Container>
  );
};

export default NotFound;
