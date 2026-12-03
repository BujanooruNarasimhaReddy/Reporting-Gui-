// import React, { useState, useEffect } from "react";
// import { getRouterUrl, getDburl } from "../components/configloader";
// import { useLocation } from "react-router-dom";
// import image1 from "../components/images/pyrologo.png";

// const ResetPassword = () => {
//   const location = useLocation();
//   const { hrmsId, mobileNumber } = location.state || {};

//   // States
//     const [msisdn, setMsisdn] = useState("");
//   const [otp, setOtp] = useState("");
//   const [showPopup, setShowPopup] = useState(false);
//   const [showPopup2, setShowPopup2] = useState(false);
//   const [newPassword, setNewPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [errors, setErrors] = useState({});
//   const [passwordError, setPasswordError] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [otpmessage, setOtpMessage] = useState("");
//   const [otppop, setOtppop] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [message, setMessage] = useState("");
//   const [dbUrl, setDbUrl] = useState("");
//   const [routerUrl, setRouterUrl] = useState("");

//   // Timer
//   const [timerActive, setTimerActive] = useState(false);
//   const [seconds, setSeconds] = useState(60);

//   // Mobile number
//   const Mobile_Number = localStorage.getItem("mobileNumber") || "";
//   const cleanedPhoneNumber = Mobile_Number.replace(/"/g, "").trim();
//   const last4Digits = Mobile_Number.slice(-4);
//   const maskedNumber = last4Digits.padStart(Mobile_Number.length, "*");

//   // Fetch URLs on mount
//   useEffect(() => {
//     const fetchUrls = async () => {
//       try {
//         const url = await getRouterUrl();
//         const db = await getDburl();
//         setRouterUrl(url);
//         setDbUrl(db);
//       } catch (error) {
//         console.error("Error fetching URLs:", error);
//       }
//     };
//     fetchUrls();
//   }, []);

//   // Timer logic
// useEffect(() => {
//     if (timerActive && seconds > 0) {
//       const timerId = setInterval(() => {
//         setSeconds(prevSeconds => prevSeconds - 1);
//       }, 1000);
//       return () => clearInterval(timerId);
//     } else {
//       setTimerActive(false);
//     }
//   }, [timerActive, seconds]);
 

//   // ✅ Step 1 - Validate Password and Generate OTP
// const changePassword = async (event) => {
//   event.preventDefault();

//   // ✅ Clear previous errors at the start
//   setErrors({});
//   setPasswordError({});

//   const newErrors = {};

//   // Validate empty fields
//   if (!newPassword.trim()) newErrors.newPassword = "New password is required";
//   if (!confirmPassword.trim()) newErrors.confirmPassword = "Confirm password is required";

//   if (Object.keys(newErrors).length > 0) {
//     setErrors(newErrors);
//     return;
//   }

//   // Validate password mismatch
//   if (newPassword !== confirmPassword) {
//     setPasswordError({ confirmPassword: "New password and confirm password do not match." });
//     return;
//   }

//   // Validate password strength
//   const capitalLetter = /[A-Z]/;
//   const number = /[0-9]/;
//   const specialSymbol = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/;

//   const hasCapital = capitalLetter.test(newPassword);
//   const hasNumber = number.test(newPassword);
//   const hasSpecial = specialSymbol.test(newPassword);
//   const hasMinLength = newPassword.length >= 8;

//   if (!hasCapital || !hasNumber || !hasSpecial || !hasMinLength) {
//     setPasswordError({
//       newPassword:
//         (!hasCapital ? "At least one uppercase letter (A-Z). " : "") +
//         (!hasNumber ? "At least one number (0-9). " : "") +
//         (!hasSpecial ? "At least one special character (!@#$%^&*). " : "") +
//         (!hasMinLength ? "At least 8 characters long. " : ""),
//     });
//     return;
//   }

//   // ✅ Generate OTP
//   await generateOTP();
// };


