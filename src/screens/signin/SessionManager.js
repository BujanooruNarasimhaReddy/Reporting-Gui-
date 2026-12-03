// import { useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// const SessionManager = () => {
//   const navigate = useNavigate();
//   const IDLE_TIMEOUT = 5 * 60 * 1000; // 5 minutes
//   const LAST_ACTIVE_KEY = 'lastActive';

//   useEffect(() => {
//     console.log('SessionManager mounted');

//     const updateLastActive = () => {
//       const now = Date.now();
//       localStorage.setItem(LAST_ACTIVE_KEY, now.toString());
//     };

//     const checkIdle = () => {
//       const lastActive = parseInt(localStorage.getItem(LAST_ACTIVE_KEY), 10);
//       const now = Date.now();
//       const isLoggedIn = localStorage.getItem('isLoggedIn');

//       if (isLoggedIn === "true" && now - lastActive > IDLE_TIMEOUT) {
//         console.log('User is idle. Logging out...');
//         localStorage.removeItem('isLoggedIn');
//         sessionStorage.clear();
//         navigate('/Login');
//       }
//     };

//     // Initial timestamp
//     updateLastActive();

//     // Listen for user activity to update timestamp
//     const events = ['mousemove', 'keydown', 'click'];
//     events.forEach(event =>
//       window.addEventListener(event, updateLastActive)
//     );

//     // Poll every 5 seconds to check idle timeout
//     const intervalId = setInterval(checkIdle, 5000);

//     return () => {
//       events.forEach(event =>
//         window.removeEventListener(event, updateLastActive)
//       );
//       clearInterval(intervalId);
//     };
//   }, [navigate]);

//   return null;
// };

// export default SessionManager;
