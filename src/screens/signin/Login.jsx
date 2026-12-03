import React, { useState, useEffect } from 'react';
import './login.css';
import { Link } from 'react-router-dom';
import image1 from '../../components/images/Reporting Management.png';
import image2 from '../../components/images/Figmapyro.png';
import image3 from '../../components/images/Bsnlimage.png'
import { getDburl, getRouterUrl } from '../../components/configloader';
const Login = () => {
  const [formdata, setformData] = useState({
    hrmsId: '',
    password: ''
  });
  const [disabled, setIsDisabled] = useState('');
  const [message1, setMessage1] = useState('');
  const [error1, setError1] = useState('');
  const [formErrors, setformErrors] = useState({
    hrmsId: "",
    password: "",
  });
  const [showPopup3, setShowPopup3] = useState(false);
  const [showPopup1, setShowPopup1] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState("ACTIVE");
  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => setShowPassword(prev => !prev);
  let userID = localStorage.getItem('hrmsId');
  const [showPopup2, setShowPopup2] = useState(false);
  const [data, setData] = useState("");
  const [otp, setOtp] = useState("");
  const [otpmessage, setOtpMessage] = useState("");
  const [otppop, setOtppop] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setmessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const Mobile_Number = localStorage.getItem("mobileNumber") || "";
  const cleanedPhoneNumber = Mobile_Number.replace(/"/g, "");
  const last4Digits = cleanedPhoneNumber.slice(-4);
  const maskedNumber = last4Digits.padStart(cleanedPhoneNumber.length, "*");
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60);
  const [routerUrl, setRouterUrl] = useState("");
  const [dbUrl, setDbUrl] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('login_theme') === 'dark';
  });

  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const newMode = !prev;
      localStorage.setItem('login_theme', newMode ? 'dark' : 'light');
      return newMode;
    });
  };

  useEffect(() => {
    document.title = "Ctopup Reports";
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
  useEffect(() => {
    if (timerActive && seconds > 0) {
      const timerId = setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds - 1);
      }, 1000);

      return () => clearInterval(timerId);
    } else {
      setTimerActive(false);
    }
  }, [timerActive, seconds]);

  const ResendOtp = (e) => {
    e.preventDefault();
    setTimerActive(true);
    setSeconds(60);
    submitHandler1();
    setmessage("");
    setOtp("");
    setOtppop("");
  };

  const submitHandler = async (event) => {
    event.preventDefault();
    const hrmsId = localStorage.getItem("hrmsId");
    if (hrmsId && hrmsId.trim() !== "" && hrmsId !== data.hrmsId) {

      logout();
      setTimeout(() => {
        Login();
      }, 1000);
    } else {
      Login();
    }
  };

  const logout = () => {
    setError(null);
    const storedHrmsId = localStorage.getItem('hrmsId');
    const uname1 = storedHrmsId ? JSON.parse(storedHrmsId) : '';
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
        } else {
          setError(body.message || 'Logout failed. Please try again.');
        }
      })
      .catch((error) => {
        console.error('Logout error:', error);
        setError('Something went wrong. Please try again later.');
      });
  };
  const handleOtpsuccessChange = (e) => {
    e.preventDefault();
    setOtppop(false);
    setTimerActive(true);
    setSeconds(60);
    const isEmpty = Object.values(formdata).some(
      (value) => value.trimStart() === ""
    );
    if (isEmpty) {
      const newErrors = {};
      for (const key in formdata) {
        if (formdata[key] === null || formdata[key].trimStart() === "") {
          newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
        }
      }
      setErrors(newErrors);
    }
  };
  const handleOtpChange = (e) => {
    const { name, value, type } = e.target;
    let processedValue = value;
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
      setOtp(processedValue);
    }
  };
  const handleCancelPopup = async () => {
    try {
      await submithandler2();
      localStorage.clear();
      sessionStorage.clear();
      window.location.href = "/";
    } catch (error) {
      console.error("Error in handleCancelPopup:", error);
      localStorage.clear();
      sessionStorage.clear();
      window.location.href = "/";
    }
  };
  const handleClosePopup = (e) => {
    e.preventDefault();
    if (otp !== "") {
      fetchValidateOtp();
      setmessage("");
    } else {
      setOtpMessage("");
      setmessage("Otp is required");
    }
  };

  const Login = async (e) => {
    if (e) e.preventDefault();
    const { hrmsId, password } = formdata;
    const errors = {};
    if (!hrmsId.trim()) {
      errors.hrmsId = "hrmsId is required";
    }
    if (!password.trim()) {
      errors.password = "Password is required";
    }

    if (Object.keys(errors).length > 0) {
      setformErrors(errors);
      return;
    }
    setformErrors({});
    setTimerActive(true);
    setSeconds(60);
    setmessage("");
    setOtp("");
    setOtppop("");
    const bodydata = {
      hrmsId: formdata.hrmsId,
      password: formdata.password,
      // reportsPermission:
    };
    localStorage.setItem('password', JSON.stringify(password));
    localStorage.setItem('hrmsId', JSON.stringify(hrmsId));
    console.log(hrmsId);
    try {
      const response = await fetch(routerUrl + '/ctopup-api-reports/login', {
        headers: {
          'Content-Type': 'application/json',
        },
        method: 'POST',
        body: JSON.stringify(bodydata),
      });
      const logindata = await response.json();
      console.log("tejj" + logindata.status);
      setData(logindata);
      console.log("Login Data:", logindata);
      setError(logindata.message);
      if (logindata.status == 200) {
        const { mobileNumber = ''
        } = logindata.data;
        localStorage.setItem('mobileNumber', mobileNumber);
        submitHandler1();
        console.log(logindata.status);
        const {
          hrmsId = '',
          firstName = '',
          role_Id = '',
          UserId = '',
          username = '',
          reportsPermission = '',
          Ssa_Id = '',
          logintime = '',
          Circle: { circleId = '', circleName = '', Zone_Id = '' } = {},
          Ssa: { ssaId = "", ssaName = "" } = {},
          Zone: { zoneId: zoneId = '', zoneName = '' } = {}
        } = logindata.data;
        localStorage.setItem('hrmsId', hrmsId);
        localStorage.setItem('username', username);
        localStorage.setItem('firstName', firstName);
        localStorage.setItem('role_Id', role_Id);
        localStorage.setItem('circleId', circleId);
        localStorage.setItem('circleName', circleName);
        localStorage.setItem('UserId', UserId)
        localStorage.setItem('zoneId', zoneId);
        localStorage.setItem('zoneName', zoneName);
        localStorage.setItem('firstName', firstName);
        // localStorage.setItem('mobileNumber', mobileNumber);
        localStorage.setItem('btsReport', reportsPermission.btsReport ? reportsPermission.btsReport : '');
        localStorage.setItem('ztlReport', reportsPermission.ztlReport ? reportsPermission.ztlReport : '');
        localStorage.setItem('franchiseAddBalance', reportsPermission.franchiseAddBalance ? reportsPermission.franchiseAddBalance : '');
        localStorage.setItem('varepActivatedReport', reportsPermission.varepActivatedReport)
        localStorage.setItem('bulkRechargeReport', reportsPermission.bulkRechargeReport);
        localStorage.setItem('categoryWiseActivePosStatus', reportsPermission.categoryWiseActivePosStatus);
        localStorage.setItem('channelWiseReport', reportsPermission.channelWiseReport);
        localStorage.setItem('dealerStatusReport', reportsPermission.dealerStatusReport);
        localStorage.setItem('dealerCreationReport', reportsPermission.dealerCreationReport)
        localStorage.setItem('epinReport', reportsPermission.epinReport);
        localStorage.setItem('frcStvChannelReport', reportsPermission.frcStvChannelReport);
        localStorage.setItem('frcStvReport', reportsPermission.frcStvReport);
        localStorage.setItem('lowBalanceReport', reportsPermission.lowBalanceReport);
        localStorage.setItem('mnpCommissionReport', reportsPermission.mnpCommissionReport);
        localStorage.setItem('mnpReport', reportsPermission.mnpReport);
        localStorage.setItem('portalTransactionReport', reportsPermission.portalTransactionReport);
        localStorage.setItem('pvStvReport', reportsPermission.pvStvReport)
        localStorage.setItem('stockAllocationReport', reportsPermission.stockAllocationReport);
        localStorage.setItem('salesReport', reportsPermission.salesReport);
        localStorage.setItem('salesReconciliationReport', reportsPermission.salesReconciliationReport);
        localStorage.setItem('selfcareAppReport', reportsPermission.selfcareAppReport);
        localStorage.setItem('topPerformerReport', reportsPermission.topPerformerReport);
        localStorage.setItem('walletPassbookReport', reportsPermission.walletPassbookReport)
        localStorage.setItem('walletAdjustmentReport', reportsPermission.walletAdjustmentReport);
        localStorage.setItem('thirteenDigitM2mReport', reportsPermission.thirteenDigitM2mReport);
        localStorage.setItem('simInventoryReport', reportsPermission.simInventoryReport);
        localStorage.setItem('simSwapReport', reportsPermission.simSwapReport);
        localStorage.setItem('fancySaleReport', reportsPermission.fancySaleReport);
        localStorage.setItem('landlineReport', reportsPermission.landlineReport);
        // localStorage.setItem('franchiseaddbalancereport', reportsPermission.franchiseaddbalancereport);
        console.log(Mobile_Number);
        localStorage.setItem('ssaId', ssaId);
        localStorage.setItem('ssaName', ssaName);
        localStorage.setItem('logintime', logintime);
        sessionStorage.setItem('uname', hrmsId);
        sessionStorage.setItem('roleid', role_Id);
        sessionStorage.setItem('circleId', circleId);
        sessionStorage.setItem('circleName', circleName);
        sessionStorage.setItem('zoneId', zoneId);
        sessionStorage.setItem('zoneName', zoneName);
        sessionStorage.setItem('firstName', firstName);
        sessionStorage.setItem('ssaId', ssaId);
        sessionStorage.setItem('mobileNumber', mobileNumber);
        sessionStorage.setItem('ssaName', ssaName);
        console.log("22")
        sessionStorage.setItem('uname', hrmsId);
        setShowPopup2(false);
        setShowPopup(true);
      }
      else if (logindata.status === 423) {
        console.log("pppp")
        setShowPopup2(true);
      }
      else {
        setShowPopup1(true);
        setShowPopup2(false);
        localStorage.clear();
        sessionStorage.clear();
        setTimeout(() => {
          setShowPopup1(false);
        }, 3000);
      }
    }
    catch (error) {
      console.error('An error occurred:', error);
      setShowPopup1(true);
    }
  };
  const fetchValidateOtp = async () => {
    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    };
    try {
      const response = await fetch(
        `${dbUrl}/masterdata-db-api/checkOtp?otp=${otp}&operation=10069&msisdn=${cleanedPhoneNumber}&type=Reporting_gui_Login`,
        OPTIONS
      );
      const data = await response.json();
      setOtpMessage(data.message);

      if (data.status === 200) {
        sessionStorage.setItem('isLoggedIn', true);
        window.location.href = "/Dashboard";
        setShowPopup1(false);
        setShowPopup(false);
        setOtpMessage(false);
      } else {
        submithandler2();
        setOtp("");
        setOtppop(true);
        setOtpMessage(data.message);
      }
    } catch (error) {
      console.error("Error validating OTP:", error);
    }
  };
  const submithandler2 = async () => {
    const OPTIONS = {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    };
    try {
      const response = await fetch(
        `${routerUrl}/ctopup-api-reports/updateLoginStatus?hrmsId=${userID}`,
        OPTIONS
      );
      const data = await response.json();
      if (data.status === 200) {
        console.log("Login status updated successfully");
      } else {
        console.warn("Failed to update login status", data);
      }
    } catch (error) {
      console.error("Error updating login status:", error);
    }
  };
  useEffect(() => {
    const timeout = setTimeout(() => {
      setShowPopup3(true);
      submithandler2();
      window.location.href = "/Login"
    }, 840000);
    return () => clearTimeout(timeout);
  }, []);

  const { hrmsId, password } = formdata;
  const changeHandler = (e) => {
    const { name, value } = e.target;
    let processedValue = value;
    if (name === "hrmsId") {
      processedValue = value.replace(/[^0-9]/g, "").slice(0, 25);
    } else {
      processedValue = value.slice(0, 25);
    }
    setformData((prev) => ({
      ...prev,
      [name]: processedValue
    }));
    setformErrors((prevErrors) => ({
      ...prevErrors,
      [name]: processedValue.trim() === "" ? `${name} is required` : ""
    }));
  };

  const changePassword = (e) => {
    const { name, value } = e.target;
    let processedValue = value;
    setformData((prev) => ({
      ...prev,
      [name]: processedValue
    }));
    setformErrors((prevErrors) => ({
      ...prevErrors,
      [name]: processedValue === "" ? "Password is required" : ""
    }));
  };

  const submitHandler1 = async () => {
    const Mobile_Number = localStorage.getItem("mobileNumber") || "";
    const cleanedPhoneNumber = Mobile_Number.replace(/"/g, "");
    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        msisdn: cleanedPhoneNumber,
        operation: "10069",
        topic: "Reporting_GUI_Login"
      }),
    };

    try {
      const response = await fetch(
        `${dbUrl}/masterdata-db-api/sendOtp?msisdn=${cleanedPhoneNumber}&operation=Reports_login`,
        OPTIONS
      );
      const data = await response.json();
      console.log("OTP Response:", data);
      setOtpMessage(data.message);
      if (data.status === 200) {
        setShowPopup(true);
        setTimerActive(true);
      } else {
        setOtp("");
        setShowPopup1(false);
        setShowPopup(false);
      }
    } catch (error) {
      console.error("Error fetching OTP:", error);
    }
  };
  const handleOkPopup2 = () => {
    window.location.href = "/Changepass";
  };
  return (
    <div className={`login-page-wrapper ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
      {/* Ambient background glows */}
      <div className="login-ambient-glow-1"></div>
      <div className="login-ambient-glow-2"></div>

      {/* Top Branding Header */}
      {/* Top Branding Header */}
      <header className="login-header-bar">
        <div className="login-logo-group">
          <img src={image3} className="header-logo-bsnl" alt="BSNL Logo" />
          <div className="header-logo-divider"></div>
          <img src={image2} className="header-logo-pyro" alt="Pyro Logo" />
        </div>
        <div className="login-header-middle">
          <span className="header-title-navy">Reporting</span>
          <span className="header-title-orange">Management</span>
        </div>
        <div className="login-header-right">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle Light or Dark Theme"
          >
            {isDarkMode ? (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
                <span className="theme-toggle-label">Light</span>
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
                <span className="theme-toggle-label">Dark</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="login-main-container">
        <div className="container login-container-custom">
          <div className="login-main-row">
            {/* Left Column: Mobile Image */}
            <div className="login-hero-col">
              <div className="login-illustration-wrapper">
                <img src={image1} className="login-hero-img" alt="Reporting Mobile Illustration" />
              </div>
            </div>

            {/* Right Column: Signin Card */}
            <div className="login-card-col">
              <div className="signin-card">
                <div className="signin-card-header">
                  <div className="card-security-badge">
                    <span className="badge-pulse-dot"></span>
                    <span>Portal Authentication</span>
                  </div>
                  <h3 className="signin-title">Welcome Back</h3>
                  <p className="signin-subtitle">Please enter your HRMS credentials to sign in</p>
                </div>

                <form onSubmit={submitHandler} className="signin-form">
                  {/* HRMS ID field */}
                  <div className="form-group mb-3">
                    <label htmlFor="email" className="form-label-custom">
                      HRMS ID <span className="label-required">*</span>
                    </label>
                    <div className="input-wrapper">
                      <span className="input-leading-icon">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                          <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                      </span>
                      <input
                        type="text"
                        className="form-input-custom has-leading-icon"
                        id="email"
                        placeholder="Enter HRMS ID"
                        name="hrmsId"
                        value={hrmsId}
                        maxLength={10}
                        onChange={changeHandler}
                        disabled={showPopup || showPopup2}
                        autoComplete="username"
                      />
                    </div>
                    {formErrors.hrmsId && (
                      <p className="field-error-msg">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10"></circle>
                          <line x1="12" y1="8" x2="12" y2="12"></line>
                          <line x1="12" y1="16" x2="12.01" y2="16"></line>
                        </svg>
                        {formErrors.hrmsId}
                      </p>
                    )}
                  </div>

                  {/* Password field */}
                  <div className="form-group mb-3">
                    <label htmlFor="pwd" className="form-label-custom">
                      Password <span className="label-required">*</span>
                    </label>
                    <div className="input-wrapper">
                      <span className="input-leading-icon">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                        </svg>
                      </span>
                      <input
                        id="pwd"
                        type={showPassword ? "text" : "password"}
                        className="form-input-custom has-leading-icon password-input"
                        placeholder="Enter Password"
                        name="password"
                        value={password}
                        onChange={changePassword}
                        disabled={showPopup || showPopup2}
                        autoComplete="current-password"
                      />
                      <button
                        type="button"
                        onClick={togglePassword}
                        className="password-toggle-btn"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? (
                          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                            <line x1="1" y1="1" x2="23" y2="23"></line>
                          </svg>
                        ) : (
                          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                          </svg>
                        )}
                      </button>
                    </div>
                    {formErrors.password && (
                      <p className="field-error-msg">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10"></circle>
                          <line x1="12" y1="8" x2="12" y2="12"></line>
                          <line x1="12" y1="16" x2="12.01" y2="16"></line>
                        </svg>
                        {formErrors.password}
                      </p>
                    )}
                  </div>

                  {/* Forgot Password Link */}
                  <div className="d-flex justify-content-end mb-3">
                    <Link to="/ForgotPassword" className="forgot-password-link">
                      Forgot Password?
                    </Link>
                  </div>

                  {/* Inline Error Alert (showPopup1) */}
                  {showPopup1 && (
                    <div className="login-alert-banner mb-3">
                      <div className="alert-icon-box">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10"></circle>
                          <line x1="12" y1="8" x2="12" y2="12"></line>
                          <line x1="12" y1="16" x2="12.01" y2="16"></line>
                        </svg>
                      </div>
                      <div className="alert-message">{error || "Something went wrong. Please try again later."}</div>
                      <button
                        type="button"
                        className="alert-dismiss-btn"
                        onClick={() => setShowPopup1(false)}
                      >
                        OK
                      </button>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="mb-2">
                    <button
                      type="submit"
                      className="btn-login-submit"
                      disabled={showPopup || showPopup2}
                    >
                      <span>Login</span>
                      <svg className="btn-arrow-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </button>
                  </div>

                  {/* Status / Errors */}
                  {data && data.statusDesc && (
                    <div className="login-status-desc text-center mt-2">
                      {data.statusDesc}
                    </div>
                  )}

                  {message1 && <p className="text-success text-center mt-2">{message1}</p>}
                  {error1 && <p className="text-danger text-center mt-2">{error1}</p>}
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* showPopup3: Toast Logout Notification */}
      {showPopup3 && (
        <div className="toast-logout-notification">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span>User logged out successfully.</span>
        </div>
      )}

      {/* showPopup: OTP Modal Dialog */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-modal-card">
            <div className="otp-modal-header mb-3">
              <div className="otp-icon-badge mb-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>
              <h4 className="modal-title">Two-Step Verification</h4>
              <p className="modal-subtitle">
                Enter the OTP sent to <strong>{maskedNumber}</strong>
              </p>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleClosePopup(e); }}>
              <div className="form-group mb-3">
                <input
                  className="otp-input-custom"
                  type="tel"
                  placeholder="• • • • • •"
                  required
                  name="otp"
                  maxLength={8}
                  onChange={handleOtpChange}
                  value={otp}
                  autoFocus
                />
                {message && (
                  <p className="field-error-msg justify-content-center mt-2">{message}</p>
                )}
              </div>

              <div className="d-flex justify-content-between align-items-center mb-4">
                {timerActive ? (
                  <span className="otp-timer-badge">
                    ⏱ Remaining: {Math.floor(seconds / 60)}:{seconds % 60 < 10 ? `0${seconds % 60}` : seconds % 60}
                  </span>
                ) : (
                  <span className="otp-resend-link" onClick={ResendOtp}>
                    Resend OTP
                  </span>
                )}

                {otppop && otpmessage && (
                  <span className="text-danger small">{otpmessage}</span>
                )}
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn-modal-secondary"
                  onClick={handleCancelPopup}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn-modal-primary"
                  onClick={handleClosePopup}
                >
                  Verify &amp; Continue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* showPopup2: Password Expired Modal Dialog */}
      {showPopup2 && (
        <div className="popup-overlay">
          <div className="popup-modal-card">
            <div className="password-expired-icon mb-3">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fc692a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
            </div>
            <h4 className="modal-title">Password Expired</h4>
            <p className="modal-subtitle">
              Your password has expired. Please reset your password to continue accessing the portal.
            </p>
            <div className="d-flex justify-content-center mt-3">
              <button
                type="button"
                className="btn-modal-primary"
                onClick={handleOkPopup2}
              >
                Reset Password
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Login
