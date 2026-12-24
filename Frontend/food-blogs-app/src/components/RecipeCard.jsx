import { Link } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import foodRecipeFallback from '../assets/foodRecipe.png';
import { IconClock, IconHeart, IconList, IconArrowRight } from './Icons';
import './RecipeCard.css';

export default function RecipeCard({ recipe }) {
  const { isFavorite, toggleFavorite } = useRecipes();
  const fav = isFavorite(recipe._id);
  const coverSrc = recipe.Coverimg || foodRecipeFallback;
  const excerpt = (recipe.Instructions || '').replace(/Step \d+:\s*/gi, '').replace(/\n+/g, ' ');

  return (
    <article className="recipe-card fade-up">
      <div className="recipe-card-media">
        <Link to={`/recipes/${recipe._id}`} aria-label={`View ${recipe.title}`}>
          <img
            src={coverSrc}
            alt={recipe.title}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = foodRecipeFallback;
            }}
          />
        </Link>
        {recipe.category && <span className="recipe-card-category">{recipe.category}</span>}
        <button
          type="button"
          className={`recipe-card-fav ${fav ? 'active' : ''}`}
          aria-label={fav ? 'Remove from favorites' : 'Save to favorites'}
          onClick={() => toggleFavorite(recipe._id)}
        >
          <IconHeart size={17} filled={fav} />
        </button>
      </div>

      <div className="recipe-card-body">
        <div className="recipe-card-meta">
          <span>
            <IconClock size={14} />
            {recipe.Time || '30 min'}
          </span>
          <span>
            <IconList size={14} />
            {recipe.Ingredients?.length || 0} ingredients
          </span>
        </div>

        <Link to={`/recipes/${recipe._id}`} className="recipe-card-title">
          {recipe.title}
        </Link>

        <p className="recipe-card-excerpt">{excerpt}</p>

        <div className="recipe-card-footer">
          <span className="recipe-card-author">By {recipe.author || 'FlavorCraft'}</span>
          <Link to={`/recipes/${recipe._id}`} className="recipe-card-link">
            View Recipe
            <IconArrowRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}
