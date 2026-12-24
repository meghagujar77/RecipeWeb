import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import RecipeCard from '../components/RecipeCard';
import { IconHeart, IconArrowRight } from '../components/Icons';

export default function Favorites() {
  const { recipes, favorites, loading } = useRecipes();

  const favoriteRecipes = useMemo(
    () => recipes.filter((r) => favorites.includes(r._id)),
    [recipes, favorites]
  );

  return (
    <div>
      <section className="page-header-band">
        <div className="container">
          <span className="badge badge-accent">
            <IconHeart size={13} filled />
            Personal Collection
          </span>
          <h1>Saved Favorites</h1>
          <p>All the recipes you&apos;ve hearted for quick weeknight inspiration and weekend cooking.</p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          {loading ? (
            <div className="page-loader">
              <div className="spinner" />
              <span>Loading your favorites...</span>
            </div>
          ) : favoriteRecipes.length === 0 ? (
            <div className="empty-state">
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: '50%',
                  background: 'var(--accent-soft)',
                  color: 'var(--accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <IconHeart size={26} />
              </div>
              <h3>No favorite recipes yet</h3>
              <p>Tap the heart icon on any dish to bookmark it here for easy access later.</p>
              <Link to="/recipes" className="btn btn-primary">
                Explore Recipes
                <IconArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div className="recipe-grid">
              {favoriteRecipes.map((recipe) => (
                <RecipeCard key={recipe._id} recipe={recipe} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
