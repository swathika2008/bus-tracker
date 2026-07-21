/**
 * @file BusContext.jsx
 * @description Central Real-Time Bus Engine managing driver GPS broadcasts, crowdsourced fallback position
 * calculations, active route selection, student target stop configuration, and 2-stop ETA alert triggers.
 */

import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { COLLEGE_BUS_ROUTES } from '../data/routesData';
import { calculateETAInMinutes, computeCrowdsourcedLocation, interpolateCoordinate } from '../services/locationService';
import { check2StopAlertCondition, playAlertChime, triggerNativeNotification } from '../services/notificationService';

const BusContext = createContext();

export const BusProvider = ({ children }) => {
  // Master list of all 15 routes
  const [routes, setRoutes] = useState(COLLEGE_BUS_ROUTES);
  
  // Currently selected route for active viewing (defaults to Bus #01)
  const [selectedRouteId, setSelectedRouteId] = useState("route-01");
  
  // Student's designated stop ID for ETA alerts
  const [userStopId, setUserStopId] = useState("s-103");

  // Driver Trip State Map: { [routeId]: { isTripActive: boolean, currentPos: {lat, lng}, currentStopIndex: number, speedKmH: number } }
  const [activeTrips, setActiveTrips] = useState(() => {
    const initialMap = {};
    COLLEGE_BUS_ROUTES.forEach(r => {
      initialMap[r.id] = {
        isTripActive: false,
        currentPos: { lat: r.stops[0].lat, lng: r.stops[0].lng },
        currentStopIndex: 0,
        speedKmH: 0,
        lastUpdated: new Date().toISOString()
      };
    });
    return initialMap;
  });

  // Crowdsourced Boarding Confirmations Map: { [routeId]: Array<{ stopId, timestamp, studentId }> }
  const [crowdConfirmations, setCrowdConfirmations] = useState({});

  // Active Alert Banner State (2-stop alert popups)
  const [activeAlert, setActiveAlert] = useState(null);

  // Sound & Push Alert Toggle preferences
  const [soundAlertsEnabled, setSoundAlertsEnabled] = useState(true);

  // Reference for route simulation interval (smooth movement when driver active)
  const simulationIntervalRef = useRef(null);

  // Selected Route Object
  const selectedRoute = routes.find(r => r.id === selectedRouteId) || routes[0];
  
  // Selected User Stop Object
  const userStop = selectedRoute?.stops.find(s => s.id === userStopId) || selectedRoute?.stops[2] || selectedRoute?.stops[0];

  // Active Trip State for selected route
  const currentTripState = activeTrips[selectedRouteId] || {
    isTripActive: false,
    currentPos: { lat: selectedRoute.stops[0].lat, lng: selectedRoute.stops[0].lng },
    currentStopIndex: 0,
    speedKmH: 0
  };

  /**
   * Calculates Current Effective Location of Bus:
   * If driver trip is ACTIVE: uses live driver GPS coordinates.
   * If driver trip is INACTIVE: uses Crowdsourced Fallback Location Engine.
   */
  const getEffectiveBusPosition = useCallback((routeId) => {
    const trip = activeTrips[routeId];
    const route = routes.find(r => r.id === routeId);

    if (!route) return { pos: { lat: 12.9716, lng: 77.5946 }, isLiveGPS: false, confidence: 'None', stopIndex: 0 };

    if (trip && trip.isTripActive) {
      return {
        pos: trip.currentPos,
        isLiveGPS: true,
        confidence: 'High (Driver Live GPS)',
        stopIndex: trip.currentStopIndex,
        speedKmH: trip.speedKmH
      };
    }

    // Crowdsourced Fallback Mode when driver GPS is not active
    const confirmations = crowdConfirmations[routeId] || [];
    const crowdResult = computeCrowdsourcedLocation(route.stops, confirmations);
    
    return {
      pos: crowdResult.estimatedPos,
      isLiveGPS: false,
      confidence: crowdResult.confidenceLevel,
      stopIndex: crowdResult.currentStopIndex,
      lastBoardedStop: crowdResult.lastBoardedStop,
      confirmationsCount: crowdResult.confirmationsCount || 0
    };
  }, [activeTrips, crowdConfirmations, routes]);

  const effectivePosition = getEffectiveBusPosition(selectedRouteId);

  // Calculate dynamic ETA to user's selected stop
  const currentETA = userStop
    ? calculateETAInMinutes(effectivePosition.pos, { lat: userStop.lat, lng: userStop.lng })
    : 0;

  /**
   * Driver Action: START TRIP
   * Activates live location broadcasting for the driver's bus.
   */
  const startDriverTrip = (routeId) => {
    setActiveTrips(prev => ({
      ...prev,
      [routeId]: {
        ...prev[routeId],
        isTripActive: true,
        currentStopIndex: 0,
        speedKmH: 32,
        lastUpdated: new Date().toISOString()
      }
    }));
  };

  /**
   * Driver Action: STOP TRIP
   * Instantly terminates location broadcasting to preserve driver privacy & battery.
   */
  const stopDriverTrip = (routeId) => {
    setActiveTrips(prev => ({
      ...prev,
      [routeId]: {
        ...prev[routeId],
        isTripActive: false,
        speedKmH: 0,
        lastUpdated: new Date().toISOString()
      }
    }));
  };

  /**
   * Student Action: CONFIRM BOARDING ("I Have Boarded")
   * Used in Crowdsourced Fallback mode when driver GPS is off.
   */
  const confirmStudentBoarded = (routeId, stopId, studentId = 'anon') => {
    setCrowdConfirmations(prev => {
      const existing = prev[routeId] || [];
      const newEntry = { stopId, timestamp: Date.now(), studentId };
      return {
        ...prev,
        [routeId]: [newEntry, ...existing]
      };
    });
  };

  /**
   * Dynamic Simulation Engine:
   * Moves active buses smoothly between route stops for demonstration & testing.
   */
  useEffect(() => {
    simulationIntervalRef.current = setInterval(() => {
      setActiveTrips(prev => {
        const nextState = { ...prev };
        let stateChanged = false;

        Object.keys(nextState).forEach(routeId => {
          const trip = nextState[routeId];
          if (trip.isTripActive) {
            stateChanged = true;
            const route = routes.find(r => r.id === routeId);
            if (!route) return;

            const totalStops = route.stops.length;
            const currentIdx = trip.currentStopIndex;
            const nextIdx = (currentIdx + 1) % totalStops;

            const startStop = route.stops[currentIdx];
            const endStop = route.stops[nextIdx];

            // Advance interpolation step
            const currentProgress = (trip.progress || 0) + 0.08;

            if (currentProgress >= 1) {
              // Reached next stop
              nextState[routeId] = {
                ...trip,
                currentStopIndex: nextIdx,
                progress: 0,
                currentPos: { lat: endStop.lat, lng: endStop.lng },
                speedKmH: Math.floor(22 + Math.random() * 15),
                lastUpdated: new Date().toISOString()
              };
            } else {
              const interpolated = interpolateCoordinate(startStop, endStop, currentProgress);
              nextState[routeId] = {
                ...trip,
                progress: currentProgress,
                currentPos: interpolated,
                speedKmH: Math.floor(28 + Math.random() * 10),
                lastUpdated: new Date().toISOString()
              };
            }
          }
        });

        return stateChanged ? nextState : prev;
      });
    }, 3000);

    return () => {
      if (simulationIntervalRef.current) clearInterval(simulationIntervalRef.current);
    };
  }, [routes]);

  /**
   * 2-Stop Alert Monitoring Engine:
   * Evaluates if active bus is 2 stops away from student's selected stop.
   */
  useEffect(() => {
    if (!userStop || !selectedRoute) return;

    const userStopIndex = selectedRoute.stops.findIndex(s => s.id === userStopId);
    const busStopIndex = effectivePosition.stopIndex;

    const alertStatus = check2StopAlertCondition(busStopIndex, userStopIndex);

    if (alertStatus.is2StopsAway) {
      const alertMsg = `ETA ALERT: ${selectedRoute.routeNumber} (${selectedRoute.routeName}) is 2 STOPS away from ${userStop.stopName}! Prepare to board.`;
      
      if (!activeAlert || activeAlert.stopId !== userStop.id || activeAlert.type !== '2-stop') {
        setActiveAlert({
          type: '2-stop',
          title: '🚍 Bus 2 Stops Away!',
          message: alertMsg,
          stopId: userStop.id,
          timestamp: new Date()
        });

        if (soundAlertsEnabled) {
          playAlertChime();
        }
        triggerNativeNotification('🚍 CampusBus Alert: 2 Stops Away', alertMsg);
      }
    }
  }, [effectivePosition.stopIndex, userStopId, selectedRouteId, soundAlertsEnabled]);

  const dismissAlert = () => setActiveAlert(null);

  return (
    <BusContext.Provider
      value={{
        routes,
        selectedRouteId,
        setSelectedRouteId,
        selectedRoute,
        userStopId,
        setUserStopId,
        userStop,
        activeTrips,
        effectivePosition,
        currentETA,
        startDriverTrip,
        stopDriverTrip,
        confirmStudentBoarded,
        crowdConfirmations,
        activeAlert,
        dismissAlert,
        soundAlertsEnabled,
        setSoundAlertsEnabled,
        getEffectiveBusPosition
      }}
    >
      {children}
    </BusContext.Provider>
  );
};

export const useBus = () => {
  const context = useContext(BusContext);
  if (!context) throw new Error('useBus must be used within BusProvider');
  return context;
};