//   // ✅ Step 2 - Generate OTP
//   const generateOTP = async () => {
//     try {
//       const response = await fetch(
//         `${dbUrl}/masterdata-db-api/sendOtp?msisdn=${cleanedPhoneNumber}&operation=Reports_login`,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             msisdn: cleanedPhoneNumber,
//             operation: "10069",
//             topic: "Forget_Password",
//           }),
//         }
//       );

//       const data = await response.json();
//       setOtpMessage(data.message);
//       if (data.status === 200) {
//         setShowPopup(true);
//         setTimerActive(true);
//       } else {
//         setOtp("");
//       setShowPopup(false);
//       }
//     } catch (error) {
//       console.error("Error generating OTP:", error);
//     }
//   };

//   // ✅ Step 3 - Validate OTP and Change Password
//   const fetchValidateOtp = async () => {
//     try {
//       const response = await fetch(
//         `${dbUrl}/masterdata-db-api/checkOtp?otp=${otp}&operation=10069&msisdn=${cleanedPhoneNumber}&type=Reset_Password`,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//         }
//       );

//       const data = await response.json();
//   setOtpMessage(data.message);
//       if (data.status === 200) {
//       finalChangePassword();
//         setOtppop(false);
//         setShowPopup(false);
//       } else {
//         setMessage(data.message)
//         setOtp("")
         
//         setShowPopup(true);
//       }
//     } catch (error) {
//       console.error("Error validating OTP:", error);
//     }
//   };

//   // ✅ Step 4 - Final Change Password
//   const finalChangePassword = async () => {
//       const uname = localStorage.getItem('hrmsid');
//   console.log('uname from localStorage:', uname);
//     try {
//       const OPTIONS = {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           operation: "FORGET_PASSWORD",
//           hrmsId: uname,
//           newPassword,
//           confirmPassword,
//         }),
//       };

//       const response = await fetch(`${routerUrl}/ctopup-api-reports/changePassword`, OPTIONS);
//       const data = await response.json();

//       setMessage(data.message);
//       setShowPopup2(true);

//       if (data.status === 200) {
//         setTimeout(() => {
//           window.location.href = "/Login";
//         }, 2000);
//       }
//     } catch (error) {
//       console.error("Error changing password:", error);
//       setMessage("Server error. Try again later.");
//       setShowPopup2(true);
//     }
//   };

//   // ✅ Resend OTP
//   const ResendOtp = () => {
//     setTimerActive(true);
//     setSeconds(60);
//     generateOTP();
//     setOtp("");
//     setOtpMessage("");
//     setMessage("");
//   };

//   // ✅ Popup Handlers
//   const handleOkPopup1 = () => {

// setShowPopup2(false);
// window.location.href="/Login"
//   }
    
//   const handleCancelPopup = () => {
//     window.location.reload();
//   };
//   const handleOtpChange = (e) => {
//     const { value } = e.target;
//     const processedValue = value.replace(/\D/g, "").slice(0, 8);
//     setOtp(processedValue);
//   };
 

//   const handleClosePopup = (e) => {
//     e.preventDefault();
    
//     if (otp !== "") {
//       fetchValidateOtp();
//       setMessage("");
//     } else {
//    setOtpMessage("");
//       setMessage("Otp is required");
//     }
//   };

 

//   return (
//     <div className="container mt-5">
//       <div
//         className="reset-card"
//         style={{
//           background: "#fff",
//           padding: "30px",
//           borderRadius: "20px",
//           border: "2px solid #fc692a",
//           boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
//           maxWidth: "800px",
//           margin: "150px auto",
//         }}
//       >
//         <form onSubmit={changePassword} className="d-flex">
//           <div style={{ paddingRight: "30px" }}>
//             <img className="image mt-2" src={image1} alt="Pyro Logo" />
//             <h1 className="mt-4" style={{ fontWeight: 200 }}>
//               Reset Your Password
//             </h1>
//             <p className="mt-4">Enter New Password And Confirm Password For Reset</p>
//           </div>

