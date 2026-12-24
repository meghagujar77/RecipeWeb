/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';

function stripPassword(userObj) {
  return {
    id: userObj.id,
    name: userObj.name,
    email: userObj.email,
    bio: userObj.bio,
    joinedAt: userObj.joinedAt,
  };
}

const USERS_KEY = 'flavorcraft_users';
const SESSION_KEY = 'flavorcraft_session';

const DEFAULT_DEMO_USER = {
  id: 'demo-user-1',
  name: 'Megha Chef',
  email: 'chef@flavorcraft.com',
  password: 'password123',
  bio: 'Home cook who loves comforting spices, quick weeknight pastas, and vibrant brunch plates.',
  joinedAt: '2026-12-01T10:00:00.000Z',
};

function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) {
      localStorage.setItem(USERS_KEY, JSON.stringify([DEFAULT_DEMO_USER]));
      return [DEFAULT_DEMO_USER];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [DEFAULT_DEMO_USER];
  } catch {
    return [DEFAULT_DEMO_USER];
  }
}

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadSession);

  useEffect(() => {
    loadUsers();
  }, []);

  const persistSession = (safeUser) => {
    setUser(safeUser);
    if (safeUser) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  };

  // Register saves the account locally without logging the user in
  const register = ({ name, email, password }) => {
    const users = loadUsers();
    const normalizedEmail = email.trim().toLowerCase();

    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, message: 'An account with this email already exists.' };
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      password,
      bio: 'Passionate home cook exploring and sharing delicious recipes on FlavorCraft.',
      joinedAt: new Date().toISOString(),
    };

    const updated = [...users, newUser];
    localStorage.setItem(USERS_KEY, JSON.stringify(updated));

    const safeUser = stripPassword(newUser);
    return { ok: true, user: safeUser };
  };

  const login = ({ email, password }) => {
    const users = loadUsers();
    const normalizedEmail = email.trim().toLowerCase();
    const match = users.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (!match || match.password !== password) {
      return { ok: false, message: 'Invalid email or password.' };
    }

    const safeUser = stripPassword(match);
    persistSession(safeUser);
    return { ok: true, user: safeUser };
  };

  const updateProfile = ({ name, bio }) => {
    if (!user) return;
    const users = loadUsers().map((u) =>
      u.id === user.id ? { ...u, name: name.trim(), bio: bio.trim() } : u
    );
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    persistSession({ ...user, name: name.trim(), bio: bio.trim() });
  };

  const logout = () => {
    persistSession(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        register,
        login,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
