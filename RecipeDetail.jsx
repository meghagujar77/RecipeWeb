import { useEffect, useState, useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import ConfirmModal from '../components/ConfirmModal';
import RecipeCard from '../components/RecipeCard';
import foodRecipeFallback from '../assets/foodRecipe.png';
import {
  IconArrowLeft,
  IconClock,
  IconHeart,
  IconEdit,
  IconTrash,
  IconCheck,
  IconList,
  IconUser,
} from '../components/Icons';
import './RecipeDetail.css';

export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { recipes, getRecipeById, deleteRecipe, isFavorite, toggleFavorite } = useRecipes();

  const [recipe, setRecipe] = useState(null);
  const [loadedId, setLoadedId] = useState(null);
  const [checkedMap, setCheckedMap] = useState({});
  const [confirmOpen, setConfirmOpen] = useState(false);

  const loading = loadedId !== id;
  const checkedItems = useMemo(() => checkedMap[id] || {}, [checkedMap, id]);

  useEffect(() => {
    let active = true;
    getRecipeById(id).then((data) => {
      if (active) {
        setRecipe(data);
        setLoadedId(id);
      }
    });
    return () => {
      active = false;
    };
  }, [id, getRecipeById]);

  const instructionSteps = useMemo(() => {
    if (!recipe?.Instructions) return [];
    const blocks = recipe.Instructions.split(/\n+/)
      .map((line) => line.replace(/^Step\s*\d+\s*[:.-]\s*/i, '').trim())
      .filter(Boolean);
    return blocks.length > 0 ? blocks : [recipe.Instructions.trim()];
  }, [recipe]);

  const related = useMemo(() => {
    if (!recipe) return [];
    return recipes.filter((r) => r._id !== recipe._id).slice(0, 3);
  }, [recipes, recipe]);

  const toggleIngredient = (idx) => {
    setCheckedMap((prev) => ({
      ...prev,
      [id]: { ...(prev[id] || {}), [idx]: !(prev[id]?.[idx]) },
    }));
  };

  const handleDelete = async () => {
    setConfirmOpen(false);
    const res = await deleteRecipe(recipe._id);
    if (res.ok) {
      navigate('/recipes');
    }
  };

  if (loading) {
    return (
      <div className="page-loader">
        <div className="spinner" />
        <span>Loading recipe details...</span>
      </div>
    );
  }

  if (!recipe) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="empty-state">
            <h3>Recipe not found</h3>
            <p>This recipe may have been removed or the link may be outdated.</p>
            <Link to="/recipes" className="btn btn-primary">
              <IconArrowLeft size={16} />
              Back to Recipes
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const fav = isFavorite(recipe._id);
  const coverSrc = recipe.Coverimg || foodRecipeFallback;
  const checkedCount = Object.values(checkedItems).filter(Boolean).length;

  return (
    <section className="page-section">
      <div className="container fade-up">
        <Link to="/recipes" className="detail-back">
          <IconArrowLeft size={17} />
          Back to all recipes
        </Link>

        <div className="detail-hero">
          <div className="detail-hero-media">
            <img
              src={coverSrc}
              alt={recipe.title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = foodRecipeFallback;
              }}
            />
          </div>

          <div className="detail-hero-content">
            <div className="detail-badges">
              {recipe.category && <span className="badge badge-primary">{recipe.category}</span>}
              <span className="badge badge-accent">
                <IconClock size={13} />
                {recipe.Time || '30 min'}
              </span>
            </div>

            <h1 className="detail-title">{recipe.title}</h1>

            <div className="detail-meta">
              <span>
                <IconUser size={16} />
                {recipe.author || 'FlavorCraft Kitchen'}
              </span>
              <span>
                <IconList size={16} />
                {recipe.Ingredients?.length || 0} ingredients
              </span>
            </div>

            <div className="detail-actions">
              <button
                type="button"
                className={`btn ${fav ? 'btn-accent' : 'btn-outline'}`}
                onClick={() => toggleFavorite(recipe._id)}
              >
                <IconHeart size={17} filled={fav} />
                {fav ? 'Saved in Favorites' : 'Save Recipe'}
              </button>
              <Link to={`/edit-recipe/${recipe._id}`} className="btn btn-soft">
                <IconEdit size={16} />
                Edit
              </Link>
              <button
                type="button"
                className="btn btn-danger-outline"
                onClick={() => setConfirmOpen(true)}
              >
                <IconTrash size={16} />
                Delete
              </button>
            </div>
          </div>
        </div>

        <div className="detail-body">
          <div className="detail-panel">
            <h2>Ingredients</h2>
            <p className="detail-panel-sub">
              Tap items to check them off ({checkedCount}/{recipe.Ingredients?.length || 0})
            </p>

            <ul className="ingredients-list">
              {(recipe.Ingredients || []).map((item, idx) => {
                const isChecked = Boolean(checkedItems[idx]);
                return (
                  <li
                    key={`${idx}-${item}`}
                    className={`ingredient-item ${isChecked ? 'checked' : ''}`}
                    onClick={() => toggleIngredient(idx)}
                    role="checkbox"
                    aria-checked={isChecked}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === ' ' || e.key === 'Enter') {
                        e.preventDefault();
                        toggleIngredient(idx);
                      }
                    }}
                  >
                    <span className="ingredient-checkbox">
                      {isChecked && <IconCheck size={13} />}
                    </span>
                    <span>{item}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="detail-panel">
            <h2>Instructions</h2>
            <p className="detail-panel-sub">
              Follow these {instructionSteps.length} simple steps for the best result.
            </p>

            <div className="steps-list">
              {instructionSteps.map((step, idx) => (
                <div key={idx} className="step-card">
                  <div className="step-number">{idx + 1}</div>
                  <p className="step-text">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="related-section">
            <div className="section-header">
              <div>
                <span className="section-eyebrow">Keep cooking</span>
                <h2 className="section-title">More Dishes You&apos;ll Love</h2>
              </div>
              <Link to="/recipes" className="btn btn-outline btn-sm">
                View All
              </Link>
            </div>
            <div className="recipe-grid">
              {related.map((item) => (
                <RecipeCard key={item._id} recipe={item} />
              ))}
            </div>
          </div>
        )}
      </div>

      <ConfirmModal
        open={confirmOpen}
        title="Delete this recipe?"
        message={`Are you sure you want to delete "${recipe.title}"? This action cannot be undone.`}
        confirmLabel="Yes, Delete"
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </section>
  );
}
