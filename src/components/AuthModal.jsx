/**
 * @file AuthModal.jsx
 * @description Secure authentication modal enforcing @college.edu institutional email check
 * and role-based access control (Student, Faculty, Driver).
 */

import React, { useState } from 'react';
import { X, ShieldAlert, CheckCircle2, Lock, Mail, UserCheck, KeyRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ALLOWED_EMAIL_DOMAIN } from '../data/routesData';

export const AuthModal = ({ isOpen, onClose }) => {
  const { login } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const isDomainValid = email.toLowerCase().trim().endsWith(ALLOWED_EMAIL_DOMAIN);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    try {
      await login(email, password, role);
      setIsSubmitting(false);
      onClose();
    } catch (err) {
      setErrorMsg(err.message || 'Authentication failed. Please verify credentials.');
      setIsSubmitting(false);
    }
  };

  const setDemoAccount = (demoRole) => {
    setRole(demoRole);
    if (demoRole === 'student') {
      setEmail(`student.alex${ALLOWED_EMAIL_DOMAIN}`);
    } else if (demoRole === 'faculty') {
      setEmail(`prof.smith${ALLOWED_EMAIL_DOMAIN}`);
    } else if (demoRole === 'driver') {
      setEmail(`driver.rajesh${ALLOWED_EMAIL_DOMAIN}`);
    }
    setPassword('college123');
    setErrorMsg('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden relative">
        
        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-brand-600 to-indigo-700 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center mb-3">
            <Lock className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl font-bold font-heading">Institutional Sign In</h2>
          <p className="text-xs text-indigo-100 mt-1">
            Access strictly restricted to students and faculty with verified college email IDs.
          </p>
        </div>

        {/* Modal Form Content */}
        <div className="p-6 space-y-5">
          
          {/* Security Notice */}
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 flex items-start space-x-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800 dark:text-amber-300">
              Only emails ending in <strong className="underline font-bold">{ALLOWED_EMAIL_DOMAIN}</strong> are authorized to access real-time location feeds.
            </p>
          </div>

          {/* Quick Demo Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-2 uppercase tracking-wider">
              Quick Test Profile
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setDemoAccount('student')}
                className={`px-3 py-2 text-xs font-bold rounded-lg border transition-all ${
                  role === 'student'
                    ? 'bg-brand-50 border-brand-500 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 dark:border-brand-500'
                    : 'bg-slate-50 border-slate-200 text-slate-600 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400'
                }`}
              >
                Student
              </button>
              <button
                type="button"
                onClick={() => setDemoAccount('faculty')}
                className={`px-3 py-2 text-xs font-bold rounded-lg border transition-all ${
                  role === 'faculty'
                    ? 'bg-brand-50 border-brand-500 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 dark:border-brand-500'
                    : 'bg-slate-50 border-slate-200 text-slate-600 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400'
                }`}
              >
                Faculty
              </button>
              <button
                type="button"
                onClick={() => setDemoAccount('driver')}
                className={`px-3 py-2 text-xs font-bold rounded-lg border transition-all ${
                  role === 'driver'
                    ? 'bg-amber-50 border-amber-500 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-500'
                    : 'bg-slate-50 border-slate-200 text-slate-600 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400'
                }`}
              >
                Bus Driver
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Email Input with live domain verification badge */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                College Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  placeholder={`your.name${ALLOWED_EMAIL_DOMAIN}`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-8 py-2.5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm rounded-xl border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-brand-500 focus:outline-none"
                />
                {email && (
                  <div className="absolute right-3 top-3">
                    {isDomainValid ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <ShieldAlert className="w-4 h-4 text-rose-500" />
                    )}
                  </div>
                )}
              </div>
              {email && !isDomainValid && role !== 'driver' && (
                <p className="text-[11px] text-rose-500 mt-1 font-semibold">
                  Invalid domain! Email must end with {ALLOWED_EMAIL_DOMAIN}
                </p>
              )}
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm rounded-xl border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-brand-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Error Display */}
            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 text-xs font-semibold text-rose-600 dark:text-rose-400">
                {errorMsg}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || (role !== 'driver' && email && !isDomainValid)}
              className="w-full py-3 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white font-bold text-sm shadow-lg shadow-brand-500/25 transition-all flex items-center justify-center space-x-2"
            >
              <UserCheck className="w-4 h-4" />
              <span>{isSubmitting ? 'Authenticating...' : `Sign In as ${role.toUpperCase()}`}</span>
            </button>

          </form>

        </div>

      </div>
    </div>
  );
};
