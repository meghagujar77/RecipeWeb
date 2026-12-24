/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { recipeApi, normalizeRecipe } from '../services/api';
import { SAMPLE_RECIPES } from '../data/sampleRecipes';
import { useAuth } from './AuthContext';

const LOCAL_RECIPES_KEY = 'flavorcraft_local_recipes';
const FAVORITES_MAP_KEY = 'flavorcraft_favorites_map';

function loadLocalRecipes() {
  try {
    const raw = localStorage.getItem(LOCAL_RECIPES_KEY);
    if (!raw) return SAMPLE_RECIPES.map(normalizeRecipe);
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed.map(normalizeRecipe)
      : SAMPLE_RECIPES.map(normalizeRecipe);
  } catch {
    return SAMPLE_RECIPES.map(normalizeRecipe);
  }
}

function loadFavoritesMap() {
  try {
    const raw = localStorage.getItem(FAVORITES_MAP_KEY);
    if (!raw) {
      return { 'demo-user-1': ['sample-biryani-01', 'sample-pasta-03'] };
    }
    return JSON.parse(raw) || {};
  } catch {
    return {};
  }
}

const RecipeContext = createContext(null);

export function RecipeProvider({ children }) {
  const { user } = useAuth();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [backendConnected, setBackendConnected] = useState(false);
  const [syncMessage, setSyncMessage] = useState('');
  const [toast, setToast] = useState(null);
  const [favoritesMap, setFavoritesMap] = useState(loadFavoritesMap);

  const userKey = user?.id || 'guest';
  const favorites = useMemo(() => favoritesMap[userKey] || [], [favoritesMap, userKey]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((curr) => (curr && curr.message === message ? null : curr));
    }, 3400);
  }, []);

  const fetchRecipes = useCallback(async () => {
    setLoading(true);
    try {
      const data = await recipeApi.getAll();
      setBackendConnected(true);
      setSyncMessage('');
      setRecipes(data.length > 0 ? data : []);
    } catch {
      setBackendConnected(false);
      setSyncMessage(
        'Backend server (localhost:3000) is offline — showing curated local recipes. Changes save locally until connected.'
      );
      setRecipes(loadLocalRecipes());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    recipeApi
      .getAll()
      .then((data) => {
        if (!active) return;
        setBackendConnected(true);
        setSyncMessage('');
        setRecipes(data.length > 0 ? data : []);
      })
      .catch(() => {
        if (!active) return;
        setBackendConnected(false);
        setSyncMessage(
          'Backend server (localhost:3000) is offline — showing curated local recipes. Changes save locally until connected.'
        );
        setRecipes(loadLocalRecipes());
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const saveLocal = (list) => {
    setRecipes(list);
    localStorage.setItem(LOCAL_RECIPES_KEY, JSON.stringify(list));
  };

  const getRecipeById = useCallback(
    async (id) => {
      const found = recipes.find((r) => r._id === id);
      if (backendConnected && !id.startsWith('sample-') && !id.startsWith('local-')) {
        try {
          return await recipeApi.getById(id);
        } catch {
          return found || null;
        }
      }
      return found || null;
    },
    [recipes, backendConnected]
  );

  const addRecipe = async (recipeData) => {
    const payload = {
      ...recipeData,
      author: user?.name || 'FlavorCraft Chef',
    };

    if (backendConnected) {
      try {
        const created = await recipeApi.create(payload);
        const enriched = {
          ...created,
          category: recipeData.category || created.category,
          author: payload.author,
        };
        setRecipes((prev) => [enriched, ...prev]);
        showToast('Recipe published to database!', 'success');
        return { ok: true, recipe: enriched };
      } catch (err) {
        showToast(`Backend save failed (${err.message}). Saved locally.`, 'error');
      }
    }

    const localRecipe = normalizeRecipe({
      ...payload,
      _id: `local-${Date.now()}`,
      createdAt: new Date().toISOString(),
    });
    saveLocal([localRecipe, ...recipes]);
    showToast('Recipe added locally!', 'success');
    return { ok: true, recipe: localRecipe };
  };

  const updateRecipe = async (id, recipeData) => {
    if (backendConnected && !id.startsWith('sample-') && !id.startsWith('local-')) {
      try {
        const updated = await recipeApi.update(id, recipeData);
        const merged = { ...updated, category: recipeData.category || updated.category };
        setRecipes((prev) => prev.map((r) => (r._id === id ? merged : r)));
        showToast('Recipe updated!', 'success');
        return { ok: true, recipe: merged };
      } catch (err) {
        showToast(`Backend update failed (${err.message}). Updated locally.`, 'error');
      }
    }

    const updatedLocal = recipes.map((r) =>
      r._id === id
        ? normalizeRecipe({ ...r, ...recipeData, _id: id, updatedAt: new Date().toISOString() })
        : r
    );
    saveLocal(updatedLocal);
    showToast('Recipe updated!', 'success');
    return { ok: true, recipe: updatedLocal.find((r) => r._id === id) };
  };

  const deleteRecipe = async (id) => {
    if (backendConnected && !id.startsWith('sample-') && !id.startsWith('local-')) {
      try {
        await recipeApi.remove(id);
        setRecipes((prev) => prev.filter((r) => r._id !== id));
        showToast('Recipe deleted from database.', 'success');
        return { ok: true };
      } catch (err) {
        showToast(`Delete failed (${err.message}).`, 'error');
        return { ok: false, message: err.message };
      }
    }

    const filtered = recipes.filter((r) => r._id !== id);
    saveLocal(filtered);
    setFavoritesMap((prev) => {
      const next = {
        ...prev,
        [userKey]: (prev[userKey] || []).filter((fid) => fid !== id),
      };
      localStorage.setItem(FAVORITES_MAP_KEY, JSON.stringify(next));
      return next;
    });
    showToast('Recipe removed.', 'success');
    return { ok: true };
  };

  const toggleFavorite = (id) => {
    setFavoritesMap((prev) => {
      const current = prev[userKey] || [];
      const exists = current.includes(id);
      const nextList = exists ? current.filter((item) => item !== id) : [...current, id];
      const nextMap = { ...prev, [userKey]: nextList };
      localStorage.setItem(FAVORITES_MAP_KEY, JSON.stringify(nextMap));
      showToast(exists ? 'Removed from favorites' : 'Saved to favorites!', 'success');
      return nextMap;
    });
  };

  const isFavorite = (id) => favorites.includes(id);

  return (
    <RecipeContext.Provider
      value={{
        recipes,
        loading,
        backendConnected,
        syncMessage,
        favorites,
        fetchRecipes,
        getRecipeById,
        addRecipe,
        updateRecipe,
        deleteRecipe,
        toggleFavorite,
        isFavorite,
        showToast,
      }}
    >
      {children}
      {toast && (
        <div className="toast-container" role="status" aria-live="polite">
          <div className={`toast toast-${toast.type}`}>
            <span>{toast.type === 'error' ? '!' : '✓'}</span>
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </RecipeContext.Provider>
  );
}

export function useRecipes() {
  const ctx = useContext(RecipeContext);
  if (!ctx) throw new Error('useRecipes must be used inside RecipeProvider');
  return ctx;
}
