/**
 * @file locationService.js
 * @description Real-time location tracking engine, Haversine distance calculator, 
 * route interpolation, and Crowdsourced Fallback Location Engine when driver GPS is inactive.
 */

/**
 * Calculates straight-line distance between two geographic coordinates using the Haversine formula (in Kilometers).
 * @param {number} lat1 
 * @param {number} lon1 
 * @param {number} lat2 
 * @param {number} lon2 
 * @returns {number} Distance in kilometers
 */
export const calculateHaversineDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

/**
 * Interpolates coordinate position between two stops based on percentage complete (0 to 1).
 * @param {{lat: number, lng: number}} startStop 
 * @param {{lat: number, lng: number}} endStop 
 * @param {number} progress 0.0 to 1.0
 * @returns {{lat: number, lng: number}}
 */
export const interpolateCoordinate = (startStop, endStop, progress) => {
  const p = Math.max(0, Math.min(1, progress));
  return {
    lat: startStop.lat + (endStop.lat - startStop.lat) * p,
    lng: startStop.lng + (endStop.lng - startStop.lng) * p
  };
};

/**
 * Calculates Estimated Time of Arrival (ETA) in minutes between current bus position and target stop.
 * @param {{lat: number, lng: number}} currentPos 
 * @param {{lat: number, lng: number}} targetStopPos 
 * @param {number} averageSpeedKmH Average bus speed in city traffic (default 25 km/h)
 * @returns {number} ETA in minutes
 */
export const calculateETAInMinutes = (currentPos, targetStopPos, averageSpeedKmH = 25) => {
  const distKm = calculateHaversineDistance(
    currentPos.lat,
    currentPos.lng,
    targetStopPos.lat,
    targetStopPos.lng
  );
  // Time = Distance / Speed * 60 (mins) + traffic buffer factor (1.2)
  const minutes = (distKm / averageSpeedKmH) * 60 * 1.2;
  return Math.max(1, Math.round(minutes));
};

/**
 * Crowdsourced Fallback Location Algorithm:
 * When driver GPS is inactive, calculates estimated bus position based on student boarding confirmations.
 * 
 * @param {Array} routeStops List of stops for the route
 * @param {Array} studentBoardingConfirmations List of student confirmation objects [{ stopId, timestamp }]
 * @returns {{ estimatedPos: {lat: number, lng: number}, confidenceLevel: string, lastBoardedStop: object }}
 */
export const computeCrowdsourcedLocation = (routeStops, studentBoardingConfirmations = []) => {
  if (!studentBoardingConfirmations || studentBoardingConfirmations.length === 0) {
    // Default to first stop if no student responses received yet
    return {
      estimatedPos: { lat: routeStops[0].lat, lng: routeStops[0].lng },
      confidenceLevel: 'Low (Scheduled Baseline)',
      lastBoardedStop: routeStops[0],
      currentStopIndex: 0
    };
  }

  // Count confirmations per stop ID within last 15 minutes
  const now = Date.now();
  const validWindowMs = 15 * 60 * 1000;
  
  const stopVotes = {};
  studentBoardingConfirmations.forEach(conf => {
    if (now - conf.timestamp <= validWindowMs) {
      stopVotes[conf.stopId] = (stopVotes[conf.stopId] || 0) + 1;
    }
  });

  // Find stop with highest sequence order that received student boarding confirmation
  let highestConfirmedStop = routeStops[0];
  let highestIndex = 0;

  routeStops.forEach((stop, index) => {
    if (stopVotes[stop.id] && stopVotes[stop.id] > 0) {
      if (index > highestIndex) {
        highestIndex = index;
        highestConfirmedStop = stop;
      }
    }
  });

  const voteCount = stopVotes[highestConfirmedStop.id] || 0;
  let confidence = 'Medium';
  if (voteCount >= 5) confidence = 'High (Multi-Student Verified)';
  else if (voteCount >= 2) confidence = 'Moderate (Crowd Verified)';

  // If bus has reached highest confirmed stop, position it slightly ahead towards next stop
  const nextStop = routeStops[Math.min(routeStops.length - 1, highestIndex + 1)];
  const interpolated = interpolateCoordinate(highestConfirmedStop, nextStop, 0.35);

  return {
    estimatedPos: interpolated,
    confidenceLevel: confidence,
    lastBoardedStop: highestConfirmedStop,
    currentStopIndex: highestIndex,
    confirmationsCount: voteCount
  };
};
