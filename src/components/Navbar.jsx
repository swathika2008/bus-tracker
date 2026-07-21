/**
 * @file Navbar.jsx
 * @description Main application navigation header featuring institutional branding, 
 * active route switcher, Light/Dark theme toggle button, and secure authentication status.
 */

import React, { useState } from 'react';
import { Bus, Moon, Sun, User, ShieldCheck, MapPin, Bell, LogOut, Route as RouteIcon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useBus } from '../context/BusContext';

export const Navbar = ({ onOpenAuth, onOpenRoutesModal }) => {
  const { isDark, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();
  const { routes, selectedRouteId, setSelectedRouteId, soundAlertsEnabled, setSoundAlertsEnabled } = useBus();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Left: Brand Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-brand-500/25">
            <Bus className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-heading font-extrabold text-xl tracking-tight bg-gradient-to-r from-brand-600 to-indigo-500 dark:from-indigo-400 dark:to-cyan-400 bg-clip-text text-transparent">
                CampusBus
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-brand-100 text-brand-700 dark:bg-brand-900/60 dark:text-brand-300 rounded-md">
                Android
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
              Apex University Transit Network
            </p>
          </div>
        </div>

        {/* Center: Route Switcher & Directory Button */}
        <div className="hidden md:flex items-center space-x-3">
          <div className="relative">
            <select
              value={selectedRouteId}
              onChange={(e) => setSelectedRouteId(e.target.value)}
              className="appearance-none bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-medium py-2 pl-9 pr-8 rounded-lg border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500 cursor-pointer shadow-sm"
            >
              {routes.map(r => (
                <option key={r.id} value={r.id}>
                  {r.routeNumber} - {r.routeName} ({r.totalStudents + r.totalFaculty} passengers)
                </option>
              ))}
            </select>
            <MapPin className="w-4 h-4 text-brand-500 absolute left-3 top-2.5 pointer-events-none" />
          </div>

          <button
            onClick={onOpenRoutesModal}
            className="flex items-center space-x-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors"
          >
            <RouteIcon className="w-3.5 h-3.5 text-brand-500" />
            <span>All 15 Routes</span>
          </button>
        </div>

        {/* Right Actions: Theme Toggle, Sound Alert Switch & Auth */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
          {/* Sound Alert Toggle */}
          <button
            onClick={() => setSoundAlertsEnabled(!soundAlertsEnabled)}
            title={soundAlertsEnabled ? "Audio Alerts Enabled" : "Audio Alerts Muted"}
            className={`p-2 rounded-lg transition-all ${
              soundAlertsEnabled
                ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                : 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500'
            }`}
          >
            <Bell className="w-4 h-4" />
          </button>

          {/* Light / Dark Mode Switcher */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Light/Dark Theme"
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          {/* User Auth Profile Button */}
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center space-x-2 p-1.5 pr-3 rounded-lg bg-brand-50 hover:bg-brand-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-brand-200 dark:border-slate-700 transition-colors"
              >
                <div className="w-7 h-7 rounded-md bg-brand-600 text-white flex items-center justify-center text-xs font-bold uppercase">
                  {user.name?.charAt(0) || 'U'}
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-tight">
                    {user.name}
                  </p>
                  <p className="text-[10px] font-semibold text-brand-600 dark:text-brand-400 capitalize">
                    {user.role}
                  </p>
                </div>
              </button>

              {/* Profile Dropdown Menu */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100">{user.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{user.email}</p>
                    <div className="mt-1 flex items-center space-x-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Verified College Domain</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      logout();
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 flex items-center space-x-2"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center space-x-1.5 px-3.5 py-2 text-xs font-bold rounded-lg bg-brand-600 hover:bg-brand-700 text-white shadow-md shadow-brand-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <User className="w-3.5 h-3.5" />
              <span>College Sign In</span>
            </button>
          )}

        </div>

      </div>
    </header>
  );
};
