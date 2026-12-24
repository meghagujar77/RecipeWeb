import { useState, useMemo, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import foodRecipeFallback from '../assets/foodRecipe.png';
import { IconSearch, IconClose, IconClock, IconArrowRight } from './Icons';
import './SearchBar.css';

export default function SearchBar({
  variant = 'navbar',
  placeholder = 'Search recipes or ingredients...',
  onNavigate,
}) {
  const { recipes } = useRecipes();
  const navigate = useNavigate();
  const wrapperRef = useRef(null);

  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return recipes
      .filter((r) => {
        const titleMatch = r.title.toLowerCase().includes(q);
        const catMatch = (r.category || '').toLowerCase().includes(q);
        const ingMatch = (r.Ingredients || []).some((ing) => ing.toLowerCase().includes(q));
        return titleMatch || catMatch || ingMatch;
      })
      .slice(0, 5);
  }, [recipes, query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    setOpen(false);
    if (onNavigate) onNavigate();
    if (trimmed) {
      navigate(`/recipes?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/recipes');
    }
  };

  const handleSelectRecipe = () => {
    setOpen(false);
    setQuery('');
    if (onNavigate) onNavigate();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  const showDropdown = open && query.trim().length > 0;
  const isHero = variant === 'hero';

  return (
    <div
      ref={wrapperRef}
      className={`global-search ${isHero ? 'global-search--hero' : ''}`}
    >
      <form className="global-search-form" onSubmit={handleSubmit} role="search">
        <span className="global-search-icon" aria-hidden="true">
          <IconSearch size={isHero ? 19 : 16} />
        </span>

        <input
          type="search"
          className="global-search-input"
          placeholder={placeholder}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          aria-label="Search recipes or ingredients"
        />

        {query && (
          <button
            type="button"
            className="global-search-clear"
            aria-label="Clear search"
            onClick={() => {
              setQuery('');
              setOpen(false);
            }}
          >
            <IconClose size={14} />
          </button>
        )}

        {isHero && (
          <button type="submit" className="global-search-submit">
            Search
          </button>
        )}
      </form>

      {showDropdown && (
        <div className="global-search-dropdown" role="listbox" aria-label="Search suggestions">
          {matches.length === 0 ? (
            <div className="search-result-empty">
              No recipes match &ldquo;{query.trim()}&rdquo;
            </div>
          ) : (
            <>
              {matches.map((recipe) => (
                <Link
                  key={recipe._id}
                  to={`/recipes/${recipe._id}`}
                  className="search-result-item"
                  onClick={handleSelectRecipe}
                >
                  <img
                    src={recipe.Coverimg || foodRecipeFallback}
                    alt={recipe.title}
                    className="search-result-thumb"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = foodRecipeFallback;
                    }}
                  />
                  <div className="search-result-info">
                    <div className="search-result-title">{recipe.title}</div>
                    <div className="search-result-meta">
                      <span>{recipe.category || 'Recipe'}</span>
                      <span>•</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                        <IconClock size={12} />
                        {recipe.Time || '30 min'}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
              <button type="button" className="search-result-footer" onClick={handleSubmit}>
                See all results for &ldquo;{query.trim()}&rdquo;
                <IconArrowRight size={14} />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
