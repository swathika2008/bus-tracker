/**
 * @file App.jsx
 * @description Master Application View combining authentication state, interactive Leaflet bus map,
 * student/driver dashboard switcher, 2-stop ETA alerts, crowdsource prompts, and Light/Dark theme provider.
 */

import React, { useState, Component } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { BusProvider, useBus } from './context/BusContext';
import { Navbar } from './components/Navbar';
import { BusMap } from './components/BusMap';
import { StudentDashboard } from './components/StudentDashboard';
import { DriverDashboard } from './components/DriverDashboard';
import { AuthModal } from './components/AuthModal';
import { CrowdsourcePromptModal } from './components/CrowdsourcePromptModal';
import { RouteListModal } from './components/RouteListModal';
import { EtaAlertBanner } from './components/EtaAlertBanner';
import { ShieldCheck, Bus, Users, Sparkles, Navigation, Layers, Info, AlertTriangle } from 'lucide-react';
import { ALLOWED_EMAIL_DOMAIN } from './data/routesData';

// Global Error Boundary to prevent blank screens
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("CampusBus Application Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-rose-500/20 text-rose-500 flex items-center justify-center border border-rose-500/30">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold font-heading">Something went wrong loading CampusBus</h2>
          <p className="text-sm text-slate-400 max-w-md">
            {this.state.error?.toString() || "An unexpected error occurred while rendering."}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-lg"
          >
            Reload Application
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}


const AppContent = () => {
  const { user, isAuthenticated } = useAuth();
  const { selectedRoute, selectedRouteId, setSelectedRouteId, routes } = useBus();

  // Modal display states
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isCrowdOpen, setIsCrowdOpen] = useState(false);
  const [isRoutesOpen, setIsRoutesOpen] = useState(false);

  // Active view tab ('student' | 'driver' | 'overview')
  const [activeTab, setActiveTab] = useState('student');

  const userRole = user?.role || 'student';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      
      {/* Navigation Header */}
      <Navbar
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenRoutesModal={() => setIsRoutesOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Role & View Switcher Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-brand-100 dark:bg-brand-950 text-brand-600 dark:text-brand-400 flex items-center justify-center font-bold">
              <Bus className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="font-heading font-extrabold text-lg text-slate-900 dark:text-slate-100">
                  {selectedRoute.routeNumber} Tracking
                </h1>
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                  {selectedRoute.routeName}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Assigned Driver: <span className="font-bold text-slate-700 dark:text-slate-300">{selectedRoute.driverName}</span> ({selectedRoute.driverPhone})
              </p>
            </div>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex items-center space-x-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            <button
              onClick={() => setActiveTab('student')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'student'
                  ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Student & Faculty View
            </button>

            <button
              onClick={() => setActiveTab('driver')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${
                activeTab === 'driver'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <span>Bus Driver Control</span>
              {userRole === 'driver' && (
                <span className="w-2 h-2 rounded-full bg-slate-950 animate-ping"></span>
              )}
            </button>
          </div>

        </div>

        {/* Interactive Bus Location Map */}
        <BusMap />

        {/* Role Dashboard View */}
        {activeTab === 'driver' ? (
          <DriverDashboard />
        ) : (
          <StudentDashboard onTriggerCrowdModal={() => setIsCrowdOpen(true)} />
        )}

      </main>

      {/* Footer */}
      <footer className="mt-12 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-6 text-center text-xs text-slate-500 dark:text-slate-400 transition-colors">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Apex University Transit System • Restricted Institutional Access ({ALLOWED_EMAIL_DOMAIN})</span>
          </div>
          <p className="text-[11px]">
            Designed for 15 Routes & 750+ Students. BatterySaver™ Technology.
          </p>
        </div>
      </footer>

      {/* Global Modals & Notifications */}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      <CrowdsourcePromptModal isOpen={isCrowdOpen} onClose={() => setIsCrowdOpen(false)} />
      <RouteListModal isOpen={isRoutesOpen} onClose={() => setIsRoutesOpen(false)} />
      <EtaAlertBanner />

    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <BusProvider>
            <AppContent />
          </BusProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
