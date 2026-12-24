import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import { CATEGORIES } from '../data/sampleRecipes';
import RecipeCard from '../components/RecipeCard';
import { IconSearch, IconPlus } from '../components/Icons';
import './Recipes.css';

export default function Recipes() {
  const { recipes, loading, backendConnected, syncMessage, fetchRecipes } = useRecipes();
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || 'All';
  const query = searchParams.get('q') || '';

  const [sortBy, setSortBy] = useState('newest');

  const setQuery = (value) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set('q', value);
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const handleCategoryClick = (catName) => {
    const next = new URLSearchParams(searchParams);
    if (catName === 'All') {
      next.delete('category');
    } else {
      next.set('category', catName);
    }
    setSearchParams(next, { replace: true });
  };

  const clearFilters = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('q');
    next.delete('category');
    setSearchParams(next, { replace: true });
  };

  const filteredRecipes = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = [...recipes];

    if (category !== 'All') {
      list = list.filter((r) => (r.category || '').toLowerCase() === category.toLowerCase());
    }

    if (q) {
      list = list.filter((r) => {
        const titleMatch = r.title.toLowerCase().includes(q);
        const ingMatch = (r.Ingredients || []).some((ing) => ing.toLowerCase().includes(q));
        const instMatch = (r.Instructions || '').toLowerCase().includes(q);
        return titleMatch || ingMatch || instMatch;
      });
    }

    if (sortBy === 'newest') {
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === 'title') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'quickest') {
      const parseMin = (str) => parseInt(String(str || '99').replace(/[^\d]/g, ''), 10) || 99;
      list.sort((a, b) => parseMin(a.Time) - parseMin(b.Time));
    }

    return list;
  }, [recipes, category, query, sortBy]);

  return (
    <div>
      <section className="page-header-band">
        <div className="container header-row">
          <div>
            <span className={`status-pill ${backendConnected ? 'online' : 'demo'}`}>
              <span className="status-pill-dot" />
              {backendConnected ? 'Live MongoDB API' : 'Local Preview Mode'}
            </span>
            <h1>All Recipes</h1>
            <p>Search by dish name or ingredient, filter by mood, and discover something wonderful to cook tonight.</p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={fetchRecipes}>
              Refresh
            </button>
            <Link to="/add-recipe" className="btn btn-primary btn-sm">
              <IconPlus size={16} />
              Add Recipe
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          {!backendConnected && syncMessage && (
            <div className="alert alert-info" style={{ marginBottom: 24 }}>
              <span>{syncMessage}</span>
            </div>
          )}

          <div className="recipes-toolbar">
            <div className="search-box">
              <span className="search-box-icon">
                <IconSearch size={18} />
              </span>
              <input
                type="search"
                className="form-input"
                placeholder="Search recipes or ingredients (e.g. garlic, pasta, egg)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search recipes"
              />
            </div>

            <div className="toolbar-right">
              <select
                className="form-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort recipes"
                style={{ width: 'auto', minWidth: 165, borderRadius: '999px' }}
              >
                <option value="newest">Sort: Newest</option>
                <option value="quickest">Sort: Quickest</option>
                <option value="title">Sort: A – Z</option>
              </select>
            </div>
          </div>

          <div className="filter-chips" role="tablist" aria-label="Filter by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                type="button"
                role="tab"
                aria-selected={category === cat.name}
                className={`filter-chip ${category === cat.name ? 'active' : ''}`}
                onClick={() => handleCategoryClick(cat.name)}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <p className="results-count">
            Showing {filteredRecipes.length} {filteredRecipes.length === 1 ? 'recipe' : 'recipes'}
            {category !== 'All' ? ` in ${category}` : ''}
            {query ? ` matching “${query}”` : ''}
          </p>

          {loading ? (
            <div className="page-loader">
              <div className="spinner" />
              <span>Fetching recipes...</span>
            </div>
          ) : filteredRecipes.length === 0 ? (
            <div className="empty-state">
              <h3>No matching recipes found</h3>
              <p>Try clearing your search or add a brand new recipe with your favorite ingredients.</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={clearFilters}
                >
                  Clear Filters
                </button>
                <Link to="/add-recipe" className="btn btn-primary btn-sm">
                  <IconPlus size={15} />
                  Add Recipe
                </Link>
              </div>
            </div>
          ) : (
            <div className="recipe-grid">
              {filteredRecipes.map((recipe) => (
                <RecipeCard key={recipe._id} recipe={recipe} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
