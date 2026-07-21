/**
 * @file AuthContext.jsx
 * @description Context Provider managing user security state, institutional domain validation (@college.edu),
 * and login/logout handlers.
 */

import React, { createContext, useContext, useEffect, useState } from 'react';
import { getStoredSession, loginUser as apiLogin, logoutUser as apiLogout } from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    // Restore session on mount
    const session = getStoredSession();
    if (session && session.user && session.token) {
      setUser(session.user);
      setToken(session.token);
    }
    setLoading(false);
  }, []);

  const login = async (email, password, role = 'student') => {
    setAuthError(null);
    try {
      const { user: loggedInUser, token: authToken } = await apiLogin(email, password, role);
      setUser(loggedInUser);
      setToken(authToken);
      return loggedInUser;
    } catch (err) {
      setAuthError(err.message);
      throw err;
    }
  };

  const logout = () => {
    apiLogout();
    setUser(null);
    setToken(null);
  };

  const updateUserPreferences = (updatedFields) => {
    if (!user) return;
    const updated = { ...user, ...updatedFields };
    setUser(updated);
    localStorage.setItem('campusbus_auth_user', JSON.stringify({ user: updated, token }));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        authError,
        isAuthenticated: !!user,
        login,
        logout,
        updateUserPreferences
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
