/**
 * @file CrowdsourcePromptModal.jsx
 * @description Crowdsourced Boarding Verification Modal. Appears when driver location is unavailable
 * to prompt students at expected stop times, maintaining accurate ETAs without continuous GPS tracking.
 */

import React, { useState } from 'react';
import { X, Users, CheckCircle2, Clock, Sparkles, ThumbsUp, HelpCircle } from 'lucide-react';
import { useBus } from '../context/BusContext';

export const CrowdsourcePromptModal = ({ isOpen, onClose }) => {
  const { selectedRoute, userStop, confirmStudentBoarded } = useBus();
  const [selectedStatus, setSelectedStatus] = useState('boarded');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = () => {
    confirmStudentBoarded(selectedRoute.id, userStop.id);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        
        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-amber-500 to-amber-600 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-3">
            <Users className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl font-bold font-heading">Crowdsourced Bus Location</h2>
          <p className="text-xs text-amber-100 mt-1">
            Help fellow students on {selectedRoute.routeNumber} by verifying bus position.
          </p>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-5">

          {submitted ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Boarding Status Submitted!
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Estimated arrival times updated for all 50+ students on this route.
              </p>
            </div>
          ) : (
            <>
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 text-xs text-amber-900 dark:text-amber-300">
                <p className="font-bold flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>Why Crowdsource?</span>
                </p>
                <p className="mt-1 opacity-90 text-[11px] leading-relaxed">
                  WhatsApp live location causes heavy battery drain for students who board first. By submitting quick boarding confirmations, ETAs stay accurate with zero battery strain!
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  What is the status of {selectedRoute.routeNumber} at <strong className="text-brand-600 dark:text-brand-400">{userStop?.stopName}</strong>?
                </label>
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setSelectedStatus('boarded')}
                    className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                      selectedStatus === 'boarded'
                        ? 'bg-amber-50 border-amber-500 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200 font-bold ring-1 ring-amber-500'
                        : 'bg-slate-50 border-slate-200 dark:bg-slate-800 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <ThumbsUp className="w-4 h-4 text-amber-500" />
                      <span className="text-xs">Yes, I have boarded the bus</span>
                    </div>
                    {selectedStatus === 'boarded' && <CheckCircle2 className="w-4 h-4 text-amber-500" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedStatus('approaching')}
                    className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                      selectedStatus === 'approaching'
                        ? 'bg-amber-50 border-amber-500 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200 font-bold ring-1 ring-amber-500'
                        : 'bg-slate-50 border-slate-200 dark:bg-slate-800 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <Clock className="w-4 h-4 text-amber-500" />
                      <span className="text-xs">Bus is approaching this stop now</span>
                    </div>
                    {selectedStatus === 'approaching' && <CheckCircle2 className="w-4 h-4 text-amber-500" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedStatus('not_arrived')}
                    className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                      selectedStatus === 'not_arrived'
                        ? 'bg-amber-50 border-amber-500 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200 font-bold ring-1 ring-amber-500'
                        : 'bg-slate-50 border-slate-200 dark:bg-slate-800 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <HelpCircle className="w-4 h-4 text-amber-500" />
                      <span className="text-xs">Bus has not arrived at stop yet</span>
                    </div>
                    {selectedStatus === 'not_arrived' && <CheckCircle2 className="w-4 h-4 text-amber-500" />}
                  </button>
                </div>
              </div>

              <button
                onClick={handleConfirm}
                className="w-full py-3 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-lg shadow-amber-500/25 transition-all flex items-center justify-center space-x-2"
              >
                <span>Submit Confirmation</span>
              </button>
            </>
          )}

        </div>

      </div>
    </div>
  );
};