//           <div className="mt-2 ms-3 d-flex flex-column justify-content-center" style={{ flex: 1 }}>
//             {/* New Password */}
//             <label className="form-label col-10">
//               New Password <span style={{ color: "#fc692a" }}> *</span>
//               <div className="input-group ">
//                <input
//   className="form-input w-75"
//   type={showPassword ? "text" : "password"}
//   placeholder="Enter New Password"
//   disabled={showPopup2}
//   value={newPassword}
//   onChange={(e) => {
//     setNewPassword(e.target.value.slice(0, 50));
//     setErrors((prev) => ({ ...prev, newPassword: "" }));      // Clear empty field error
//     setPasswordError((prev) => ({ ...prev, newPassword: "" })); // Clear strength error
//   }}
// />
//                 <i
//                   className={`fa ${showPassword ? "fa-eye" : "fa-eye-slash"} eye-iconees`}
//                   onClick={() => setShowPassword(!showPassword)}
//                   style={{ cursor: "pointer" }}
//                 ></i>
//               </div>
//               {errors.newPassword && <p style={{ color: "#fc692a" }}>{errors.newPassword}</p>}
//               {passwordError.newPassword && <p style={{ color: "#fc692a" }}>{passwordError.newPassword}</p>}
//             </label>

//             {/* Confirm Password */}
//             <label className="form-label mt-1 col-10">
//               Confirm Password <span style={{ color: "#fc692a" }}> *</span>
//               <div className="input-group" style={{ position: "relative" }}>
               
// <input
//   className="form-input"
//   type={showConfirmPassword ? "text" : "password"}
//   placeholder="Enter Confirm Password"
//   disabled={showPopup2}
//   value={confirmPassword}
//   onChange={(e) => {
//     setConfirmPassword(e.target.value.slice(0, 50));
//     setErrors((prev) => ({ ...prev, confirmPassword: "" }));      // Clear empty field error
//     setPasswordError((prev) => ({ ...prev, confirmPassword: "" })); // Clear mismatch error
//   }}
// />
//                 <i
//                   className={`fa ${showConfirmPassword ? "fa-eye" : "fa-eye-slash"} eye-iconees`}
//                   onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                   style={{
//                     cursor: "pointer",
//                     position: "absolute",
//                     right: "10px",
//                     top: "50%",
//                     transform: "translateY(-50%)",
//                   }}
//                 ></i>
//               </div>
//               {errors.confirmPassword && <p style={{ color: "#fc692a" }}>{errors.confirmPassword}</p>}
//               {passwordError.confirmPassword && <p style={{ color: "#fc692a" }}>{passwordError.confirmPassword}</p>}
//             </label>

//             {/* Buttons */}
//             <div className="d-flex justify-content-center mt-3" style={{marginRight:"180px"}}>
//               <button
//                 className="btn w-28 mb-1 me-2"
//                 style={{ background: "#fc692a", color: "#fff", height: "6vh" }}
//                 type="submit"
//               >
//                 {isSubmitting ? "Submitting..." : "Submit"}
//               </button>
//               <button
//                 className="btn w-28 mb-1"
//                 style={{ background: "#fc692a", color: "#fff", height: "6vh" }}
//                 type="button"
//                 onClick={handleCancelPopup}
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
  
//                         {showPopup2 && (
//       <div className="popup mt-5" style={{width: '350px', marginLeft: '-150px', }}>
//                       <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 10px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
//                         <p>{message}</p>
//                         <button
//                           className='border-0 rounded text-white m-3 '
//                           onClick={handleOkPopup1}>OK</button>
//                       </div>
//                     </div>
//               )}
//         </form>

//              {showPopup && (
//             <div className="popup">
//               <form className="popup-content p-2">
//                 <label className="form-label d-flex align-items-center ms-3">
//                   Enter Otp Received for the {maskedNumber}
//                 </label>
//                 <input
//                   className="form-input   w-90"
//                   type="tel"
//                   placeholder="Enter Otp Number"
//                   required
//                   name="otp"
//                   maxLength={8}
//                   onChange={handleOtpChange}
//                   value={otp}
             
