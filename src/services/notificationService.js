/**
 * @file notificationService.js
 * @description 2-Stop Early Warning Alert System & Notification Dispatcher.
 * Fires audio chime, browser push alert, and UI toasts when bus is exactly 2 stops away from user's stop.
 */

/**
 * Triggers a web-audio alert sound using the browser's built-in Web Audio API (zero external asset dependency).
 */
export const playAlertChime = () => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5 note
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15); // A5 note

    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.45);
  } catch (e) {
    console.warn("Audio chime unavailable:", e);
  }
};

/**
 * Requests browser notification permission if available
 */
export const requestNotificationPermission = async () => {
  if (!("Notification" in window)) return false;
  if (Notification.permission === "granted") return true;
  if (Notification.permission !== "denied") {
    const permission = await Notification.requestPermission();
    return permission === "granted";
  }
  return false;
};

/**
 * Dispatches a native browser notification if permitted
 * @param {string} title 
 * @param {string} body 
 */
export const triggerNativeNotification = (title, body) => {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification(title, {
      body,
      icon: '/favicon.ico',
      badge: '/favicon.ico'
    });
  }
};

/**
 * Checks if the bus is currently 2 stops prior to the user's selected stop.
 * 
 * @param {number} currentBusStopIndex Current index of the bus in stops array
 * @param {number} userSelectedStopIndex User's designated boarding stop index in stops array
 * @returns {{ is2StopsAway: boolean, stopsRemaining: number }}
 */
export const check2StopAlertCondition = (currentBusStopIndex, userSelectedStopIndex) => {
  if (currentBusStopIndex < 0 || userSelectedStopIndex < 0) {
    return { is2StopsAway: false, stopsRemaining: 99 };
  }

  const stopsRemaining = userSelectedStopIndex - currentBusStopIndex;
  
  // Alert condition: Bus is exactly 2 stops away (or 1 stop away as urgent follow-up)
  const is2StopsAway = stopsRemaining === 2;
  const is1StopAway = stopsRemaining === 1;

  return {
    is2StopsAway,
    is1StopAway,
    stopsRemaining: Math.max(0, stopsRemaining)
  };
};
