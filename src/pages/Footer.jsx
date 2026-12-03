// import React from "react";

// const Footer = () => {
//   const currentYear = new Date().getFullYear();

//   return (
//  <footer
//   style={{
//     backgroundColor: "transparent",
//     position: "fixed",
//     bottom: "0",
//     left: "120px", // adjust this if sidebar width changes
//     right: "0",
//     height: "40px",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     zIndex: 1000, // ensures it stays above other elements
//   }}
// >
//   <span style={{ color: "#fc692a", fontSize: "0.9rem", textAlign: "center" }}>
//     © {new Date().getFullYear()}-{new Date().getFullYear() + 1} All rights reserved | Design,
//     Developed & Supported by{" "}
//     <strong>M/S Pyro Holdings Pvt. Ltd.</strong>
//   </span>
// </footer>

//   );
// };

// export default Footer;


import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
 
const Footer = () => {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const [footerStyle, setFooterStyle] = useState({});
 
  useEffect(() => {
    // Different style for different pages
    if (location.pathname === "/Login" ||
        location.pathname === "/ForgotPassword" ||
        location.pathname === "/ResetPassword" ||
        location.pathname === "/Changepass") {
      // Login page - fixed at bottom with frosted glass
      setFooterStyle({
        position: "fixed",
        bottom: "0",
        left: "0",
        right: "0",
        backgroundColor: "var(--footer-bg, rgba(255, 255, 255, 0.88))",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderTop: "1px solid var(--header-border, rgba(226, 232, 240, 0.8))",
        padding: "8px 16px",
        zIndex: 1000,
        display: "flex",
        justifyContent: "center",
      });
    } else if (location.pathname === "/Dashboard") {
      // Dashboard page - relative with margin
      setFooterStyle({
        position: "relative",
        marginTop: "30px",
        padding: "10px 0",
        borderTop: "1px solid rgba(252, 105, 42, 0.2)",
        backgroundColor: "transparent",
        display: "flex",
        justifyContent: "center",
      });
    } else if (location.pathname === "/ChangePassword" || location.pathname === "/Landlinereport") {
      // ChangePassword and Landlinereport pages - separate alignment
      setFooterStyle({
        position: "relative",
        padding: "8px 0",
        marginTop: "200px",
        marginLeft: "80px",
        backgroundColor: "transparent",
        display: "flex",
        justifyContent: "center",
        width: "100%",
      });
    } else {
      // All other pages
      setFooterStyle({
        position: "relative",
        padding: "8px 0",
        // marginTop: "300px",
        marginLeft: "80px",
        backgroundColor: "transparent",
        display: "flex",
        justifyContent: "center",
        width: "100%",
      });
    }
  }, [location]);
 
  return (
    <footer style={footerStyle}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <span
          style={{
            fontSize: "0.82rem",
            textAlign: "center",
            fontFamily: "Poppins, sans-serif",
            fontWeight: "500",
            letterSpacing: "0.2px",
          }}
        >
          <span className="footer-text-navy" style={{ color: "#02066F", fontWeight: "600" }}>
            © {currentYear}-{currentYear + 1} All rights reserved |{" "}
          </span>
          <span className="footer-text-orange" style={{ color: "#fc692a", fontWeight: "600" }}>
            Design, Developed &amp; Supported by{" "}
            <strong style={{ fontWeight: "bold" }}>
              M/S Pyro Holdings Pvt. Ltd.
            </strong>
          </span>
        </span>
      </div>
    </footer>
  );
};
 
export default Footer;