//                 />
//                 <span style={{ color:"#fc692a", textAlign: "center" }}>
//                   {message}
//                 </span>
//                 <div className="d-flex justify-content-between align-items-center mt-1">
//                   {timerActive ? (
//                     <div className="timer m-1 ">
//                       Time Remaining: {Math.floor(seconds / 60)}:
//                       {seconds % 60 < 10 ? `0${seconds % 60}` : seconds % 60}
//                     </div>
//                   ) : (
//                     <span
//                       style={{
//                         textDecoration: "underline",
//                         color: "blue",
//                         cursor: "pointer",
//                       }}
//                       onClick={ResendOtp}
//                     >
//                       Resend OTP
//                     </span>
//                   )}
//                   {otppop ? (
//                     <span style={{ color: "#fc692a", textAlign: "center" }}>
//                       {otpmessage}
//                     </span>
//                   ) : (
//                     ""
//                   )}
//                 </div>

//                 <div className="d-flex justify-content-end mt-2">
//                   <button
//                     className="border-0 rounded text-white m-1 primary"
//                     onClick={handleClosePopup} 
//                     disabled={showPopup2}
//                   >
//                     Submit
//                   </button>
//                   <button
//                     className="border-0 rounded text-white m-1 danger"
//                     onClick={handleCancelPopup}
//                           disabled={showPopup2}
//                   >
//                     Cancel
//                   </button>
//                 </div>
      
//               </form>
//             </div>
//           )}
       
       
//       </div>
//     </div>
//   );
// };

// export default ResetPassword;













import React, { useState, useEffect } from "react";
import { getRouterUrl, getDburl } from "../components/configloader";
import { useLocation } from "react-router-dom";
import image1 from "../components/images/pyrologo.png";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';

