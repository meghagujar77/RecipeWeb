import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import { CATEGORIES, PRESET_IMAGES } from '../data/sampleRecipes';
import foodRecipeFallback from '../assets/foodRecipe.png';
import { IconArrowLeft, IconPlus, IconTrash, IconClock, IconList } from '../components/Icons';
import './RecipeForm.css';

export default function RecipeForm({ mode = 'create' }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addRecipe, updateRecipe, getRecipeById } = useRecipes();
  const isEdit = mode === 'edit';

  const [title, setTitle] = useState('');
  const [time, setTime] = useState('30 min');
  const [category, setCategory] = useState('Dinner');
  const [coverImg, setCoverImg] = useState(PRESET_IMAGES[0].url);
  const [ingredients, setIngredients] = useState(['', '']);
  const [instructions, setInstructions] = useState('');
  const [loadedId, setLoadedId] = useState(isEdit ? null : 'new');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const loading = isEdit && loadedId !== id;

  useEffect(() => {
    if (!isEdit || !id) return;
    let active = true;
    getRecipeById(id).then((recipe) => {
      if (!active) return;
      if (!recipe) {
        setError('Could not find this recipe to edit.');
        setLoadedId(id);
        return;
      }
      setTitle(recipe.title || '');
      setTime(recipe.Time || '30 min');
      setCategory(recipe.category || 'Dinner');
      setCoverImg(recipe.Coverimg || PRESET_IMAGES[0].url);
      setIngredients(recipe.Ingredients?.length ? recipe.Ingredients : ['']);
      setInstructions(recipe.Instructions || '');
      setLoadedId(id);
    });
    return () => {
      active = false;
    };
  }, [isEdit, id, getRecipeById]);

  const handleIngredientChange = (idx, value) => {
    setIngredients((prev) => prev.map((item, i) => (i === idx ? value : item)));
  };

  const addIngredientRow = () => {
    setIngredients((prev) => [...prev, '']);
  };

  const removeIngredientRow = (idx) => {
    if (ingredients.length <= 1) return;
    setIngredients((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const cleanIngredients = ingredients.map((item) => item.trim()).filter(Boolean);

    if (!title.trim()) {
      setError('Please enter a recipe title.');
      return;
    }
    if (cleanIngredients.length === 0) {
      setError('Please add at least one ingredient.');
      return;
    }
    if (!instructions.trim()) {
      setError('Please write the cooking instructions.');
      return;
    }

    setSubmitting(true);
    const payload = {
      title: title.trim(),
      Time: time.trim() || '30 min',
      category,
      Coverimg: coverImg.trim() || PRESET_IMAGES[0].url,
      Ingredients: cleanIngredients,
      Instructions: instructions.trim(),
    };

    const result = isEdit ? await updateRecipe(id, payload) : await addRecipe(payload);
    setSubmitting(false);

    if (result.ok && result.recipe?._id) {
      navigate(`/recipes/${result.recipe._id}`);
    } else if (result.ok) {
      navigate('/recipes');
    }
  };

  if (loading) {
    return (
      <div className="page-loader">
        <div className="spinner" />
        <span>Loading recipe editor...</span>
      </div>
    );
  }

  const validIngredientCount = ingredients.filter((i) => i.trim()).length;

  return (
    <div>
      <section className="page-header-band">
        <div className="container">
          <Link to={isEdit ? `/recipes/${id}` : '/recipes'} className="detail-back" style={{ marginBottom: 12 }}>
            <IconArrowLeft size={16} />
            {isEdit ? 'Back to Recipe' : 'Back to Recipes'}
          </Link>
          <h1>{isEdit ? 'Edit Recipe' : 'Share a New Recipe'}</h1>
          <p>
            Fill out the exact fields expected by your Express &amp; MongoDB backend (<code>title</code>,{' '}
            <code>Ingredients</code>, <code>Instructions</code>, <code>Time</code>, and <code>Coverimg</code>).
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="recipe-form-layout">
            <form className="form-card" onSubmit={handleSubmit} noValidate>
              {error && (
                <div className="alert alert-error" role="alert">
                  <span>{error}</span>
                </div>
              )}

              <div className="form-group">
                <label htmlFor="recipe-title" className="form-label">
                  Recipe Title *
                </label>
                <input
                  id="recipe-title"
                  type="text"
                  className="form-input"
                  placeholder="e.g. Spicy Garlic Butter Shrimp Pasta"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="recipe-time" className="form-label">
                    Cooking Time
                  </label>
                  <input
                    id="recipe-time"
                    type="text"
                    className="form-input"
                    placeholder="e.g. 25 min"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="recipe-category" className="form-label">
                    Category
                  </label>
                  <select
                    id="recipe-category"
                    className="form-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {CATEGORIES.filter((c) => c.name !== 'All').map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Ingredients * (saved as string array)</label>
                <div className="ingredient-rows">
                  {ingredients.map((item, idx) => (
                    <div key={idx} className="ingredient-row">
                      <input
                        type="text"
                        className="form-input"
                        placeholder={`Ingredient ${idx + 1} (e.g. 2 cups basmati rice)`}
                        value={item}
                        onChange={(e) => handleIngredientChange(idx, e.target.value)}
                      />
                      <button
                        type="button"
                        className="ingredient-remove-btn"
                        aria-label={`Remove ingredient ${idx + 1}`}
                        disabled={ingredients.length <= 1}
                        onClick={() => removeIngredientRow(idx)}
                      >
                        <IconTrash size={16} />
                      </button>
                    </div>
                  ))}
                </div>
                <div>
                  <button
                    type="button"
                    className="btn btn-soft btn-sm"
                    style={{ marginTop: 8 }}
                    onClick={addIngredientRow}
                  >
                    <IconPlus size={15} />
                    Add Another Ingredient
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="recipe-instructions" className="form-label">
                  Cooking Instructions *
                </label>
                <textarea
                  id="recipe-instructions"
                  className="form-textarea"
                  rows={7}
                  placeholder={`Step 1: Prepare all ingredients and heat olive oil in a large pan.\n\nStep 2: Cook aromatics until fragrant and golden...`}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  required
                />
                <span className="form-hint">
                  Tip: Separate each step with a blank line so it displays cleanly as numbered cards.
                </span>
              </div>

              <div className="form-group">
                <label htmlFor="recipe-cover" className="form-label">
                  Cover Image URL (or pick a dish photo below)
                </label>
                <input
                  id="recipe-cover"
                  type="text"
                  className="form-input"
                  placeholder="https://example.com/my-dish.jpg"
                  value={coverImg}
                  onChange={(e) => setCoverImg(e.target.value)}
                />
                <div className="preset-gallery" aria-label="Preset recipe cover images">
                  {PRESET_IMAGES.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      className={`preset-thumb ${coverImg === preset.url ? 'selected' : ''}`}
                      onClick={() => setCoverImg(preset.url)}
                      title={preset.label}
                    >
                      <img src={preset.url} alt={preset.label} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-actions">
                <Link to={isEdit ? `/recipes/${id}` : '/recipes'} className="btn btn-outline">
                  Cancel
                </Link>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting
                    ? isEdit
                      ? 'Saving Changes...'
                      : 'Publishing...'
                    : isEdit
                      ? 'Save Changes'
                      : 'Publish Recipe'}
                </button>
              </div>
            </form>

            <aside className="preview-card" aria-label="Live recipe card preview">
              <div className="preview-header">Live Card Preview</div>
              <div className="preview-media">
                <img
                  src={coverImg || foodRecipeFallback}
                  alt="Preview"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = foodRecipeFallback;
                  }}
                />
              </div>
              <div className="preview-body">
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                  <span className="badge badge-primary">{category}</span>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <IconClock size={14} /> {time || '30 min'}
                  </span>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <IconList size={14} /> {validIngredientCount} items
                  </span>
                </div>
                <h3>{title.trim() || 'Your Delicious Recipe Title'}</h3>
                <p>
                  {instructions.trim()
                    ? instructions.trim().slice(0, 120) + (instructions.trim().length > 120 ? '...' : '')
                    : 'Your step-by-step cooking instructions preview will appear here as you type.'}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
