/**
 * @file StudentDashboard.jsx
 * @description Student & Faculty panel featuring dynamic ETA countdown, 2-stop alert configuration,
 * battery saver indicator, and crowdsourced "I Have Boarded" fallback triggers.
 */

import React, { useState } from 'react';
import { Clock, MapPin, Bell, BellRing, Battery, ShieldAlert, CheckCircle, Navigation, Radio, Users, Sparkles } from 'lucide-react';
import { useBus } from '../context/BusContext';
import { playAlertChime } from '../services/notificationService';

export const StudentDashboard = ({ onTriggerCrowdModal }) => {
  const {
    selectedRoute,
    userStopId,
    setUserStopId,
    userStop,
    currentETA,
    effectivePosition,
    confirmStudentBoarded,
    soundAlertsEnabled,
    setSoundAlertsEnabled
  } = useBus();

  const [hasBoardedThisSession, setHasBoardedThisSession] = useState(false);

  const handleQuickBoardConfirm = () => {
    confirmStudentBoarded(selectedRoute.id, userStop.id);
    setHasBoardedThisSession(true);
  };

  const handleTestChime = () => {
    playAlertChime();
  };

  const userStopIndex = selectedRoute.stops.findIndex(s => s.id === userStopId);
  const busStopIndex = effectivePosition.stopIndex;
  const stopsRemaining = Math.max(0, userStopIndex - busStopIndex);

  return (
    <div className="space-y-6">
      
      {/* Dynamic ETA Hero Card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 via-indigo-700 to-slate-900 text-white p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-6 -mr-6 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>

        <div className="relative z-10 space-y-6">
          
          {/* Top Info Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-1 rounded-lg text-xs font-extrabold uppercase tracking-wider bg-white/20 backdrop-blur-md border border-white/20">
                {selectedRoute.routeNumber}
              </span>
              <span className="text-xs font-semibold text-indigo-100">
                {selectedRoute.routeName}
              </span>
            </div>

            {/* Battery Protection Badge */}
            <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/20 backdrop-blur-md border border-emerald-400/30 text-[11px] font-semibold text-emerald-200">
              <Battery className="w-3.5 h-3.5 text-emerald-400" />
              <span>0% Battery Drain on Student Phone</span>
            </div>
          </div>

          {/* Core Countdown Number */}
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest font-bold text-indigo-200">
                Estimated Time of Arrival at Your Stop
              </p>
              <div className="flex items-baseline space-x-2 mt-1">
                <span className="text-5xl sm:text-6xl font-extrabold font-heading tracking-tight">
                  {currentETA}
                </span>
                <span className="text-xl font-bold text-indigo-200">MINUTES</span>
              </div>
              <p className="text-xs font-medium text-indigo-200/80 mt-1 flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5" />
                <span>
                  {stopsRemaining === 0
                    ? 'Bus is arriving at your stop now!'
                    : `Bus is currently ${stopsRemaining} stop(s) away from ${userStop?.stopName}`}
                </span>
              </p>
            </div>

            {/* Stop Selector Dropdown */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/20 sm:w-64">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-indigo-200 mb-1">
                Select Your Boarding Stop
              </label>
              <div className="relative">
                <select
                  value={userStopId}
                  onChange={(e) => {
                    setUserStopId(e.target.value);
                    setHasBoardedThisSession(false);
                  }}
                  className="w-full bg-slate-900/80 text-white text-xs font-semibold py-2 pl-3 pr-8 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer"
                >
                  {selectedRoute.stops.map(stop => (
                    <option key={stop.id} value={stop.id}>
                      Stop #{stop.sequenceOrder}: {stop.stopName}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* 2-Stop Alert Controls & Status */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-2">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${stopsRemaining <= 2 ? 'bg-amber-400 text-slate-900 animate-bounce' : 'bg-white/10 text-white'}`}>
                <BellRing className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold">2-Stop ETA Alert Engine</p>
                <p className="text-[11px] text-indigo-200/80">
                  {stopsRemaining === 2
                    ? '🚨 BUS IS 2 STOPS AWAY! Prepare to board.'
                    : 'Alert triggers automatically when bus reaches 2 stops before your location.'}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleTestChime}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors border border-white/20"
              >
                Test Sound Chime
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Crowdsourced Fallback Section (When Driver GPS is Inactive) */}
      {!effectivePosition.isLiveGPS && (
        <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 space-y-4">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-amber-900 dark:text-amber-200">
                Crowdsourced Location Mode Active
              </h3>
              <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                Driver location is currently offline. The app is approximating bus coordinates using boarding responses from fellow students along this route!
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-amber-200 dark:border-amber-900/50">
            <div>
              <p className="text-xs font-bold text-amber-900 dark:text-amber-200">
                Are you at {userStop?.stopName}?
              </p>
              <p className="text-[11px] text-amber-700 dark:text-amber-400">
                Confirming your boarding updates ETAs for 50+ students on Bus #{selectedRoute.routeNumber}.
              </p>
            </div>

            {hasBoardedThisSession ? (
              <div className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center space-x-1.5 shadow-md">
                <CheckCircle className="w-4 h-4" />
                <span>Boarding Confirmed! Thank you</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleQuickBoardConfirm}
                  className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-md shadow-amber-600/20 flex items-center space-x-1.5 transition-all hover:scale-105 active:scale-95"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>I Have Boarded Bus</span>
                </button>

                <button
                  onClick={onTriggerCrowdModal}
                  className="px-3 py-2.5 rounded-xl bg-white dark:bg-slate-800 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-800 text-xs font-bold"
                >
                  Detailed Survey
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Passenger Information Card */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase">Total Passengers</p>
          <p className="text-xl font-extrabold text-slate-900 dark:text-slate-100 font-heading mt-1">
            {selectedRoute.totalStudents + selectedRoute.totalFaculty} Users
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {selectedRoute.totalStudents} Students • {selectedRoute.totalFaculty} Faculty
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase">Assigned Driver</p>
          <p className="text-xl font-extrabold text-slate-900 dark:text-slate-100 font-heading mt-1">
            {selectedRoute.driverName}
          </p>
          <p className="text-[11px] text-brand-600 dark:text-brand-400 font-semibold mt-0.5">
            {selectedRoute.driverPhone}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase">Bus Registration</p>
          <p className="text-xl font-extrabold text-slate-900 dark:text-slate-100 font-heading mt-1">
            {selectedRoute.busRegistration}
          </p>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
            Verified Apex Vehicle
          </p>
        </div>
      </div>

    </div>
  );
};
