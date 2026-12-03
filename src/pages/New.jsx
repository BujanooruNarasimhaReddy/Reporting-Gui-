import React, { useEffect, useRef, useState } from 'react';
import myHeader from '../images/1.png';
import prof from '../images/user.png';
import '../Header/Header.css';
import blogo from "../images/Bsnllogo.png";
import image1 from '../images/Channel Pay (1).png';
import Baseurl from '../Baseurl';

function Header() {
  const [Hrms, setHrms] = useState("");
  const [Name, setName] = useState("");
  const [ShowPop, setShowPop] = useState(false);
  const submenuRef = useRef(null);
  const iconRef = useRef(null);

  const toggleArrow = () => setShowPop((prev) => !prev);

  const handleClickOutside = (event) => {
    if (
      submenuRef.current &&
      !submenuRef.current.contains(event.target) &&
      iconRef.current &&
      !iconRef.current.contains(event.target)
    ) {
      setShowPop(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const hrmsid = localStorage.getItem("hrmsid");
    const HrmsId = hrmsid ? hrmsid.replace(/"/g, "") : "";
    setHrms(HrmsId);

    const firstName = localStorage.getItem("firstName");
    const FirstName = firstName ? firstName.replace(/"/g, "") : "";
    setName(FirstName);
  }, []);

  const username = localStorage.getItem("username");
  let username1 = '';
  if (username) {
    username1 = username.replace(/"/g, '');
    console.log(username1);
  }

  const Logout = async () => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    };

    try {
      const response = await fetch(`${Baseurl}/ctopup-user-api/logout?username=${username1}`, OPTIONS);
      const data = await response.json();

    if (data.status === 200) {
        localStorage.clear();
        sessionStorage.clear();
        window.location.replace('/'); // Use replace for clean redirect
      } else if (data.status === 404) {
        console.error("Logout failed: User not found");
      }
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <div className='header-sticky'>
      <div className='container-fluid'>
        <div className="top-image d-flex justify-content-between align-items-center w-100">
          <img className='image' src={image1} alt="Logo" />

          <div className="username d-flex align-items-center" ref={iconRef}>
            <img className="proflogo" src={prof} alt="Profile logo" />
            <h4 className="name">{Name}</h4>
            <svg
              width="30"
              height="30"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              onClick={toggleArrow}
              style={{ cursor: 'pointer' }}
            >
              <path
                d="M12 18L24 30L36 18"
                stroke="#1E1E1E"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
             
        {ShowPop && (
          <ul>
            <div className="pophead" style={{ background: 'gray', border: "none" ,  zIndex: "9999", }} ref={submenuRef}>
              <div style={{
                boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)',
                backgroundColor: 'white',
                border: '5px solid #ccc',
                  zIndex: "9999",
                height: "20vh",
                borderRadius: "10px",
                background: '#F1F1F1'
              }}>
                <li className="mt-2" style={{
                  fontSize: '18px',
                  fontWeight: 'bold',
                  color: 'black',
                  listStyle: "none",
                  marginLeft: "-20px"
                }}>
                  HrmsId:- {Hrms}
                </li>
                <hr />
                <ul>
                  <li>
                    <a className="dropdown-item" href="/ChangePassword" style={{
                      fontSize: '16px',
                      fontFamily: '"Arial", sans-serif',
                      marginLeft: "-20px"
                    }}>
                      <i className="fa-solid fa-lock me-2" style={{ width: '30px' }}></i> Change Password
                    </a>
                  </li>
                  <li onClick={Logout} style={{ marginLeft: "-40px", cursor: 'pointer' }}>
                    <svg width="20" height="20" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10 26H4.66667C3.95942 26 3.28115 25.719 2.78105 25.219C2.28095 24.7189 2 24.0406 2 23.3333V4.66667C2 3.95942 2.28095 3.28115 2.78105 2.78105C3.28115 2.28095 3.95942 2 4.66667 2H10M19.3333 20.6667L26 14M26 14L19.3333 7.33333M26 14H10"
                        stroke="#1E1E1E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <i className="fa-solid fa-address-card me-2" style={{ width: '30px' }}></i> Logout
                  </li>
                </ul>
              </div>
            </div>
          </ul>
        )}
          </div>
    
        </div>

      </div>
    </div>
  );
}

export default Header;