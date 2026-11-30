import React, { useState, useEffect } from 'react';
import { Container, Form, Alert, Button, Spinner } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiLock, FiShield, FiArrowLeft } from 'react-icons/fi';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const publicSiteUrl =
    import.meta.env.VITE_PUBLIC_SITE_URL ||
    (import.meta.env.PROD ? 'https://manishsinghkushwah.netlify.app' : 'http://localhost:5173');

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const searchParams = new URLSearchParams(location.search);
  const sessionExpired = searchParams.get('sessionExpired');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    try {
      setLoading(true);
      const res = await login(email, password);
      if (res.success) {
        navigate('/dashboard', { replace: true });
      } else {
        setError(res.message || 'Invalid credentials.');
      }
    } catch {
      setError('Authentication failed. Verify backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 py-5 px-3">
      <Container style={{ maxWidth: '440px' }}>
        <div className="text-center mb-4">
          <a
            href={publicSiteUrl}
            className="text-muted text-decoration-none small d-inline-flex align-items-center gap-1 mb-3"
          >
            <FiArrowLeft size={14} />
            <span>Return to Public Portfolio</span>
          </a>

          <div
            className="d-inline-flex align-items-center justify-content-center rounded-circle shadow-sm mx-auto mb-3"
            style={{
              width: '54px',
              height: '54px',
              background: 'linear-gradient(135deg, #7C3AED, #6366F1)',
            }}
          >
            <div
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                border: '5px solid #ffffff',
                borderTopColor: 'transparent',
                transform: 'rotate(45deg)',
              }}
            />
          </div>

          <h3 className="fw-extrabold text-navy mb-1">MK Studio Admin</h3>
          <p className="text-muted small">Sign in to manage Manish Singh Kushwah's portfolio</p>
        </div>

        <div className="bento-card p-4 p-sm-5" style={{ backdropFilter: 'blur(24px)' }}>
          {sessionExpired && (
            <Alert variant="warning" className="small py-2 mb-4 rounded-3 d-flex align-items-center gap-2">
              <FiShield size={16} />
              <span>Your session expired. Please sign in again.</span>
            </Alert>
          )}

          {error && (
            <Alert variant="danger" className="small py-2 mb-4 rounded-3">
              {error}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="adminEmail">
              <Form.Label className="fw-semibold text-navy small">Admin Email</Form.Label>
              <Form.Control
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@manishportfolio.dev"
                required
                autoFocus
                className="py-2"
              />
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

            <Button type="submit" disabled={loading} className="btn-violet w-100 justify-content-center py-2">
              {loading ? (
                <>
                  <Spinner size="sm" animation="border" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <FiLock size={16} />
                  <span>Sign In to Studio</span>
                </>
              )}
            </Button>
          </Form>

          <div className="mt-4 pt-3 border-top text-center text-muted small">
            <span>Default Admin Credentials:</span>
            <div className="fw-medium text-navy mt-1 mb-2" style={{ fontSize: '0.8rem' }}>
              <code>admin@manishportfolio.dev</code> / <code>AdminPassword@2026</code>
            </div>
            <button
              type="button"
              className="btn-pill-white py-1 px-3 small"
              onClick={() => {
                setEmail('admin@manishportfolio.dev');
                setPassword('AdminPassword@2026');
              }}
            >
              Autofill Credentials
            </button>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Login;
