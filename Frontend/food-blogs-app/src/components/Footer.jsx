import { Link } from 'react-router-dom';
import { IconLogo } from './Icons';
import { useRecipes } from '../context/RecipeContext';
import './Footer.css';

export default function Footer() {
  const { backendConnected } = useRecipes();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/home" className="footer-brand">
              <IconLogo size={30} />
              <span>
                Flavor<em>Craft</em>
              </span>
            </Link>
            <p className="footer-desc">
              A warm digital kitchen where home cooks discover, save, and share recipes with crisp photography and simple step-by-step instructions.
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Explore</h4>
            <ul className="footer-links">
              <li><Link to="/home">Home</Link></li>
              <li><Link to="/recipes">All Recipes</Link></li>
              <li><Link to="/add-recipe">Share a Recipe</Link></li>
              <li><Link to="/favorites">Saved Favorites</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Account</h4>
            <ul className="footer-links">
              <li><Link to="/profile">My Profile</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/login">Sign In</Link></li>
              <li><Link to="/register">Create Account</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">API Status</h4>
            <div className="footer-status">
              <strong>
                {backendConnected ? '● Connected to Backend' : '● Local Preview Mode'}
              </strong>
              {backendConnected
                ? 'Synced live with Express & MongoDB (/recipes).'
                : 'Start your Node backend on port 3000 to sync live MongoDB recipes.'}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 FlavorCraft Recipe Blog. All rights reserved.</span>
          <span>Crafted for Express + MongoDB Recipe API</span>
        </div>
      </div>
    </footer>
  );
}
