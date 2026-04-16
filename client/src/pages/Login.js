import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import './Auth.css';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginType, setLoginType] = useState('user'); // 'user' or 'admin'
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const loginAPI = loginType === 'admin' ? authAPI.adminLogin : authAPI.login;
      const response = await loginAPI({ email, password });
      const { token, user } = response.data;
      onLogin(token, user);

      // Navigate based on user role
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/home');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Welcome Back</h1>
        <p className="auth-subtitle">Sign in to your Alumni Portal account</p>

        {/* Login Type Selector */}
        <div className="login-type-selector">
          <button
            type="button"
            className={`login-type-btn ${loginType === 'user' ? 'active' : ''}`}
            onClick={() => setLoginType('user')}
          >
            👤 User Login
          </button>
          <button
            type="button"
            className={`login-type-btn ${loginType === 'admin' ? 'active' : ''}`}
            onClick={() => setLoginType('admin')}
          >
            🔐 Admin Login
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">
              {loginType === 'admin' ? 'Admin Email' : 'Email'}
            </label>
            <input
              id="email"
              type="email"
              placeholder={loginType === 'admin' ? 'admin@alumni.com' : 'Enter your email'}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? 'Signing in...' : `Sign In as ${loginType === 'admin' ? 'Admin' : 'User'}`}
          </button>
        </form>

        {loginType === 'user' && (
          <p className="auth-link">
            Don't have an account? <Link to="/register">Register here</Link>
          </p>
        )}

        {loginType === 'admin' && (
          <div className="admin-info">
            <p>🔑 <strong>Admin Access:</strong></p>
            <p>Email: admin@alumni.com</p>
            <p>Password: admin123</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;
