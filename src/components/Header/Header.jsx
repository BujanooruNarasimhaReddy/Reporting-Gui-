// import React, { useState, useRef, useEffect } from 'react';
// import image1 from '../images/header.png';
// import image2 from '../images/profile34.webp';
// import '../Header/Header.css';
// import { baseurl } from '../Baseurl';
// import { getRouterUrl } from '../configloader';

// const Header = () => {
//   const [firstname, setFirstname] = useState("");
//     const [error, setError] = useState(null);
//   const [isOpen, setIsOpen] = useState(false);
//   const submenuRef = useRef(null);
//   const iconRef = useRef(null); 
//   const [routerUrl, setRouterUrl] = useState("");
//    useEffect(() => {
//      const fetchRouterUrl = async () => {
//        try {
//          const url = await getRouterUrl();
//          setRouterUrl(url);
//        } catch (error) {
//          console.error("Error fetching base URL:", error);
//        }
//      };
  
//      fetchRouterUrl();
//    }, []);
 
//  useEffect(() => {
//     const storedName = localStorage.getItem("firstName");
//     console.log("FirstName in Header:", storedName); 
//     if (storedName) {
//       setFirstname(storedName);
//     }
//   }, []);
// console.log("FirstName in Header:", firstname);
// const logout = () => {
//   setError(null);

  
//   const uname1 = String(localStorage.getItem('hrmsId') || '');
//   console.log("Logging out HRMS ID:", uname1, typeof uname1);

//   const API = `${routerUrl}/ctopup-api-reports/logout?hrmsId=${encodeURIComponent(uname1)}`;

//   fetch(API)
//     .then((response) =>
//       response.json().then((data) => ({ status: response.status, body: data }))
//     )
//     .then(({ status, body }) => {
//       console.log('Logout API response:', body);
//       if (status === 200) {
//         sessionStorage.clear();
//         localStorage.clear();
//         window.location.href = '/'; 
//       } else {
//         setError(body.message || 'Logout failed. Please try again.');
//       }
//     })
//     .catch((error) => {
//       console.error('Logout error:', error);
//       setError('Something went wrong. Please try again later.');
//     });
// };
//   const toggleDropdown = () => setIsOpen((prev) => !prev);

//   const handleClickOutside = (event) => {
//     if (
//       submenuRef.current &&
//       !submenuRef.current.contains(event.target) &&
//       iconRef.current &&
//       !iconRef.current.contains(event.target)
//     ) {
//       setIsOpen(false);
//     }
//   };

