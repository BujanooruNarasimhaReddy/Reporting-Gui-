import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getDburl, getRouterUrl } from '../components/configloader';
import image1 from '../components/images/Reporting Management.png';
import image2 from '../components/images/Figmapyro.png';
import image3 from '../components/images/Bsnlimage.png';
import '../screens/signin/login.css';
import './ForgotPassword.css';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [hrmsId, sethrmsId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPopup1, setShowPopup1] = useState(false);
  const [message, setMessage] = useState('');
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!hrmsId.trim()) newErrors.hrmsId = "HRMS ID is required";
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      await validateUser();
    }
  };

  const validateUser = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch(
        `${routerUrl}/ctopup-api-reports/forgetPassword?hrmsId=${encodeURIComponent(hrmsId)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        }
      );

      const data = await response.json();
      setIsSubmitting(false);
      setMessage(data.message);
      if (data.status === 200) {
        setMessage('');
        localStorage.setItem('mobileNumber', data.data.mobileNumber);
        localStorage.setItem('hrmsid', data.data.hrmsid);

        navigate('/ResetPassword', {
          state: {
            mobileNumber: data.data.mobileNumber,
            hrmsId: hrmsId
          }
        });
      } else {
        setShowPopup1(true);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      setIsSubmitting(false);
      setShowPopup1(true);
      setMessage('Server error. Please try again later.');
    }
  };

  return (
    <div className={`login-page-wrapper ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
      {/* Ambient background glows */}
      <div className="login-ambient-glow-1"></div>
      <div className="login-ambient-glow-2"></div>

      {/* Top Branding Header - FIXED */}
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
                <span className="theme-toggle-label d-none d-sm-inline">Light</span>
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
                <span className="theme-toggle-label d-none d-sm-inline">Dark</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Content Area - SCROLLS FREELY BETWEEN FIXED HEADER & FIXED FOOTER */}
      <main className="login-main-container">
        <div className="container login-container-custom">
          <div className="login-main-row">
            {/* Left Column: Mobile Illustration (hidden on mobile) */}
            <div className="login-hero-col">
              <div className="login-illustration-wrapper">
                <img src={image1} className="login-hero-img" alt="Reporting Illustration" />
              </div>
            </div>

            {/* Right Column: Forgot Password Card */}
            <div className="login-card-col">
              <div className="signin-card">
                <div className="signin-card-header">
                  <div className="card-security-badge recovery-badge">
                    <span className="badge-pulse-dot dot-orange"></span>
                    <span>Account Recovery</span>
                  </div>
                  <h3 className="signin-title">Forgot Password</h3>
                  <p className="signin-subtitle">Enter your registered HRMS ID to recover your password</p>
                </div>

                <form onSubmit={handleSubmit} className="signin-form">
                  {/* Security Helper Note */}
                  <div className="recovery-helper-note mb-3">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="16" x2="12" y2="12"></line>
                      <line x1="12" y1="8" x2="12.01" y2="8"></line>
                    </svg>
                    <span>An OTP verification code will be sent to the mobile number registered with your HRMS ID.</span>
                  </div>

                  {/* HRMS ID field */}
                  <div className="form-group mb-3">
                    <label htmlFor="hrmsId" className="form-label-custom">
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
                        id="hrmsId"
                        placeholder="Enter HRMS ID"
                        name="hrmsId"
                        value={hrmsId}
                        maxLength={10}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, "");
                          sethrmsId(value);
                          if (value.trim() !== "") {
                            setErrors((prev) => ({ ...prev, hrmsId: "" }));
                          }
                        }}
                        autoComplete="username"
                        required
                      />
                    </div>
                    {errors.hrmsId && (
                      <p className="field-error-msg">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10"></circle>
                          <line x1="12" y1="8" x2="12" y2="12"></line>
                          <line x1="12" y1="16" x2="12.01" y2="16"></line>
                        </svg>
                        {errors.hrmsId}
                      </p>
                    )}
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
                      <div className="alert-message">{message || "Unable to find user with this HRMS ID."}</div>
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
                  <div className="mb-3">
                    <button
                      type="submit"
                      className="btn-login-submit"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="btn-spinner"></span>
                          <span>Verifying...</span>
                        </>
                      ) : (
                        <>
                          <span>Continue</span>
                          <svg className="btn-arrow-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                          </svg>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Back to Login Link */}
                  <div className="d-flex justify-content-center mt-3">
                    <Link to="/Login" className="back-to-login-link">
                      <svg className="back-arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="19" y1="12" x2="5" y2="12"></line>
                        <polyline points="12 19 5 12 12 5"></polyline>
                      </svg>
                      <span>Back to Sign In</span>
                    </Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ForgotPassword;
