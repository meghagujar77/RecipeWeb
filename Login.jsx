import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import loginHeroImg from '../assets/auth-login.jpg';
import { IconLogo, IconEye, IconSparkles, IconArrowRight } from '../components/Icons';
import './Auth.css';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/home';
  const registeredEmail = location.state?.registeredEmail || '';
  const successMessage = location.state?.successMessage || '';

  const [form, setForm] = useState({ email: registeredEmail, password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setError('');
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.email.trim() || !form.password) {
      setError('Please enter both your email address and password.');
      return;
    }

    setSubmitting(true);
    const result = login(form);
    setSubmitting(false);

    if (!result.ok) {
      setError(result.message);
      return;
    }

    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="auth-page">
      <aside className="auth-visual" aria-hidden="true">
        <img src={loginHeroImg} alt="" className="auth-visual-bg" />
        <div className="auth-visual-overlay" />

        <div className="auth-visual-top">
          <Link to="/login" className="auth-brand">
            <IconLogo size={32} />
            <span>
              Flavor<em>Craft</em>
            </span>
          </Link>
        </div>

        <div className="auth-visual-bottom">
          <div className="auth-visual-quote">
            <span className="auth-visual-badge">
              <IconSparkles size={14} />
              Welcome back to the kitchen
            </span>
            <h2>Cook, save &amp; share dishes people remember.</h2>
            <p>
              Sign in to browse vibrant community recipes, organize your favorites, and publish your own creations directly to the database.
            </p>
            <div className="auth-highlights">
              <div className="auth-highlight-item">
                <strong>50+</strong>
                <span>Curated flavors</span>
              </div>
              <div className="auth-highlight-item">
                <strong>CRUD</strong>
                <span>Live recipe sync</span>
              </div>
              <div className="auth-highlight-item">
                <strong>100%</strong>
                <span>Mobile ready</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <main className="auth-form-panel">
        <div className="auth-card">
          <div className="auth-mobile-brand">
            <Link to="/login" className="auth-brand auth-brand-dark">
              <IconLogo size={30} />
              <span>
                Flavor<em>Craft</em>
              </span>
            </Link>
          </div>

          <div className="auth-card-header">
            <h1>Sign In</h1>
            <p>Welcome back! Log in to access your recipes and kitchen profile.</p>
          </div>

          {successMessage && !error && (
            <div className="alert alert-success" role="status" style={{ marginBottom: 18 }}>
              <span>{successMessage}</span>
            </div>
          )}

          {error && (
            <div className="alert alert-error" role="alert" style={{ marginBottom: 18 }}>
              <span>{error}</span>
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="login-email" className="form-label">
                Email Address
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                className="form-input"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="login-password" className="form-label">
                Password
              </label>
              <div className="password-wrapper">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <IconEye size={18} off={showPassword} />
                </button>
              </div>
            </div>

            <div className="auth-row">
              <label className="auth-checkbox">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <span>Keep me signed in</span>
              </label>
              <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>
                Need an account?
              </Link>
            </div>

            <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={submitting}>
              {submitting ? 'Signing in...' : 'Sign In to FlavorCraft'}
              <IconArrowRight size={17} />
            </button>
          </form>

        

          <p className="auth-switch">
            Don&apos;t have an account yet?
            <Link to="/register">Create one free</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
