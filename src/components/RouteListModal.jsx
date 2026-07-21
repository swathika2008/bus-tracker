/**
 * @file RouteListModal.jsx
 * @description Drawer modal displaying all 15 college bus routes, search filtering, stop lists, 
 * passenger counts, and assigned driver details.
 */

import React, { useState } from 'react';
import { X, Search, MapPin, Phone, Users, CheckCircle2, ChevronRight } from 'lucide-react';
import { useBus } from '../context/BusContext';

export const RouteListModal = ({ isOpen, onClose }) => {
  const { routes, selectedRouteId, setSelectedRouteId } = useBus();
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filteredRoutes = routes.filter(r => 
    r.routeNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.routeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.driverName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.stops.some(s => s.stopName.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-3xl max-h-[85vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="p-6 bg-slate-900 text-white relative flex items-center justify-between border-b border-slate-800">
          <div>
            <h2 className="text-xl font-bold font-heading">Apex College Bus Network</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              15 Active Routes • 750+ Students & Faculty Members
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search route name, stop location, or driver name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>
        </div>

        {/* Route List Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {filteredRoutes.map((route) => {
            const isSelected = route.id === selectedRouteId;
            return (
              <div
                key={route.id}
                onClick={() => {
                  setSelectedRouteId(route.id);
                  onClose();
                }}
                className={`p-4 rounded-xl border cursor-pointer transition-all hover:border-brand-500 ${
                  isSelected
                    ? 'bg-brand-50/70 border-brand-500 dark:bg-brand-950/40 dark:border-brand-500 ring-1 ring-brand-500'
                    : 'bg-white dark:bg-slate-800/40 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-brand-600 text-white">
                        {route.routeNumber}
                      </span>
                      <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                        {route.routeName}
                      </h3>
                      {isSelected && (
                        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded">
                          Selected
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center space-x-3">
                      <span className="flex items-center space-x-1">
                        <Users className="w-3.5 h-3.5 text-slate-400" />
                        <span>{route.totalStudents + route.totalFaculty} Passengers</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                        <span>Driver: {route.driverName} ({route.driverPhone})</span>
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center space-x-2 text-brand-600 dark:text-brand-400 font-bold text-xs">
                    <span>View Track</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Stops Preview */}
                <div className="mt-3 pt-3 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center space-x-2 overflow-x-auto text-[11px] text-slate-600 dark:text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                  <span className="font-semibold text-slate-700 dark:text-slate-300 shrink-0">Stops:</span>
                  <span className="truncate">
                    {route.stops.map(s => s.stopName).join(' ➔ ')}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
