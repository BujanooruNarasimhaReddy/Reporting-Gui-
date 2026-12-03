import React, { useState, useEffect } from 'react';
import { baseurlotp } from '../../components/Baseurl';
import '../../pages/Changepass.css';
import { Link } from 'react-router-dom';
import pyrologo from '../../components/images/Figmapyro.png'
import { getRouterUrl, getDburl } from '../../components/configloader';

const ChangePass = () => {
  const oldPassword = localStorage.getItem('password')?.replace(/"/g, '');
  const storedUsername = localStorage.getItem('Username') || '';
  
  const [message, setMessage] = useState("");
  const [input, setInput] = useState({
    hrmsId: storedUsername,
    newPassword: '',
    oldPassword: oldPassword,
    ConfirmPassword: '',
    operation: 'Update_Password',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [passwordError, setPasswordError] = useState({});
  const [otp, setOtp] = useState('');
  const [otpmessage, setOtpMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [showPopup1, setShowPopup1] = useState(false);
  const [changePasswordMessage, setChangePasswordMessage] = useState('');
  const [confirmMessage, setConfirmMessage] = useState('');
  const [password1, setPassword1] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60);
  const [otppop, setOtppop] = useState(false);
  const [mobileNumber, setMobileNumber] = useState('');

  // Mask mobile number
  const last4Digits = input.hrmsId ? input.hrmsId.slice(-4) : '';
  const maskedNumber = input.hrmsId ? last4Digits.padStart(input.hrmsId.length, "*") : '';

  useEffect(() => {
    if (timerActive && seconds > 0) {
      const timerId = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timerId);
    } else if (seconds === 0) {
      setTimerActive(false);
    }
  }, [timerActive, seconds]);

  const handleOtpChange = (e) => {
    setOtp(e.target.value.replace(/\D/g, ''));
  };

  const [routerUrl, setRouterUrl] = useState("");
  const [dbUrl, setDbUrl] = useState("");

  useEffect(() => {
    const fetchRouterUrl = async () => {
      try {
        const url = await getRouterUrl();
        const dbUrl = await getDburl();
        setRouterUrl(url);
        setDbUrl(dbUrl);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };

    fetchRouterUrl();
  }, []);

  // Step 1: Validate user and get mobile number
  const validateUser = async () => {
    console.log('Validating user with HRMS ID:', input.hrmsId);
    
    // Check if hrmsId is not empty
    if (!input.hrmsId || input.hrmsId.trim() === '') {
      setMessage("HRMS ID is required.");
      return false;
    }
    
    try {
      const response = await fetch(
        `${routerUrl}/ctopup-api-reports/forgetPassword?hrmsId=${encodeURIComponent(input.hrmsId)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        }
      );

      const data = await response.json();
      console.log('Validation response:', data);
      
      setMessage(data.message);
      
      if (data.status === 200 && data.data && data.data.mobileNumber) {
        // Store mobile number from API response
        const userMobileNumber = data.data.mobileNumber;
        setMobileNumber(userMobileNumber);
        localStorage.setItem('mobileNumber', userMobileNumber);
        localStorage.setItem('hrmsid', data.data.hrmsid);
        
        setMessage(''); // Clear any error messages
        
        // Step 2: Send OTP with the retrieved mobile number
        await fetchSendOtp(userMobileNumber);
        return true;
      } else {
        setShowPopup1(true);
        setChangePasswordMessage(data.message || "User verification failed");
        return false;
      }
    } catch (error) {
      console.error('Error validating user:', error);
      setShowPopup1(true);
      setChangePasswordMessage('Server error. Please try again later.');
      return false;
    }
  };

  // Step 2: Send OTP
  const fetchSendOtp = async (mobileNum) => {
    console.log('Sending OTP to mobile:', mobileNum);
    
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    };
    
    try {
      const response = await fetch(
        `${dbUrl}/masterdata-db-api/otpGenerate?msisdn=${mobileNum}&operation=changepassword`,
        OPTIONS
      );
      
      const data = await response.json();
      console.log('OTP send response:', data);
      
      setOtpMessage(data.message);
      
      if (data.status === 200) {
        setShowPopup(true);
        setTimerActive(true);
        setSeconds(60);
        return true;
      } else {
        setOtp("");
        setShowPopup(false);
        setChangePasswordMessage(data.message || "Failed to send OTP");
        setShowPopup1(true);
        return false;
      }
    } catch (error) {
      console.error('Error fetching OTP:', error);
      setChangePasswordMessage('Error sending OTP. Please try again.');
      setShowPopup1(true);
      return false;
    }
  };

// In the fetchValidateOtp function, update the error handling section:

const fetchValidateOtp = async () => {
  if (!mobileNumber) {
    setMessage("Mobile number not found. Please try again.");
    return false;
  }

  const OPTIONS = { 
    method: 'POST', 
    headers: { 'Content-Type': 'application/json' } 
  };
  
  try {
    const response = await fetch(
      `${dbUrl}/masterdata-db-api/validateOtp?otp=${otp}&operation=changepassword&msisdn=${mobileNumber}`,
      OPTIONS
    );
    
    const data = await response.json();
    console.log('OTP validation response:', data);
    
    // Set the OTP message from API response
    setOtpMessage(data.message);
    
    if (data.status === 200) {
      // OTP validated successfully
      // Step 4: Change password
      await fetchChangePassword();
         setOtppop(true);
      setShowPopup(false);
   
      return true;
    }  else {
        setMessage(data.message)
        setOtp("")
         
        setShowPopup(true);
      }
  } catch (error) {
    console.error('Error validating OTP:', error);
    setOtpMessage("Error validating OTP. Please try again.");
    return false;
  }
};

// And in the JSX where you show the OTP message, make sure it's displayed:



  // Step 4: Change password
  const fetchChangePassword = async () => {
    try {
      const payload = {
        hrmsId: input.hrmsId,
        newPassword: input.newPassword,
        oldPassword: input.oldPassword,
        operation: 'Update_Password'
      };

      console.log('Changing password with payload:', payload);
      
      const res = await fetch(`${routerUrl}/ctopup-api-reports/changePassword`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log('Change password response:', data);

      setChangePasswordMessage(data.message);
      setShowPopup1(true);

    } catch (err) {
      console.error('Error changing password:', err);
      setChangePasswordMessage('Error changing password');
      setShowPopup1(true);
    }
  };

  const handleChange2 = (e) => {
    const { name, value } = e.target;
    let processedValue = value.trim();
    
    if (name === 'newPassword' || name === 'ConfirmPassword') {
      const regexCapital = /[A-Z]/;
      const regexNumber = /\d/;
      const regexSpecial = /[!@#$%^&*(),.?":{}|<>]/;
      const regexMinLength = /^.{8,}$/;

      const hasCapital = regexCapital.test(value);
      const hasNumber = regexNumber.test(value);
      const hasSpecial = regexSpecial.test(value);
      const hasMinLength = regexMinLength.test(value);

      const errorMessages = [
        !hasCapital && 'Contains at least 1 upper case letter (A-Z)',
        !hasNumber && 'One number (0-9)',
        !hasSpecial && 'One symbol ($%&^*@#)',
        !hasMinLength && 'Contains at least 8 characters',
      ].filter(Boolean).join(' ');

      setPasswordError((prev) => ({ ...prev, [name]: errorMessages }));
    } 
    
    else if (name === 'hrmsId') {
      // Allow only numbers for HRMS ID
      processedValue = value.replace(/\D/g, "");
      processedValue = processedValue.slice(0, 15);
      setPasswordError((prev) => ({
        ...prev,
        [name]: processedValue ? '' : 'HRMS ID is required'
      }));
    }

    setInput((prev) => ({ ...prev, [name]: processedValue }));
  };

  const handleMobileNumberSubmit = async (e) => {
    e.preventDefault();

    // Step 1: Validate required fields
    if (
      !input.hrmsId?.trim() ||
      !input.oldPassword?.trim() ||
      !input.newPassword?.trim() ||
      !input.ConfirmPassword?.trim()
    ) {
      setConfirmMessage("All fields are required.");
      setPassword1(true);
      return;
    }

    // Step 2: Check if old and new password are the same
    if (input.oldPassword === input.newPassword) {
      setConfirmMessage("New Password should not be the same as Old Password");
      setPassword1(true);
      return;
    }

    // Step 3: Check if newPassword matches confirmPassword
    if (input.newPassword !== input.ConfirmPassword) {
      setConfirmMessage("New Password and Confirm Password should be the same");
      setPassword1(true);
      return;
    }

    // Step 4: Check for password error
    if (passwordError.newPassword) {
      setConfirmMessage("Please fix password errors.");
      setPassword1(true);
      return;
    }

    // ✅ All good → Start the flow
    setIsSubmitting(true);
    setPassword1(false);
    setMessage(""); // Clear previous messages
    
    // Step 1: Validate user and get mobile number
    await validateUser();
    setIsSubmitting(false);
  };

  const handleClosePopup = async (e) => {
    e.preventDefault();
    if (otp !== '') {
      await fetchValidateOtp();
      setOtppop("");
    } else {
      setOtpMessage("");
      setMessage("OTP is required");
    }
  };

  const handleCancelPopup = () => {
    setOtp("");
    setShowPopup(false);
    setMessage("");
    setTimerActive(false);
    setIsSubmitting(false);
  };

  const handleOkPopup = () => {
    setShowPopup1(false);
    setOtp("");
    setTimerActive(false);
    setIsSubmitting(false);
    if (changePasswordMessage.includes("success") || changePasswordMessage.includes("Success")) {
      window.location.href = '/';
    }
  };

  const ResendOtp = () => {
    setOtp("");
    setSeconds(60);
    setTimerActive(true);
    setMessage("");
    setOtppop("");
    if (mobileNumber) {
      fetchSendOtp(mobileNumber);
    }
  };

  return (
    <>
      <div className="d-flex justify-content-center " style={{     
        minHeight: "110vh",
        height: "100vh",
        paddingBottom: "70px",
        display: "flex",
        background: "rgb(240 244 249)",
        alignItems: "center",
        overflow: "hidden",
        justifyContent: "center",
        fontFamily: "Roboto",
      }}>
        <div style={{
          maxWidth: "900px",
          height: "450px",
          margin: "0 auto",          
          background: "white",
          padding: "20px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
        }}>
          <h2 style={{ textAlign: "center", color: "#fc692a" }}>
            Update Password
          </h2>
          
          <form className='d-flex' onSubmit={handleMobileNumberSubmit}>
            <div className="" style={{ padding: "30px" }}>
              <img className='image' src={pyrologo} alt="Pyro Logo" />
              <h2 className="mt-3" style={{ fontWeight: 200 }}>
                Find Your Password
              </h2>
              <p className="mt-3">
                Enter Your Hrms Id and User name For Recovery
              </p>
            </div>

            <div className="mx-2 mt-2 d-flex flex-column justify-content-center" style={{ padding: "30px" }}>
              <label className="form-label">
                Hrms Id <span style={{ color: '#fc692a' }}>*</span>
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control"
                    name="hrmsId"
                    value={input.hrmsId}
                    disabled={showPopup || showPopup1 || isSubmitting}
                    onChange={handleChange2}
                    placeholder="Enter Hrms Id"
                    required
                  />
                </div>
                {passwordError.hrmsId && <small style={{ color: '#fc692a' }}>{passwordError.hrmsId}</small>}
              </label>

              <label className="form-label">
                New Password <span style={{ color: '#fc692a' }}>*</span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-control"
                  name="newPassword"
                  value={input.newPassword}
                  disabled={showPopup || showPopup1 || isSubmitting}
                  onChange={handleChange2}
                  placeholder="Enter New Password"
                  required
                />
                {passwordError.newPassword && <small style={{ color: '#fc692a' }}>{passwordError.newPassword}</small>}
              </label>

              <label className="form-label">
                Confirm Password <span style={{ color: '#fc692a' }}>*</span>
                <input
                  type="password"
                  className="form-control"
                  name="ConfirmPassword"
                  value={input.ConfirmPassword}
                  onChange={handleChange2}
                  disabled={showPopup || showPopup1 || isSubmitting}
                  placeholder="Confirm New Password"
                  required
                />
              </label>
              
              {message && <small style={{ color: '#fc692a', display: 'block', marginTop: '10px' }}>{message}</small>}
              {password1 && <small style={{ color: '#fc692a' }}>{confirmMessage}</small>}
              
              <div className='d-flex mt-3'>
                <button 
                  className='border-0 rounded text-white me-2 px-2 py-2' 
                  type='submit' 
                  style={{ background: '#fc692a' }}
                  disabled={showPopup1 || isSubmitting}
                >
                  {isSubmitting ? 'Processing...' : 'Submit'}
                </button>
                
                <button className='border-0 rounded text-white px-2 py-2' style={{ background: '#fc692a', height: "6vh" }}>
                  <Link className="text-white" style={{ textDecoration: 'none' }} to="/">Cancel</Link>
                </button>
              </div>
            </div>
          </form>
           {showPopup && (
            <div className="popup">
              <form className="popup-content p-2">
                <label className="form-label d-flex align-items-center ms-3">
                  Enter Otp Received for the {maskedNumber}
                </label>
                <input
                  className="form-input   w-90"
                  type="tel"
                  placeholder="Enter Otp Number"
                  required
                  name="otp"
                  maxLength={8}
                  onChange={handleOtpChange}
                  value={otp}
             
                />
                <span style={{ color:"#fc692a", textAlign: "center" }}>
                  {message}
                </span>
                <div className="d-flex justify-content-between align-items-center mt-1">
                  {timerActive ? (
                    <div className="timer m-1 ">
                      Time Remaining: {Math.floor(seconds / 60)}:
                      {seconds % 60 < 10 ? `0${seconds % 60}` : seconds % 60}
                    </div>
                  ) : (
                    <span
                      style={{
                        textDecoration: "underline",
                        color: "blue",
                        cursor: "pointer",
                      }}
                      onClick={ResendOtp}
                    >
                      Resend OTP
                    </span>
                  )}
                  {otppop ? (
                    <span style={{ color: "#fc692a", textAlign: "center" }}>
                      {otpmessage}
                    </span>
                  ) : (
                    ""
                  )}
                </div>

                <div className="d-flex justify-content-end mt-2">
                  <button
                    className="border-0 rounded text-white m-1 primary"
                    onClick={handleClosePopup} 
                
                  >
                    Submit
                  </button>
                  <button
                    className="border-0 rounded text-white m-1 danger"
                    onClick={handleCancelPopup}
                     
                  >
                    Cancel
                  </button>
                </div>
      
              </form>
            </div>
          )}

          {showPopup1 && (
            <div className="popup" style={{ marginLeft: "-200px", width: '350px' }}>
              <div className="popup-content d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
                <p>{changePasswordMessage}</p>
                <button
                  className='border-0 rounded text-white m-3'
                  onClick={handleOkPopup}
                  style={{ background: '#fc692a' }}
                >
                  Ok
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ChangePass;