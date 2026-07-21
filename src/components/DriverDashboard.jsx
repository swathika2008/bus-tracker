/**
 * @file DriverDashboard.jsx
 * @description Dedicated control panel for bus drivers. Enables explicit Start/Stop trip controls 
 * for live GPS broadcasting, privacy enforcement, real-time speed metrics, and passenger counts.
 */

import React from 'react';
import { Play, Square, Navigation, ShieldCheck, BatteryCharging, Gauge, Users, MapPin, CheckCircle2 } from 'lucide-react';
import { useBus } from '../context/BusContext';
import { useAuth } from '../context/AuthContext';

export const DriverDashboard = () => {
  const { user } = useAuth();
  const { selectedRoute, effectivePosition, startDriverTrip, stopDriverTrip, activeTrips, selectedRouteId } = useBus();

  const currentTrip = activeTrips[selectedRouteId] || { isTripActive: false };
  const isTripActive = currentTrip.isTripActive;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-6 space-y-6 transition-colors">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 rounded-md">
              Bus Driver Panel
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Driver: {user?.name || selectedRoute.driverName}
            </span>
          </div>
          <h2 className="text-2xl font-bold font-heading text-slate-900 dark:text-slate-100 mt-1">
            {selectedRoute.routeNumber} - {selectedRoute.routeName}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Vehicle Registration: <span className="font-bold text-slate-700 dark:text-slate-300">{selectedRoute.busRegistration}</span>
          </p>
        </div>

        {/* Primary START / STOP TRIP Action Button */}
        <div className="shrink-0">
          {isTripActive ? (
            <button
              onClick={() => stopDriverTrip(selectedRouteId)}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-lg shadow-rose-600/30 flex items-center justify-center space-x-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Square className="w-4 h-4 fill-white" />
              <span>STOP TRIP (End Live GPS)</span>
            </button>
          ) : (
            <button
              onClick={() => startDriverTrip(selectedRouteId)}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 flex items-center justify-center space-x-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>START TRIP (Share Location)</span>
            </button>
          )}
        </div>
      </div>

      {/* Privacy Guarantee Alert Box */}
      <div className={`p-4 rounded-xl border flex items-start space-x-3 transition-colors ${
        isTripActive
          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900/50 text-emerald-900 dark:text-emerald-300'
          : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
      }`}>
        <ShieldCheck className={`w-5 h-5 shrink-0 mt-0.5 ${isTripActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`} />
        <div className="text-xs space-y-1">
          <p className="font-bold">
            {isTripActive
              ? "🟢 Live Location Broadcasting is Currently ACTIVE"
              : "🔒 Location Protection Enabled (Off-Duty)"}
          </p>
          <p className="text-[11px] opacity-90 leading-relaxed">
            Your location is shared <strong>ONLY</strong> when you press the Start Trip button. When stopped, location tracking completely powers off to save your phone battery and ensure privacy.
          </p>
        </div>
      </div>

      {/* Driver Metrics Dashboard Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        
        {/* Speedometer */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 text-xs font-semibold mb-1">
            <Gauge className="w-4 h-4 text-brand-500" />
            <span>Current Speed</span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 font-heading">
            {isTripActive ? `${effectivePosition.speedKmH || 30}` : '0'}{' '}
            <span className="text-xs font-medium text-slate-500">km/h</span>
          </p>
        </div>

        {/* Passenger Capacity Metric */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 text-xs font-semibold mb-1">
            <Users className="w-4 h-4 text-indigo-500" />
            <span>Passengers</span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 font-heading">
            {selectedRoute.totalStudents + selectedRoute.totalFaculty}{' '}
            <span className="text-xs font-medium text-slate-500">/ {selectedRoute.capacity}</span>
          </p>
        </div>

        {/* Total Route Stops */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 text-xs font-semibold mb-1">
            <MapPin className="w-4 h-4 text-amber-500" />
            <span>Route Stops</span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 font-heading">
            {selectedRoute.stops.length}{' '}
            <span className="text-xs font-medium text-slate-500">Stops</span>
          </p>
        </div>

        {/* Phone Battery Saver Mode */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 text-xs font-semibold mb-1">
            <BatteryCharging className="w-4 h-4 text-emerald-500" />
            <span>Battery Saver</span>
          </div>
          <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-heading text-sm sm:text-base pt-1">
            Optimized
          </p>
        </div>

      </div>

      {/* Driver Stop Progression Checklist */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
          Route Stop Progress ({selectedRoute.routeName})
        </h3>
        <div className="space-y-2">
          {selectedRoute.stops.map((stop, idx) => {
            const isCurrent = isTripActive && effectivePosition.stopIndex === idx;
            const isPassed = isTripActive && effectivePosition.stopIndex > idx;

            return (
              <div
                key={stop.id}
                className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                  isCurrent
                    ? 'bg-brand-50 border-brand-500 text-brand-900 dark:bg-brand-950/60 dark:text-brand-200 dark:border-brand-500 shadow-md ring-1 ring-brand-500'
                    : isPassed
                    ? 'bg-slate-50/60 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-400 line-through'
                    : 'bg-white dark:bg-slate-800/30 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                    isCurrent
                      ? 'bg-brand-600 text-white'
                      : isPassed
                      ? 'bg-slate-300 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200'
                  }`}>
                    {idx + 1}
                  </div>
                  <div>
                    <p className="text-xs font-bold">{stop.stopName}</p>
                    <p className="text-[11px] opacity-70">
                      Est. {stop.estimatedMinutesFromStart} mins from start
                    </p>
                  </div>
                </div>

                {isCurrent && (
                  <span className="px-2.5 py-1 bg-brand-600 text-white text-[10px] font-bold rounded-lg animate-pulse">
                    CURRENT STOP
                  </span>
                )}
                {isPassed && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
