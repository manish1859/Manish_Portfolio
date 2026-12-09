import React, { useState } from 'react';
import { Container, Card, Form, Alert, Button, Spinner } from 'react-bootstrap';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiLock, FiMail, FiArrowLeft, FiShield } from 'react-icons/fi';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // If already authenticated, redirect
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const searchParams = new URLSearchParams(location.search);
  const sessionExpired = searchParams.get('sessionExpired');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Please provide your admin email and password.');
      return;
    }

    try {
      setLoading(true);
      const res = await login(email, password);
      if (res.success) {
        navigate('/admin/dashboard', { replace: true });
      } else {
        setError(res.message || 'Invalid credentials.');
      }
    } catch (err) {
      setError('An error occurred during authentication. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center min-vh-100 bg-main py-5 px-3"
      style={{
        backgroundImage: 'radial-gradient(circle at 50% 20%, rgba(37,99,235,0.06) 0%, rgba(248,250,252,1) 70%)',
      }}
    >
      <Container style={{ maxWidth: '440px' }}>
        <div className="text-center mb-4">
          <Link to="/" className="text-muted text-decoration-none small d-inline-flex align-items-center gap-1 mb-3 hover-primary">
            <FiArrowLeft size={14} />
            <span>Return to Portfolio</span>
          </Link>

          <div
            className="d-inline-flex align-items-center justify-content-center text-white fw-bold rounded-3 shadow-sm mb-3"
            style={{
              width: '52px',
              height: '52px',
              background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
              fontSize: '1.4rem',
            }}
          >
            MK
          </div>
          <h3 className="fw-extrabold text-navy mb-1">Portfolio Administration</h3>
          <p className="text-muted small">Enter your credentials to access the management portal.</p>
        </div>

        <Card className="card-clean border p-4 p-sm-5">
          {sessionExpired && (
            <Alert variant="warning" className="small py-2 mb-4 d-flex align-items-center gap-2">
              <FiShield size={16} />
              <span>Your previous session has expired. Please log in again.</span>
            </Alert>
          )}

          {error && (
            <Alert variant="danger" className="small py-2 mb-4">
              {error}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="adminEmail">
              <Form.Label className="fw-semibold text-navy small">Admin Email</Form.Label>
              <div className="position-relative">
                <Form.Control
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@manishportfolio.dev"
                  required
                  autoFocus
                  className="py-2"
                />
              </div>
            </Form.Group>

            <Form.Group className="mb-4" controlId="adminPassword">
              <Form.Label className="fw-semibold text-navy small">Password</Form.Label>
              <Form.Control
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                required
                className="py-2"
              />
            </Form.Group>

            <Button
              type="submit"
              variant="primary"
              disabled={loading}
              className="btn-primary-modern w-100 justify-content-center py-2 border-0"
            >
              {loading ? (
                <>
                  <Spinner size="sm" animation="border" className="me-2" />
                  <span>Verifying Session...</span>
                </>
              ) : (
                <>
                  <FiLock size={16} />
                  <span>Sign In to Dashboard</span>
                </>
              )}
            </Button>
          </Form>

          <div className="mt-4 pt-3 border-top text-center text-muted small">
            <span>Default Admin Credentials:</span>
            <div className="fw-medium text-navy mt-1 mb-2" style={{ fontSize: '0.825rem' }}>
              <code>admin@manishportfolio.dev</code> / <code>AdminPassword@2026</code>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-outline-primary py-1 px-3"
              onClick={() => {
                setEmail('admin@manishportfolio.dev');
                setPassword('AdminPassword@2026');
              }}
            >
              Autofill Credentials
            </button>
          </div>
        </Card>
      </Container>
    </div>
  );
};

export default Login;
