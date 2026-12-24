import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import registerHeroImg from '../assets/recipe-tacos.jpg';
import { IconLogo, IconEye, IconSparkles, IconArrowRight } from '../components/Icons';
import './Auth.css';

function getPasswordStrength(password) {
  if (!password) return { score: 0, label: '', color: 'transparent', width: '0%' };
  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 10) score += 1;
  if (/[A-Z]/.test(password) && /[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) return { score, label: 'Weak password', color: '#c43c2e', width: '25%' };
  if (score === 2) return { score, label: 'Fair password', color: '#d96b27', width: '55%' };
  if (score === 3) return { score, label: 'Strong password', color: '#2b8a5e', width: '80%' };
  return { score, label: 'Very strong password', color: '#1f6e4a', width: '100%' };
}

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const strength = useMemo(() => getPasswordStrength(form.password), [form.password]);

  const handleChange = (e) => {
    setError('');
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!agree) {
      setError('Please agree to the community guidelines to continue.');
      return;
    }

    setSubmitting(true);
    const result = register({
      name: form.name,
      email: form.email,
      password: form.password,
    });
    setSubmitting(false);

    if (!result.ok) {
      setError(result.message);
      return;
    }

    navigate('/login', {
      replace: true,
      state: {
        registeredEmail: form.email.trim(),
        successMessage: 'Account created successfully! Please sign in to continue.',
      },
    });
  };

  return (
    <div className="auth-page">
      <aside className="auth-visual" aria-hidden="true">
        <img src={registerHeroImg} alt="" className="auth-visual-bg" />
        <div className="auth-visual-overlay" />

        <div className="auth-visual-top">
          <Link to="/register" className="auth-brand">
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
              Start your culinary journal
            </span>
            <h2>Fresh ingredients, shared stories, every single day.</h2>
            <p>
              Create your free account to publish recipes, build a personal favorites collection, and cook along with step-by-step guides.
            </p>
            <div className="auth-highlights">
              <div className="auth-highlight-item">
                <strong>Easy</strong>
                <span>Add &amp; edit recipes</span>
              </div>
              <div className="auth-highlight-item">
                <strong>Smart</strong>
                <span>Ingredient checklists</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <main className="auth-form-panel">
        <div className="auth-card">
          <div className="auth-mobile-brand">
            <Link to="/register" className="auth-brand auth-brand-dark">
              <IconLogo size={30} />
              <span>
                Flavor<em>Craft</em>
              </span>
            </Link>
          </div>

          <div className="auth-card-header">
            <h1>Create Account</h1>
            <p>Join FlavorCraft and start sharing your favorite homemade recipes.</p>
          </div>

          {error && (
            <div className="alert alert-error" role="alert" style={{ marginBottom: 18 }}>
              <span>{error}</span>
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="reg-name" className="form-label">
                Full Name
              </label>
              <input
                id="reg-name"
                name="name"
                type="text"
                className="form-input"
                placeholder="e.g. Aarav Patel"
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="reg-email" className="form-label">
                Email Address
              </label>
              <input
                id="reg-email"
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
              <label htmlFor="reg-password" className="form-label">
                Password
              </label>
              <div className="password-wrapper">
                <input
                  id="reg-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="At least 6 characters"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="new-password"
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
              {form.password && (
                <div className="strength-meter">
                  <div className="strength-bar">
                    <div
                      className="strength-fill"
                      style={{ width: strength.width, backgroundColor: strength.color }}
                    />
                  </div>
                  <span className="strength-label" style={{ color: strength.color }}>
                    {strength.label}
                  </span>
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="reg-confirm" className="form-label">
                Confirm Password
              </label>
              <input
                id="reg-confirm"
                name="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                placeholder="Repeat your password"
                value={form.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
                required
              />
            </div>

            <label className="auth-checkbox" style={{ fontSize: '0.86rem' }}>
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
              />
              <span>I agree to share kind, accurate recipes with the community</span>
            </label>

            <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={submitting}>
              {submitting ? 'Creating account...' : 'Create My Account'}
              <IconArrowRight size={17} />
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?
            <Link to="/login">Sign in</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