const ResetPassword = () => {
  const location = useLocation();
  const { hrmsId, mobileNumber } = location.state || {};

  // States
    const [msisdn, setMsisdn] = useState("");
  const [otp, setOtp] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [showPopup2, setShowPopup2] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [passwordError, setPasswordError] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [otpmessage, setOtpMessage] = useState("");
  const [otppop, setOtppop] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [dbUrl, setDbUrl] = useState("");
  const [routerUrl, setRouterUrl] = useState("");

  // Timer
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60);

  // Mobile number
  const Mobile_Number = localStorage.getItem("mobileNumber") || "";
  const cleanedPhoneNumber = Mobile_Number.replace(/"/g, "").trim();
  const last4Digits = Mobile_Number.slice(-4);
  const maskedNumber = last4Digits.padStart(Mobile_Number.length, "*");

  // Fetch URLs on mount
  useEffect(() => {
    const fetchUrls = async () => {
      try {
        const url = await getRouterUrl();
        const db = await getDburl();
        setRouterUrl(url);
        setDbUrl(db);
      } catch (error) {
        console.error("Error fetching URLs:", error);
      }
    };
    fetchUrls();
  }, []);

  // Timer logic
useEffect(() => {
    if (timerActive && seconds > 0) {
      const timerId = setInterval(() => {
        setSeconds(prevSeconds => prevSeconds - 1);
      }, 1000);
      return () => clearInterval(timerId);
    } else {
      setTimerActive(false);
    }
  }, [timerActive, seconds]);
 

  // ✅ Step 1 - Validate Password and Generate OTP
const changePassword = async (event) => {
  event.preventDefault();

  // ✅ Clear previous errors at the start
  setErrors({});
  setPasswordError({});

  const newErrors = {};

  // Validate empty fields
  if (!newPassword.trim()) newErrors.newPassword = "New password is required";
  if (!confirmPassword.trim()) newErrors.confirmPassword = "Confirm password is required";

  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  // Validate password mismatch
  if (newPassword !== confirmPassword) {
    setPasswordError({ confirmPassword: "New password and confirm password do not match." });
    return;
  }

  // Validate password strength
  const capitalLetter = /[A-Z]/;
  const number = /[0-9]/;
  const specialSymbol = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/;

  const hasCapital = capitalLetter.test(newPassword);
  const hasNumber = number.test(newPassword);
  const hasSpecial = specialSymbol.test(newPassword);
  const hasMinLength = newPassword.length >= 8;

  if (!hasCapital || !hasNumber || !hasSpecial || !hasMinLength) {
    setPasswordError({
      newPassword:
        (!hasCapital ? "At least one uppercase letter (A-Z). " : "") +
        (!hasNumber ? "At least one number (0-9). " : "") +
        (!hasSpecial ? "At least one special character (!@#$%^&*). " : "") +
        (!hasMinLength ? "At least 8 characters long. " : ""),
    });
    return;
  }

  // ✅ Generate OTP
  await generateOTP();
};


  // ✅ Step 2 - Generate OTP
  const generateOTP = async () => {
    try {
      const response = await fetch(
        `${dbUrl}/masterdata-db-api/sendOtp?msisdn=${cleanedPhoneNumber}&operation=Reports_login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            msisdn: cleanedPhoneNumber,
            operation: "10069",
            topic: "Forget_Password",
          }),
        }
      );

      const data = await response.json();
      setOtpMessage(data.message);
      if (data.status === 200) {
        setShowPopup(true);
        setTimerActive(true);
      } else {
        setOtp("");
      setShowPopup(false);
      }
    } catch (error) {
      console.error("Error generating OTP:", error);
    }
  };

  // ✅ Step 3 - Validate OTP and Change Password
  const fetchValidateOtp = async () => {
    try {
      const response = await fetch(
        `${dbUrl}/masterdata-db-api/checkOtp?otp=${otp}&operation=10069&msisdn=${cleanedPhoneNumber}&type=Reset_Password`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        }
      );

      const data = await response.json();
  setOtpMessage(data.message);
      if (data.status === 200) {
      finalChangePassword();
        setOtppop(false);
        setShowPopup(false);
      } else {
        setMessage(data.message)
        setOtp("")
         
        setShowPopup(true);
      }
    } catch (error) {
      console.error("Error validating OTP:", error);
    }
  };

  // ✅ Step 4 - Final Change Password
  const finalChangePassword = async () => {
      const uname = localStorage.getItem('hrmsid');
  console.log('uname from localStorage:', uname);
    try {
      const OPTIONS = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          operation: "FORGET_PASSWORD",
          hrmsId: uname,
          newPassword,
          confirmPassword,
        }),
      };

      const response = await fetch(`${routerUrl}/ctopup-api-reports/changePassword`, OPTIONS);
      const data = await response.json();

      setMessage(data.message);
      setShowPopup2(true);

      if (data.status === 200) {
        setTimeout(() => {
          window.location.href = "/Login";
        }, 2000);
      }
    } catch (error) {
      console.error("Error changing password:", error);
      setMessage("Server error. Try again later.");
      setShowPopup2(true);
    }
  };

  // ✅ Resend OTP
  const ResendOtp = () => {
    setTimerActive(true);
    setSeconds(60);
    generateOTP();
    setOtp("");
    setOtpMessage("");
    setMessage("");
  };

  // ✅ Popup Handlers
  const handleOkPopup1 = () => {

setShowPopup2(false);
window.location.href="/Login"
  }
    
  const handleCancelPopup = () => {
    window.location.reload();
  };
  const handleOtpChange = (e) => {
    const { value } = e.target;
    const processedValue = value.replace(/\D/g, "").slice(0, 8);
    setOtp(processedValue);
  };
 

  const handleClosePopup = (e) => {
    e.preventDefault();
    
    if (otp !== "") {
      fetchValidateOtp();
      setMessage("");
    } else {
   setOtpMessage("");
      setMessage("Otp is required");
    }
  };

 

  return (
    <div className="container mt-5">
      <div
        className="reset-card"
        style={{
          background: "#fff",
          padding: "30px",
          borderRadius: "20px",
          border: "2px solid #fc692a",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          maxWidth: "800px",
          margin: "150px auto",
        }}
      >
        <form onSubmit={changePassword} className="d-flex">
          <div style={{ paddingRight: "30px" }}>
            <img className="image mt-2" src={image1} alt="Pyro Logo" />
            <h1 className="mt-4" style={{ fontWeight: 200 }}>
              Reset Your Password
            </h1>
            <p className="mt-4">Enter New Password And Confirm Password For Reset</p>
          </div>

          <div className="mt-2 ms-3 d-flex flex-column justify-content-center" style={{ flex: 1 }}>
            {/* New Password */}
            <label className="form-label col-10">
              New Password <span style={{ color: "#fc692a" }}> *</span>
              <div className="input-group" style={{ position: 'relative', width: '95%' }}>
                <input
                  className="form-input w-100"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter New Password"
                  disabled={showPopup2}
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value.slice(0, 50));
                    setErrors((prev) => ({ ...prev, newPassword: "" }));
                    setPasswordError((prev) => ({ ...prev, newPassword: "" }));
                  }}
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
                  icon={showPassword ? faEyeSlash : faEye}
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    cursor: 'pointer',
                    color: '#666'
                  }}
                  title={showPassword ? "Hide password" : "Show password"}
                />
              </div>
              {errors.newPassword && <p style={{ color: "#fc692a" }}>{errors.newPassword}</p>}
              {passwordError.newPassword && <p style={{ color: "#fc692a" }}>{passwordError.newPassword}</p>}
            </label>

            {/* Confirm Password */}
            <label className="form-label mt-1 col-10">
              Confirm Password <span style={{ color: "#fc692a" }}> *</span>
              <div className="input-group" style={{ position: 'relative', width: '95%' }}>
                <input
                  className="form-input w-100"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Enter Confirm Password"
                  disabled={showPopup2}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value.slice(0, 50));
                    setErrors((prev) => ({ ...prev, confirmPassword: "" }));
                    setPasswordError((prev) => ({ ...prev, confirmPassword: "" }));
                  }}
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
              {errors.confirmPassword && <p style={{ color: "#fc692a" }}>{errors.confirmPassword}</p>}
              {passwordError.confirmPassword && <p style={{ color: "#fc692a" }}>{passwordError.confirmPassword}</p>}
            </label>

            {/* Buttons */}
            <div className="d-flex justify-content-center mt-3" style={{marginRight:"180px"}}>
              <button
                className="btn w-28 mb-1 me-2"
                style={{ background: "#fc692a", color: "#fff", height: "6vh" }}
                type="submit"
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
              <button
                className="btn w-28 mb-1"
                style={{ background: "#fc692a", color: "#fff", height: "6vh" }}
                type="button"
                onClick={handleCancelPopup}
              >
                Cancel
              </button>
            </div>
          </div>
  
          {showPopup2 && (
            <div className="popup mt-5" style={{width: '350px', marginLeft: '-150px', }}>
              <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 10px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
                <p>{message}</p>
                <button
                  className='border-0 rounded text-white m-3 '
                  onClick={handleOkPopup1}>OK</button>
              </div>
            </div>
          )}
        </form>

        {showPopup && (
          <div className="popup">
            <form className="popup-content p-2">
              <label className="form-label d-flex align-items-center">
                Enter Otp Received for the {maskedNumber}
              </label>
              <input
                className="form-input w-90"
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
                  disabled={showPopup2}
                >
                  Submit
                </button>
                <button
                  className="border-0 rounded text-white m-1 danger"
                  onClick={handleCancelPopup}
                  disabled={showPopup2}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResetPassword;
