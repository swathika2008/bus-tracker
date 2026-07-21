/**
 * @file EtaAlertBanner.jsx
 * @description Real-Time 2-Stop Notification Alert Banner. Displays persistent visual notice & sound trigger
 * when the target bus approaches 2 stops before the user's selected boarding location.
 */

import React from 'react';
import { BellRing, X, Navigation, CheckCircle2 } from 'lucide-react';
import { useBus } from '../context/BusContext';

export const EtaAlertBanner = () => {
  const { activeAlert, dismissAlert } = useBus();

  if (!activeAlert) return null;

  return (
    <div className="fixed bottom-5 right-5 left-5 sm:left-auto sm:w-96 z-50 animate-in slide-in-from-bottom-5 duration-300">
      <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border border-amber-500/50 flex items-start space-x-3.5 relative overflow-hidden">
        
        {/* Glow Accent */}
        <div className="absolute top-0 left-0 bottom-0 w-2 bg-gradient-to-b from-amber-400 to-amber-600"></div>

        <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0 text-amber-400 animate-pulse">
          <BellRing className="w-5 h-5" />
        </div>

        <div className="space-y-1 flex-1">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
              {activeAlert.title}
            </h4>
            <button
              onClick={dismissAlert}
              className="text-slate-400 hover:text-white p-0.5 rounded-full hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-slate-200 leading-snug">
            {activeAlert.message}
          </p>

          <div className="pt-2 flex items-center justify-between">
            <span className="text-[10px] text-slate-400">
              Apex Transport System • Real-Time Alert
            </span>
            <button
              onClick={dismissAlert}
              className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs transition-colors"
            >
              Acknowledge
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
