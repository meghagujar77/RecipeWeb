import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useRecipes } from '../context/RecipeContext';
import profileImg from '../assets/profile.png';
import SearchBar from './SearchBar';
import { IconLogo, IconMenu, IconClose, IconPlus, IconLogout } from './Icons';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { favorites } = useRecipes();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    navigate('/login');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/home" className="navbar-brand" onClick={closeMenu}>
            <IconLogo size={30} />
            <span>
              Flavor<em>Craft</em>
            </span>
          </Link>

          <nav className="navbar-links" aria-label="Main navigation">
            <NavLink to="/home" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/recipes" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Recipes
            </NavLink>
            <NavLink to="/favorites" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Favorites
              {favorites.length > 0 && <span className="nav-fav-count">{favorites.length}</span>}
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              About
            </NavLink>
          </nav>

          <div className="navbar-search">
            <SearchBar placeholder="Search recipes..." />
          </div>

          <div className="navbar-actions">
            <Link to="/add-recipe" className="btn btn-primary btn-sm">
              <IconPlus size={16} />
              Add Recipe
            </Link>
            {user ? (
              <>
                <Link to="/profile" className="nav-profile-btn" title="View Profile">
                  <img src={profileImg} alt={user.name} className="nav-avatar" />
                  <span>{user.name.split(' ')[0]}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="nav-icon-btn"
                  title="Sign Out"
                  aria-label="Sign out"
                >
                  <IconLogout size={17} />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline btn-sm">
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm">
                  Register
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <IconClose size={22} /> : <IconMenu size={22} />}
          </button>
        </div>
      </header>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-search">
          <SearchBar placeholder="Search recipes or ingredients..." onNavigate={closeMenu} />
        </div>
        <NavLink to="/home" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
          Home
        </NavLink>
        <NavLink to="/recipes" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
          Recipes
        </NavLink>
        <NavLink to="/favorites" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
          Favorites {favorites.length > 0 && <span className="nav-fav-count">{favorites.length}</span>}
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
          About
        </NavLink>
        <NavLink to="/profile" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
          Profile
        </NavLink>

        <div className="mobile-drawer-divider" />

        <div className="mobile-drawer-actions">
          <Link to="/add-recipe" className="btn btn-primary btn-block" onClick={closeMenu}>
            <IconPlus size={16} />
            Share a Recipe
          </Link>
          {user ? (
            <button type="button" onClick={handleLogout} className="btn btn-danger-outline btn-block">
              <IconLogout size={16} />
              Sign Out ({user.name.split(' ')[0]})
            </button>
          ) : (
            <Link to="/login" className="btn btn-outline btn-block" onClick={closeMenu}>
              Login / Register
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
