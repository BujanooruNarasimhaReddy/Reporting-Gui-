// import React, { useState, useEffect, useRef, useCallback } from 'react';

// import {getRouterUrl } from '../components/configloader';


// const SessionExpiryModal = ({ onSessionExpire }) => {
//   const [loading, setLoading] = useState(false);
//   const userWasActiveRef = useRef(false);
//   const warningTimeoutRef = useRef(null);
//   const [routerUrl, setRouterUrl] = useState("");

//   const getTokenExpiryTime = () => {
//     const isoTime = localStorage.getItem('logintime');
//     if (!isoTime) return null;
//     try {
//       const loginDate = new Date(isoTime);
//       const expiryTime = loginDate.getTime() + 14 * 60 * 1000; // 14 mins
//       console.log(`[INFO] Parsed logintime: ${isoTime}`);
//       console.log(`[INFO] Calculated expiry timestamp: ${new Date(expiryTime).toISOString()}`);
//       return expiryTime;
//     } catch (err) {
//       console.error('[ERROR] Failed to parse logintime:', err);
//       return null;
//     }
//   };

//   useEffect(() => {
//     const fetchRouterUrl = async () => {
//       try {
//         const url = await getRouterUrl();
//         setRouterUrl(url);
//       } catch (error) {
//         console.error("Error fetching base URL:", error);
//       }
//     };
//         fetchRouterUrl();
//   }, []);
//   // ⏳ Called when session is expiring
//   const startCountdown = () => {
//     if (userWasActiveRef.current) {
//       console.log('[ACTION] User was active. Attempting session refresh...');
//       requestNewToken();
//     } else {
//       console.log('[TIMEOUT] No user activity. Ending session.');
//       onSessionExpire();
//     }
//   };

//   // 🔁 Call API to refresh token
//   const requestNewToken = async () => {
//     const userId = localStorage.getItem('hrmsId');
    
//     setLoading(true);
//     console.log('[API] Refreshing token...');

//     try {
//       const response = await fetch(`${routerUrl}/ctopup-api-reports/refreshlogin?hrmsId=${userId}`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//       });
//       const data = await response.json();
//       if (response.ok) {
//         console.log('[SUCCESS] Session refreshed.',data.data);

//         userWasActiveRef.current = false;
//         localStorage.setItem("logintime",data.data);
//         setupTokenWatcher(); // ⏰ Reset the timer
//       } else {
//         console.warn('[FAILURE] Session refresh failed:Unknown error');
//         onSessionExpire();
//       }
//     } catch (err) {
//       console.error('[ERROR] Refresh API error:', err);
//       onSessionExpire();
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 🕒 Setup token watcher
//   const setupTokenWatcher = useCallback(() => {
//     const expiryTime = getTokenExpiryTime();
//     if (!expiryTime) {
//       console.warn('[WARN] No expiry time found. Ending session.');
//       onSessionExpire();
//       return;
//     }

//     const now = Date.now();
//     const timeUntilExpiry = expiryTime - now;
//     console.log(`[INFO] Time until expiry: ${Math.round(timeUntilExpiry / 1000)} seconds`);

//     if (timeUntilExpiry <= 0) {
//       console.log('[EXPIRED] Session already expired.');
//       startCountdown();
//     } else {
//       clearTimeout(warningTimeoutRef.current);
//       warningTimeoutRef.current = setTimeout(() => {
//         console.log('[INFO] Expiry timeout reached.');
//         startCountdown();
//       }, timeUntilExpiry);
//     }
//   }, [onSessionExpire]);

//   // 🖱️ Detect activity and reset timer
//   const recordActivity = useCallback(() => {
//     console.log('[ACTIVITY] User interaction detected.');
//     userWasActiveRef.current = true;
//     clearTimeout(warningTimeoutRef.current);
//     setupTokenWatcher(); // ⏰ Reset timer on activity
//   }, [setupTokenWatcher]);

//   // 🔃 Lifecycle setup
//   useEffect(() => {
//     const events = ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart'];
//     events.forEach((e) => window.addEventListener(e, recordActivity));
//     setupTokenWatcher();

//     return () => {
//       events.forEach((e) => window.removeEventListener(e, recordActivity));
//       clearTimeout(warningTimeoutRef.current);
//       console.log('[CLEANUP] Removed event listeners and timeouts.');
//     };
//   }, [recordActivity, setupTokenWatcher]);

//   return null;
// };

// export default SessionExpiryModal;
