// API Service mapped to the Express + MongoDB backend (/recipes)
// Uses Vite dev proxy (/api -> http://localhost:3000) to avoid CORS issues.
// Set VITE_API_URL in .env to point to a deployed backend URL when deploying.

const API_BASE = import.meta.env.VITE_API_URL || '/api';

/**
 * Normalize a recipe document coming from MongoDB/backend so the UI works
 * regardless of singular/plural naming (Ingredients vs Ingredient, Instructions vs Instruction).
 */
export function normalizeRecipe(raw) {
  if (!raw) return null;

  const ingredients = Array.isArray(raw.Ingredients)
    ? raw.Ingredients
    : Array.isArray(raw.Ingredient)
      ? raw.Ingredient
      : typeof raw.Ingredients === 'string'
        ? raw.Ingredients.split(',').map((s) => s.trim()).filter(Boolean)
        : typeof raw.Ingredient === 'string'
          ? raw.Ingredient.split(',').map((s) => s.trim()).filter(Boolean)
          : [];

  return {
    _id: raw._id || raw.id,
    title: raw.title || 'Untitled Recipe',
    Ingredients: ingredients,
    Instructions: raw.Instructions || raw.Instruction || '',
    Time: raw.Time || '30 min',
    Coverimg: raw.Coverimg || '',
    category: raw.category || inferCategory(raw.title || ''),
    author: raw.author || 'FlavorCraft Kitchen',
    createdAt: raw.createdAt || new Date().toISOString(),
    updatedAt: raw.updatedAt || raw.createdAt || new Date().toISOString(),
  };
}

function inferCategory(title) {
  const t = title.toLowerCase();
  if (t.includes('pancake') || t.includes('waffle') || t.includes('breakfast') || t.includes('egg')) {
    return 'Breakfast';
  }
  if (t.includes('salad') || t.includes('quinoa') || t.includes('bowl')) {
    return 'Healthy';
  }
  if (t.includes('ramen') || t.includes('soup') || t.includes('curry') || t.includes('biryani')) {
    return 'Comfort Food';
  }
  if (t.includes('taco') || t.includes('pasta') || t.includes('fettuccine')) {
    return 'Dinner';
  }
  return 'Popular';
}

/**
 * Build payload compatible with both the Mongoose schema (`Ingredients`, `Instructions`)
 * and the current backend controller (`Ingredient`, `Instruction`).
 */
function buildBackendPayload(recipe) {
  const cleanIngredients = (recipe.Ingredients || [])
    .map((item) => item.trim())
    .filter(Boolean);

  return {
    title: recipe.title.trim(),
    Ingredients: cleanIngredients,
    Ingredient: cleanIngredients,
    Instructions: recipe.Instructions.trim(),
    Instruction: recipe.Instructions.trim(),
    Time: (recipe.Time || '').trim() || '30 min',
    Coverimg: (recipe.Coverimg || '').trim(),
  };
}

async function request(path, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(`${API_BASE}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
      signal: controller.signal,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const errorMessage = data.message || data.error || `Request failed (${response.status})`;
      throw new Error(errorMessage);
    }

    return data;
  } finally {
    clearTimeout(timeout);
  }
}

export const recipeApi = {
  async getAll() {
    const data = await request('/recipes');
    const list = Array.isArray(data) ? data : data.recipes || [];
    return list.map(normalizeRecipe);
  },

  async getById(id) {
    const data = await request(`/recipes/${id}`);
    const recipe = data.recipe || data.recipes || data;
    return normalizeRecipe(recipe);
  },

  async create(recipe) {
    const data = await request('/recipes', {
      method: 'POST',
      body: JSON.stringify(buildBackendPayload(recipe)),
    });
    const created = data.recipe || data.recipes || data;
    return normalizeRecipe(created);
  },

  async update(id, recipe) {
    const data = await request(`/recipes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(buildBackendPayload(recipe)),
    });
    const updated = data.recipes || data.recipe || data;
    return normalizeRecipe(updated);
  },

  async remove(id) {
    return request(`/recipes/${id}`, {
      method: 'DELETE',
    });
  },
};
