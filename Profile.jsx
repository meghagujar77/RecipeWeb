import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useRecipes } from '../context/RecipeContext';
import profileImg from '../assets/profile.png';
import { IconLogout } from '../components/Icons';
import './Profile.css';

export default function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const { recipes, favorites, showToast } = useRecipes();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');

  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    updateProfile({ name, bio });
    showToast('Profile updated!', 'success');
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div>
      <section className="page-header-band">
        <div className="container">
          <span className="section-eyebrow">Your Kitchen Account</span>
          <h1>My Profile</h1>
          <p>Manage your chef bio, track your saved recipes, and jump straight into cooking.</p>
        </div>
      </section>

      <section className="page-section">
        <div className="container profile-grid fade-up">
          <aside className="profile-sidebar">
            <img src={profileImg} alt={user?.name || 'User avatar'} className="profile-avatar" />
            <h2>{user?.name}</h2>
            <p className="profile-email">{user?.email}</p>

            <div className="profile-stats">
              <div className="profile-stat-box">
                <strong>{recipes.length}</strong>
                <span>Recipes</span>
              </div>
              <div className="profile-stat-box">
                <strong>{favorites.length}</strong>
                <span>Favorites</span>
              </div>
            </div>

            <button type="button" className="btn btn-danger-outline btn-block" onClick={handleLogout}>
              <IconLogout size={17} />
              Sign Out
            </button>
          </aside>

          <div className="profile-main-card">
            <h3>Edit Chef Details</h3>
            <form className="auth-form" onSubmit={handleSave}>
              <div className="form-group">
                <label htmlFor="profile-name" className="form-label">
                  Display Name
                </label>
                <input
                  id="profile-name"
                  type="text"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="profile-email" className="form-label">
                  Email Address
                </label>
                <input
                  id="profile-email"
                  type="email"
                  className="form-input"
                  value={user?.email || ''}
                  disabled
                  style={{ opacity: 0.72, cursor: 'not-allowed' }}
                />
              </div>

              <div className="form-group">
                <label htmlFor="profile-bio" className="form-label">
                  Short Kitchen Bio
                </label>
                <textarea
                  id="profile-bio"
                  className="form-textarea"
                  rows={4}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell fellow cooks about your favorite cuisines..."
                />
              </div>

              <div>
                <button type="submit" className="btn btn-primary">
                  Save Profile Changes
                </button>
              </div>
            </form>

            <div className="profile-quick-links">
              <Link to="/add-recipe" className="quick-link-card">
                <strong>+ Share a New Recipe</strong>
                <span>Publish a dish with ingredients and photo.</span>
              </Link>
              <Link to="/favorites" className="quick-link-card">
                <strong>View Saved Favorites</strong>
                <span>You have {favorites.length} bookmarked recipes.</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
