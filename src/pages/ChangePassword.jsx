import React, { useState, useEffect } from "react";
import Sidebar from '../components/sidebar/Sidebar';
import { getRouterUrl } from '../components/configloader';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';

function ChangePassword() {
  let hrmsId = sessionStorage.getItem('uname');
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState(false);
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formdata, setformData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmpassword: '',
    operation: 'CHANGE_PASSWORD',
  });
  
  const changeHandler = (e) => {
    setformData({ ...formdata, [e.target.name]: e.target.value })
  }
  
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
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formdata.confirmpassword === formdata.newPassword) {
      let bodydata = {
        hrmsId: hrmsId,
        oldPassword: formdata.oldPassword + "",
        newPassword: formdata.newPassword + "",
        operation: "CHANGE_PASSWORD",
      }
      const response = await fetch(routerUrl + '/ctopup-api-reports/changePassword', {
        dataType: "json",
        headers: {
          'Content-Type': 'application/json',
        },
        method: 'POST',
        body: JSON.stringify(bodydata)
      })
      const respdata = await response.json();
      setMessage(respdata.message);
      setShowPopup(true);
    } else {
      setShowPopup(true);
      setMessage("Confirm password and new password didn't match");
    }
  }
  
  const handleOkPopup = () => {
    setShowPopup(false);
    
    // Check if password change was successful
    if (message === "Password changed successfully" || 
        message.includes("success")) {
      // Clear session storage
      sessionStorage.clear();
      // Redirect to login page
      window.location.href = "/login";
    } else {
      // Reset form on error
      setformData({
        oldPassword: '',
        newPassword: '',
        confirmpassword: '',
        operation: 'CHANGE_PASSWORD',
      });
    }
  }
  
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        overflowY: "auto",
        marginTop: "55px",
        marginLeft: "70px",
        position: "relative"
      }}
    >
      <div
        className="card shadow"
        style={{
          width: '90%',
          maxWidth: '500px',
          marginTop: "50px",
          border: '1px solid #ddd',
          borderRadius: '10px',
          backgroundColor: '#fff',
          padding: "0",
          position: "relative"
        }}
      >
        <Sidebar />
        
        {/* Card Header */}
        <div style={{ 
          padding: '15px 20px',
          borderBottom: '1px solid #dee2e6',
          backgroundColor: '#f8f9fa',
          borderTopLeftRadius: '10px',
          borderTopRightRadius: '10px',
          backgroundColor: "#fc692a",
        }}>
          <h4 style={{ margin: 0, color: '#f8f9fa', textAlign: 'center' }}>Change Password</h4>
        </div>
        
        {/* Card Body */}
        <div style={{ padding: '20px', position: 'relative' }}>
          <form onSubmit={handleSubmit}>
            {/* Old Password Field */}
            <div style={{ marginBottom: '20px', textAlign: 'center' }}>
              <label 
                htmlFor="oldPassword" 
                style={{ 
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 'normal',
                  color: '#333',
                  textAlign: 'left',
                  marginLeft: 'auto',
                  marginRight: 'auto',
                  width: '70%'
                }}
              >
                Old Password <span style={{ color: "#fc692a" }}>*</span>
              </label>
              <div style={{ position: 'relative', width: '70%', margin: '0 auto' }}>
                <input
                  type={showOldPassword ? "text" : "password"}
                  id="oldPassword"
                  name="oldPassword"
                  value={formdata.oldPassword}
                  placeholder="Enter Old Password"
                  onChange={changeHandler}
                  required
                  style={{
                    width: '100%',
                    padding: '8px 35px 8px 12px',
                    border: '1px solid #ced4da',
                    borderRadius: '4px',
                    fontSize: '14px',
                    boxSizing: 'border-box'
                  }}
                />
                <FontAwesomeIcon
                  icon={showOldPassword ? faEyeSlash : faEye}
                  onClick={() => setShowOldPassword(!showOldPassword)}
                  style={{
                    position: 'absolute',
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    cursor: 'pointer',
                    color: '#666'
                  }}
                  title={showOldPassword ? "Hide password" : "Show password"}
                />
              </div>
            </div>

            {/* New Password Field */}
            <div style={{ marginBottom: '20px', textAlign: 'center' }}>
              <label 
                htmlFor="newPassword" 
                style={{ 
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 'normal',
                  color: '#333',
                  textAlign: 'left',
                  marginLeft: 'auto',
                  marginRight: 'auto',
                  width: '70%'
                }}
              >
                New Password <span style={{ color: "#fc692a" }}>*</span>
              </label>
              <div style={{ position: 'relative', width: '70%', margin: '0 auto' }}>
                <input
                  type={showNewPassword ? "text" : "password"}
                  id="newPassword"
                  name="newPassword"
                  value={formdata.newPassword}
                  placeholder="Enter New Password"
                  onChange={changeHandler}
                  required
                  style={{
                    width: '100%',
                    padding: '8px 35px 8px 12px',
                    border: '1px solid #ced4da',
                    borderRadius: '4px',
                    fontSize: '14px',
                    boxSizing: 'border-box'
                  }}
                />
                <FontAwesomeIcon
                  icon={showNewPassword ? faEyeSlash : faEye}
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  style={{
                    position: 'absolute',
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    cursor: 'pointer',
                    color: '#666'
                  }}
                  title={showNewPassword ? "Hide password" : "Show password"}
                />
              </div>
            </div>

            {/* Confirm Password Field */}
            <div style={{ marginBottom: '30px', textAlign: 'center' }}>
              <label 
                htmlFor="confirmPassword" 
                style={{ 
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 'normal',
                  color: '#333',
                  textAlign: 'left',
                  marginLeft: 'auto',
                  marginRight: 'auto',
                  width: '70%'
                }}
              >
                Confirm Password <span style={{ color: "#fc692a" }}>*</span>
              </label>
              <div style={{ position: 'relative', width: '70%', margin: '0 auto' }}>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmpassword"
                  value={formdata.confirmpassword}
                  placeholder="Enter Confirm Password"
                  onChange={changeHandler}
                  required
                  style={{
                    width: '100%',
                    padding: '8px 35px 8px 12px',
                    border: '1px solid #ced4da',
                    borderRadius: '4px',
                    fontSize: '14px',
                    boxSizing: 'border-box'
                  }}
                />
                <FontAwesomeIcon
                  icon={showConfirmPassword ? faEyeSlash : faEye}
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={{
                    position: 'absolute',
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    cursor: 'pointer',
                    color: '#666'
                  }}
                  title={showConfirmPassword ? "Hide password" : "Show password"}
                />
              </div>
            </div>

            {/* Buttons */}
            <div style={{ 
              display: 'flex', 
              gap: '10px',
              marginBottom: '20px',
              justifyContent: 'center'
            }}>
              <button
                type="submit"
                style={{
                  backgroundColor: "#fc692a",
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '8px 20px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                Submit
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                style={{
                  backgroundColor: "#fc692a",
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '8px 20px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                Cancel
              </button>
            </div>
          </form>

          {/* Popup Message - Centered Overlay */}
          {showPopup && (
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              zIndex: 1000,
              borderRadius: '10px'
            }}>
              <div
                style={{
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
                  border: '1px solid #fc692a',
                  padding: "30px 40px",
                  borderRadius: "8px",
                  backgroundColor: '#fff',
                  textAlign: 'center',
                  minWidth: '300px'
                }}
              >
                <p style={{ 
                  margin: '0 0 20px 0', 
                  fontSize: '16px',
                  color: '#333'
                }}>
                  {message}
                </p>
                <button
                  onClick={handleOkPopup}
                  style={{
                    backgroundColor: "#fc692a",
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '8px 30px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  OK
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ChangePassword;