//   useEffect(() => {
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   return (
    
//     <div className="header-profile">
//       <img src={image1} className="header-image" alt="Header" />

//       <div className="header-profile" ref={iconRef}>
    
         
//          <div className="username d-flex me-5 mt-3"     ref={iconRef}>


//         <img
//   className="proflogo d-flex justify-content-flex-end me-2"
//   src={image2}
//   alt="Profile logo"
//   onClick={toggleDropdown}
// />
//  <p className='header-firstname'>{firstname}</p>

//             <svg
//               width="24"
//               height="24"      
//               className='icon-dropdown me-5 mt-4'   
//               onClick={toggleDropdown}     
//               viewBox="0 0 48 48"
//               fill="none"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <path
//                 d="M12 18L24 30L36 18"
//                 stroke="#1E1E1E"
//                 strokeWidth="4"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />
//             </svg>
            
//             </div>

//         <div className="">
   

//           {isOpen && (
//             <ul className="submenu" ref={submenuRef}>
//               {/* <li
//                 className="submenu-item-container"
//                 onClick={() => (window.location.href = '/UserProfile')}
//               >
//                 <svg width="24" height="24" viewBox="0 0 80 80" fill="none">
//                   <rect
//                     x="0.5"
//                     y="0.5"
//                     width="78"
//                     height="78"
//                     rx="4.5"
//                     stroke="#2C2C2C"
//                     strokeDasharray="10 5"
//                   />
//                   <path
//                     d="M60 62V58C60 55.8783 59.1571 53.8434 57.6569 52.3431C56.1566 50.8429 54.1217 50 52 50H36C33.8783 50 31.8434 50.8429 30.3431 52.3431C28.8429 53.8434 28 55.8783 28 58V62M52 34C52 38.4183 48.4183 42 44 42C39.5817 42 36 38.4183 36 34C36 29.5817 39.5817 26 44 26C48.4183 26 52 29.5817 52 34Z"
//                     stroke="#1E1E1E"
//                     strokeWidth="4"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                   />
//                 </svg>
//                 <span className="submenu-item">My Profile</span>
//               </li> */}

//               <li
//                 className="submenu-item-container ms-1"
//                 onClick={() => (window.location.href = '/ChangePassword')}
//               >
//                 <svg width="15" height="18" viewBox="0 0 48 48" fill="none">
//                   <path
//                     d="M14 22V14C13.9975 11.5199 14.9166 9.12755 16.5787 7.28715C18.2409 5.44675 20.5277 4.28962 22.995 4.0404C25.4624 3.79117 27.9343 4.46763 29.9309 5.93845C31.9276 7.40926 33.3065 9.56951 33.8 12M10 22H38C40.2091 22 42 23.7909 42 26V40C42 42.2091 40.2091 44 38 44H10C7.79086 44 6 42.2091 6 40V26C6 23.7909 7.79086 22 10 22Z"
//                     stroke="#1E1E1E"
//                     strokeWidth="4"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                   />
//                 </svg>
//                 <span className="submenu-item m-1">Change Password</span>
//               </li>

// <li
//  className="submenu-item-container ms-1 "
//   onClick={logout}  
//   style={{ cursor: "pointer" }}
// >
//   <svg
//     width="15"
//     height="18"
//     viewBox="0 0 48 48"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
   
//   >
//     <path
//       d="M18 42H10C8.93913 42 7.92172 41.5786 7.17157 40.8284C6.42143 40.0783 6 39.0609 6 38V10C6 8.93913 6.42143 7.92172 7.17157 7.17157C7.92172 6.42143 8.93913 6 10 6H18M32 34L42 24M42 24L32 14M42 24H18"
//       stroke="#1E1E1E"
//       strokeWidth="4"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     />
//   </svg>


//   <span className="submenu-item m-1" >Logout</span>
// </li>



//             </ul>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Header;













import React, { useState, useRef, useEffect } from 'react';
import image1 from '../images/header.png';
import image2 from '../images/profile34.webp';
import '../Header/Header.css';
import { baseurl } from '../Baseurl';
import { getRouterUrl } from '../configloader';

const Header = () => {
  const [firstname, setFirstname] = useState("");
  const [error, setError] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const submenuRef = useRef(null);
  const iconRef = useRef(null);
  const [routerUrl, setRouterUrl] = useState("");
  
  useEffect(() => {
    const fetchRouterUrl = async () => {
      try {
        const url = await getRouterUrl();
        setRouterUrl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };

    fetchRouterUrl();
  }, []);

  useEffect(() => {
    const storedName = localStorage.getItem("firstName");
    console.log("FirstName in Header:", storedName);
    if (storedName) {
      setFirstname(storedName);
    }
  }, []);
  
  console.log("FirstName in Header:", firstname);
  
  const logout = () => {
    setError(null);
    const uname1 = String(localStorage.getItem('hrmsId') || '');
    console.log("Logging out HRMS ID:", uname1, typeof uname1);
    const API = `${routerUrl}/ctopup-api-reports/logout?hrmsId=${encodeURIComponent(uname1)}`;
    fetch(API)
      .then((response) =>
        response.json().then((data) => ({ status: response.status, body: data }))
      )
      .then(({ status, body }) => {
        console.log('Logout API response:', body);
        if (status === 200) {
          sessionStorage.clear();
          localStorage.clear();
          window.location.href = '/';
        } else {
          setError(body.message || 'Logout failed. Please try again.');
        }
      })
      .catch((error) => {
        console.error('Logout error:', error);
        setError('Something went wrong. Please try again later.');
      });
  };
  
  const toggleDropdown = () => setIsOpen((prev) => !prev);

  const handleClickOutside = (event) => {
    if (
      submenuRef.current &&
      !submenuRef.current.contains(event.target) &&
      iconRef.current &&
      !iconRef.current.contains(event.target)
    ) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="header-profile">
      <div className="header-container">
        <img src={image1} className="header-image" alt="Header" />
        <div className="profile-wrapper" ref={iconRef}>
          <div className="profile-container" onClick={toggleDropdown}>
            <img
              className="profile-logo"
              src={image2}
              alt="Profile logo"
            />
            <p className="profile-name">{firstname}</p>
            <svg
              width="20"
              height="20"
              className={`profile-dropdown-icon ${isOpen ? 'active' : ''}`}
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 18L24 30L36 18"
                stroke="#1E1E1E"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          
          {isOpen && (
            <ul className="submenu" ref={submenuRef}>
              <li
                className="submenu-item"
                onClick={() => (window.location.href = '/ChangePassword')}
              >
                <svg width="18" height="18" viewBox="0 0 48 48" fill="none">
                  <path
                    d="M14 22V14C13.9975 11.5199 14.9166 9.12755 16.5787 7.28715C18.2409 5.44675 20.5277 4.28962 22.995 4.0404C25.4624 3.79117 27.9343 4.46763 29.9309 5.93845C31.9276 7.40926 33.3065 9.56951 33.8 12M10 22H38C40.2091 22 42 23.7909 42 26V40C42 42.2091 40.2091 44 38 44H10C7.79086 44 6 42.2091 6 40V26C6 23.7909 7.79086 22 10 22Z"
                    stroke="#1E1E1E"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Change Password</span>
              </li>
              <li
                className="submenu-item"
                onClick={logout}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18 42H10C8.93913 42 7.92172 41.5786 7.17157 40.8284C6.42143 40.0783 6 39.0609 6 38V10C6 8.93913 6.42143 7.92172 7.17157 7.17157C7.92172 6.42143 8.93913 6 10 6H18M32 34L42 24M42 24L32 14M42 24H18"
                    stroke="#1E1E1E"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Logout</span>
              </li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;