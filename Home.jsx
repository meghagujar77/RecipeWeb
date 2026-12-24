import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useRecipes } from '../context/RecipeContext';
import RecipeCard from '../components/RecipeCard';
import SearchBar from '../components/SearchBar';
import foodRecipe from '../assets/foodRecipe.png';
import butterChickenImg from '../assets/recipe-butter-chicken.jpg';
import pastaImg from '../assets/recipe-pasta.jpg';
import tacosImg from '../assets/recipe-tacos.jpg';
import pancakesImg from '../assets/recipe-pancakes.jpg';
import ramenImg from '../assets/recipe-ramen.jpg';
import { IconArrowRight, IconPlus, IconSparkles, IconClock, IconHeart } from '../components/Icons';
import './Home.css';

const CATEGORY_CARDS = [
  { name: 'Breakfast', subtitle: 'Sweet & savory starts', img: pancakesImg },
  { name: 'Dinner', subtitle: 'Weeknight favorites', img: pastaImg },
  { name: 'Comfort Food', subtitle: 'Rich & cozy bowls', img: butterChickenImg },
  { name: 'Healthy', subtitle: 'Crisp & vibrant bowls', img: tacosImg },
  { name: 'Popular', subtitle: 'Cozy noodle favorites', img: ramenImg },
];

export default function Home() {
  const { user } = useAuth();
  const { recipes, loading, favorites, backendConnected, syncMessage } = useRecipes();
  const featured = recipes.slice(0, 6);

  return (
    <div>
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="home-hero-content fade-up">
            <span className="home-hero-badge">
              <IconSparkles size={14} />
              Welcome back, {user ? user.name.split(' ')[0] : 'Chef'}!
            </span>

            <h1>
              Good Food, <em>Freshly</em> Shared From Your Kitchen
            </h1>

            <p className="home-hero-text">
              Explore comforting curries, quick weeknight pastas, bright salads, and fluffy breakfasts. Save the dishes you love and publish your own recipes straight to the FlavorCraft collection.
            </p>

            <SearchBar
              variant="hero"
              placeholder="Search dishes or ingredients (e.g. biryani, garlic, pasta)..."
            />

            <div className="home-hero-actions">
              <Link to="/add-recipe" className="btn btn-primary btn-lg">
                <IconPlus size={18} />
                Share your Recipe
              </Link>
              <Link to="/recipes" className="btn btn-outline btn-lg">
                Explore All Recipes
                <IconArrowRight size={18} />
              </Link>
            </div>

            <div className="home-hero-stats">
              <div className="hero-stat">
                <strong>{recipes.length}</strong>
                <span>Recipes Ready</span>
              </div>
              <div className="hero-stat">
                <strong>{favorites.length}</strong>
                <span>Your Favorites</span>
              </div>

            </div>
          </div>

          <div className="home-hero-visual fade-up">
            <div className="hero-plate-ring">
              <img src={foodRecipe} alt="Colorful vegetable saffron biryani bowl" className="hero-plate-img" />
            </div>

            <div className="hero-float-card hero-float-top">
              <div className="hero-float-icon">
                <IconClock size={18} />
              </div>
              <div>
                <strong>20–45 min</strong>
                <span>Everyday cook times</span>
              </div>
            </div>

            <div className="hero-float-card hero-float-bottom">
              <div className="hero-float-icon" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}>
                <IconHeart size={18} filled />
              </div>
              <div>
                <strong>Saved &amp; Ready</strong>
                <span>One-click favorites</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-wave" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 160" preserveAspectRatio="none">
            <path
              fill="#d4f6e8"
              d="M0,48L48,64C96,80,192,112,288,117.3C384,123,480,101,576,80C672,59,768,37,864,48C960,59,1056,101,1152,112C1248,123,1344,101,1392,90.7L1440,80L1440,160L0,160Z"
            />
          </svg>
        </div>
      </section>

      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Browse by mood</span>
              <h2 className="section-title">Popular Kitchen Categories</h2>
            </div>
            <Link to="/recipes" className="btn btn-outline btn-sm">
              See all
              <IconArrowRight size={15} />
            </Link>
          </div>

          <div className="category-strip">
            {CATEGORY_CARDS.map((cat) => (
              <Link
                key={cat.name}
                to={`/recipes?category=${encodeURIComponent(cat.name)}`}
                className="category-tile"
              >
                <img src={cat.img} alt={cat.name} loading="lazy" />
                <div className="category-tile-body">
                  <strong>{cat.name}</strong>
                  <span>{cat.subtitle}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          {!backendConnected && syncMessage && (
            <div className="alert alert-info" style={{ marginBottom: 26 }}>
              <span>{syncMessage}</span>
            </div>
          )}

          <div className="section-header">
            <div>
              <span className="section-eyebrow">Handpicked dishes</span>
              <h2 className="section-title">Featured Recipes</h2>
              <p className="section-subtitle">
                Fresh ideas loaded directly from your MongoDB backend or our curated starter collection.
              </p>
            </div>
            <Link to="/recipes" className="btn btn-primary btn-sm">
              Browse Library
              <IconArrowRight size={15} />
            </Link>
          </div>

          {loading ? (
            <div className="page-loader">
              <div className="spinner" />
              <span>Loading delicious recipes...</span>
            </div>
          ) : featured.length === 0 ? (
            <div className="empty-state">
              <h3>No recipes yet</h3>
              <p>Be the first to publish a delicious homemade recipe to your database.</p>
              <Link to="/add-recipe" className="btn btn-primary">
                <IconPlus size={16} />
                Add First Recipe
              </Link>
            </div>
          ) : (
            <div className="recipe-grid">
              {featured.map((recipe) => (
                <RecipeCard key={recipe._id} recipe={recipe} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="home-cta-section">
        <div className="container">
          <div className="home-cta-card">
            <div>
              <span className="section-eyebrow" style={{ color: '#9de9c7' }}>
                Join the table
              </span>
              <h2>Have a signature dish everyone asks for?</h2>
              <p>
                Add ingredients, cooking time, step-by-step instructions, and a cover photo in under a minute. Every recipe supports editing and deletion anytime.
              </p>
              <Link to="/add-recipe" className="btn btn-accent btn-lg">
                <IconPlus size={18} />
                Create New Recipe
              </Link>
            </div>
            <img src={butterChickenImg} alt="Creamy butter chicken with garlic naan" className="home-cta-img" />
          </div>
        </div>
      </section>
    </div>
  );
}
