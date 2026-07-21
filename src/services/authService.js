/**
 * @file authService.js
 * @description Secure authentication service enforcing institutional email validation (@college.edu)
 * and role-based authorization for students, faculty, and driver profiles.
 */

import { ALLOWED_EMAIL_DOMAIN } from '../data/routesData';

const LOCAL_STORAGE_KEY = 'campusbus_auth_user';

/**
 * Validates whether an email belongs to the permitted institutional domain.
 * @param {string} email 
 * @returns {boolean}
 */
export const validateCollegeEmail = (email) => {
  if (!email || typeof email !== 'string') return false;
  const trimmed = email.trim().toLowerCase();
  return trimmed.endsWith(ALLOWED_EMAIL_DOMAIN);
};

/**
 * Simulates secure login with college domain validation and token generation.
 * @param {string} email 
 * @param {string} password 
 * @param {string} role 'student' | 'faculty' | 'driver' | 'admin'
 * @returns {Promise<{user: object, token: string}>}
 */
export const loginUser = async (email, password, role = 'student') => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Driver accounts can use driver credentials or college email
      if (role !== 'driver' && !validateCollegeEmail(email)) {
        return reject(new Error(`Security Restriction: Access is strictly limited to college email addresses ending in ${ALLOWED_EMAIL_DOMAIN}`));
      }

      if (!password || password.length < 4) {
        return reject(new Error('Password must be at least 4 characters long.'));
      }

      // Generate simulated JWT Security Token
      const mockToken = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.campusbus_${Date.now()}_${Math.random().toString(36).substring(2)}`;
      
      const user = {
        id: `usr_${Math.random().toString(36).substring(2, 9)}`,
        email: email.trim().toLowerCase(),
        name: email.split('@')[0].replace('.', ' ').toUpperCase(),
        role: role,
        preferredRouteId: role === 'driver' ? 'route-01' : 'route-01',
        preferredStopId: 's-103', // default stop
        isAuthenticated: true,
        loginTimestamp: new Date().toISOString()
      };

      // Persist session locally
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({ user, token: mockToken }));

      resolve({ user, token: mockToken });
    }, 600);
  });
};

/**
 * Retrieves stored authentication session
 */
export const getStoredSession = () => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (err) {
    console.error("Failed to parse stored session:", err);
    return null;
  }
};

/**
 * Logs out user and destroys session token
 */
export const logoutUser = () => {
  localStorage.removeItem(LOCAL_STORAGE_KEY);
};
