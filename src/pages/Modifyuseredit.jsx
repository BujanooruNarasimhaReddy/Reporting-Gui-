// import React, { useEffect, useState } from "react";
// import "../App.css";
// import Sidebar from "../components/sidebar/Sidebar";
// import "../pages/Usercreation.css";
// import { useNavigate, useLocation } from "react-router-dom";
// import { getDburl, getRouterUrl } from "../components/configloader";

// function Modifyuseredit() {
//   const location = useLocation();
//   const { apiData } = location.state;
//   const mod = apiData.data;
//   const navigate = useNavigate();
//   const role_id = parseInt(localStorage.getItem("roleid"));

//   const [showPopup, setShowPopup] = useState(false);
//   const [modData, setmodData] = useState(mod);
//   const [zones, setZones] = useState([]);
//   const [region, setRegion] = useState([]);
//   const [city, setCity] = useState([]);
//   const [message, setMessage] = useState("");
//   const [routerUrl, setRouterUrl] = useState("");
//   const [dbUrl, setDbUrl] = useState("");

//   // 🔹 Load URLs
//   useEffect(() => {
//     const fetchUrls = async () => {
//       try {
//         const rUrl = await getRouterUrl();
//         const dUrl = await getDburl();
//         setRouterUrl(rUrl);
//         setDbUrl(dUrl);
//       } catch (error) {
//         console.error("Error fetching URLs:", error);
//       }
//     };
//     fetchUrls();
//   }, []);

//   // 🔹 Fetch Zones
//   useEffect(() => {
//     if (dbUrl) {
//       fetch(`${dbUrl}/masterdata-db-api/zones`)
//         .then((res) => res.json())
//         .then((data) => setZones(data.data))
//         .catch((err) => console.error("Error fetching zones:", err));
//     }
//   }, [dbUrl]);

//   // 🔹 Fetch Circles
//   useEffect(() => {
//     if (modData.zoneId && dbUrl) {
//       fetch(`${dbUrl}/masterdata-db-api/zonebasedcircles?zoneId=${modData.zoneId}`)
//         .then((res) => res.json())
//         .then((data) => setRegion(data.data))
//         .catch((err) => console.error("Error fetching Circles:", err));
//     }
//   }, [modData.zoneId, dbUrl]);

//   // 🔹 Fetch SSAs
//   useEffect(() => {
//     if (modData.circleId && dbUrl) {
//       fetch(`${dbUrl}/masterdata-db-api/ssas?circleId=${modData.circleId}`)
//         .then((res) => res.json())
//         .then((data) => setCity(data.data))
//         .catch((err) => console.error("Error fetching SSAs:", err));
//     }
//   }, [modData.circleId, dbUrl]);

//   // 🔹 Generic Change Handler
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setmodData((prev) => ({ ...prev, [name]: value }));
//   };

//   // 🔹 Mobile Validation
//   const handleMobile = (e) => {
//     const { name, value } = e.target;
//     if (/^[0-9]*$/.test(value) && value.length <= 10) {
//       setmodData((prev) => ({ ...prev, [name]: value }));
//     }
//   };

//   // 🔹 Pin Code Validation
//   const handlePin = (e) => {
//     const { name, value } = e.target;
//     if (/^[0-9]*$/.test(value) && value.length <= 6) {
//       setmodData((prev) => ({ ...prev, [name]: value }));
//     }
//   };

//   // 🔹 IP Address Validation
//   const handleIpChange = (e) => {
//     const { name, value } = e.target;
//     const filteredValue = value.replace(/[^0-9.]/g, "");
//     const ipRegex =
//       /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){0,3}$/;
//     if (filteredValue === "" || ipRegex.test(filteredValue)) {
//       setmodData((prev) => ({ ...prev, [name]: filteredValue }));
//     }
//   };

//   // 🔹 Submit Handler
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await fetch(`${routerUrl}/ctopup-api-reports/updateReportUser`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(modData),
//       });
//       const data = await res.json();
//       setMessage(data.message);
//       setShowPopup(true);
//     } catch (err) {
//       console.error("Error updating user:", err);
//     }
//   };

//   const handleOkPopup = () => {
//     setShowPopup(false);
//     navigate("/ModifyUser");
//   };

//   // 🔹 Role-Based Field Access
//   const isZoneDisabled = role_id === 1 || role_id === 2 || role_id === 3;
//   const isCircleDisabled = role_id === 2 || role_id === 3;
//   const isSsaDisabled = role_id === 3;

//   return (
//     <div style={{ marginTop: "90px", marginLeft: "260px" }}>
//       <Sidebar />
//       <div className="row d-flex justify-content-center">
//         <div className="col-lg-12">
//           <center>
//             <h3 style={{ marginTop: "50px" }} className="rep-name">
//               Modify User
//             </h3>
//           </center>

//           <form
//             onSubmit={handleSubmit}
//             autoComplete="off"
//             className="row mt-4"
//             style={{
//               border: "2px solid #fc692a59",
//               borderRadius: "10px",
//               padding: "20px",
//               backgroundColor: "#fff",
//               boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
//             }}
//           >
//             {/* ✅ LEFT SECTION */}
//             <div className="col-lg-6">
//               <div className="mb-3">
//                 <label className="form-label fw-semibold">HRMS ID</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   name="hrmsId"
//                   readOnly
//                   value={modData.hrmsId || ""}
//                 />
//               </div>

//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Username</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   name="username"
//                   readOnly
//                   value={modData.username || ""}
//                 />
//               </div>

//               <div className="mb-3">
//                 <label className="form-label fw-semibold">First Name</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   name="firstName"
//                   readOnly
//                   value={modData.firstName || ""}
//                 />
//               </div>

//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Last Name</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   name="lastName"
//                   readOnly
//                   value={modData.lastName || ""}
//                 />
//               </div>

//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Designation</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   name="designation"
//                   value={modData.designation || ""}
//                   onChange={handleChange}
//                   placeholder="Enter Designation"
//                 />
//               </div>

//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Email</label>
//                 <input
//                   type="email"
//                   className="form-control"
//                   name="email"
//                   readOnly
//                   value={modData.email || ""}
//                 />
//               </div>
//             </div>

//             {/* ✅ RIGHT SECTION */}
//             <div className="col-lg-6">
//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Address</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   name="address"
//                   value={modData.address || ""}
//                   onChange={handleChange}
//                   placeholder="Enter Address"
//                 />
//               </div>

//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Date of Birth</label>
//                 <input
//                   type="date"
//                   className="form-control"
//                   name="dob"
//                   readOnly
//                   value={modData.dob || ""}
//                 />
//               </div>

//               <div className="mb-3">
//                 <label className="form-label fw-semibold">IP Address</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   name="ipAddress"
//                   value={modData.ipAddress || ""}
//                   onChange={handleIpChange}
//                   placeholder="Enter IP Address"
//                 />
//               </div>

//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Mobile Number</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   name="mobileNumber"
//                   value={modData.mobileNumber || ""}
//                   onChange={handleMobile}
//                   placeholder="Enter Mobile Number"
//                 />
//               </div>

//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Pincode</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   name="pincode"
//                   value={modData.pincode || ""}
//                   onChange={handlePin}
//                   placeholder="Enter Pincode"
//                 />
//               </div>

//               <div className="mb-3">
//                 <label className="form-label fw-semibold">User Level</label>
//                 <select
//                   className="form-select"
//                   name="userLevel"
//                   value={modData.userLevel || ""}
//                   onChange={handleChange}
//                 >
//                   <option value="">Select User Level</option>
//                   <option value="1">Zone Level</option>
//                   <option value="2">Circle Level</option>
//                   <option value="3">SSA Level</option>
//                   <option value="4">Customer Care</option>
//                 </select>
//               </div>
//             </div>

//             {/* ✅ ZONE / CIRCLE / SSA Fields */}
//             <div className="col-lg-12 mt-3">
//               <div className="row">
//                 {/* Zone */}
//                 <div className="col-md-4">
//                   <label className="form-label fw-semibold">Select Zone</label>
//                   <select
//                     className="form-select"
//                     name="zoneId"
//                     value={modData.zoneId || ""}
//                     onChange={handleChange}
//                     disabled={isZoneDisabled}
//                   >
//                     <option value="">Select Zone</option>
//                     {zones.map((z) => (
//                       <option key={z.zoneId} value={z.zoneId}>
//                         {z.zoneName}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Circle */}
//                 <div className="col-md-4">
//                   <label className="form-label fw-semibold">Select Circle</label>
//                   <select
//                     className="form-select"
//                     name="circleId"
//                     value={modData.circleId || ""}
//                     onChange={handleChange}
//                     disabled={isCircleDisabled}
//                   >
//                     <option value="">Select Circle</option>
//                     {region.map((c) => (
//                       <option key={c.circleId} value={c.circleId}>
//                         {c.circleName}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* SSA */}
//                 <div className="col-md-4">
//                   <label className="form-label fw-semibold">Select SSA</label>
//                   <select
//                     className="form-select"
//                     name="ssaId"
//                     value={modData.ssaId || ""}
//                     onChange={handleChange}
//                     disabled={isSsaDisabled}
//                   >
//                     <option value="">Select SSA</option>
//                     {city.map((s) => (
//                       <option key={s.ssaId} value={s.ssaId}>
//                         {s.ssaName}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>
//             </div>

//             {/* ✅ Submit Button */}
//             <div className="text-center mt-4">
//               <button type="submit" className="btn btn-primary px-4 fw-semibold">
//                 Update User
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>

//       {/* ✅ Success Popup */}
//        {showPopup && (
//               <div className="popup mt-5" style={{width: '350px', marginLeft: '-150px', }}>
//                       <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 10px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
//                         <p>{message}</p>
//                         <button
//                           className='border-0 rounded text-white m-3 '
//                           onClick={handleOkPopup}>OK</button>
//                       </div>
//                     </div>
//           )}
//     </div>
//   );
// }

// export default Modifyuseredit;










import React, { useEffect, useState } from "react";
import "../App.css";
import Sidebar from "../components/sidebar/Sidebar";
import "../pages/Usercreation.css";
import { useNavigate, useLocation } from "react-router-dom";
import { getDburl, getRouterUrl } from "../components/configloader";

function Modifyuseredit() {
  const location = useLocation();
  const { apiData } = location.state;
  const mod = apiData.data;
  const navigate = useNavigate();
  const role_id = parseInt(localStorage.getItem("roleid"));

  const [showPopup, setShowPopup] = useState(false);
  const [modData, setmodData] = useState(mod);
  const [zones, setZones] = useState([]);
  const [region, setRegion] = useState([]);
  const [city, setCity] = useState([]);
  const [message, setMessage] = useState("");
  const [routerUrl, setRouterUrl] = useState("");
  const [dbUrl, setDbUrl] = useState("");

  // Common styles
 const containerStyle = {
    marginLeft: "40px",
    marginTop: "60px",
    padding: "20px",
    height: "calc(100vh - 90px)",
    width: "100%",
    overflow: "auto"
};

  const cardStyle = {
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    border: "none",
    padding: "24px",
    backgroundColor: "#ffffff"
  };

  const headerStyle = {
    color: "#333",
    fontSize: "24px",
    fontWeight: "600",
    marginBottom: "24px",
    borderBottom: "2px solid #fc692a",
    paddingBottom: "12px",
    display: "inline-block"
  };

  const labelStyle = {
    fontWeight: "500",
    color: "#555",
    fontSize: "14px"
  };

  const inputStyle = {
    borderRadius: "8px",
    border: "1px solid #e0e0e0",
    padding: "10px 12px",
    fontSize: "14px",
    transition: "all 0.3s ease"
  };

  const buttonStyle = {
    backgroundColor: "#fc692a",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "10px 30px",
    fontSize: "16px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s ease"
  };

  const popupStyle = {
    position: "fixed",
    top: "50%",
    left: "60%",
    transform: "translate(-50%, -50%)",
    zIndex: 1000,
    width: "350px"
  };

  const popupContentStyle = {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
    border: "2px solid #fc692a",
    textAlign: "center"
  };

  const popupButtonStyle = {
    backgroundColor: "#fc692a",
    color: "white",
    border: "none",
    borderRadius: "6px",
    padding: "8px 30px",
    marginTop: "15px",
    cursor: "pointer",
    fontWeight: "500"
  };

  // Load URLs
  useEffect(() => {
    const fetchUrls = async () => {
      try {
        const rUrl = await getRouterUrl();
        const dUrl = await getDburl();
        setRouterUrl(rUrl);
        setDbUrl(dUrl);
      } catch (error) {
        console.error("Error fetching URLs:", error);
      }
    };
    fetchUrls();
  }, []);

  // Fetch Zones
  useEffect(() => {
    if (dbUrl) {
      fetch(`${dbUrl}/masterdata-db-api/zones`)
        .then((res) => res.json())
        .then((data) => setZones(data.data))
        .catch((err) => console.error("Error fetching zones:", err));
    }
  }, [dbUrl]);

  // Fetch Circles
  useEffect(() => {
    if (modData.zoneId && dbUrl) {
      fetch(`${dbUrl}/masterdata-db-api/zonebasedcircles?zoneId=${modData.zoneId}`)
        .then((res) => res.json())
        .then((data) => setRegion(data.data))
        .catch((err) => console.error("Error fetching Circles:", err));
    }
  }, [modData.zoneId, dbUrl]);

  // Fetch SSAs
  useEffect(() => {
    if (modData.circleId && dbUrl) {
      fetch(`${dbUrl}/masterdata-db-api/ssas?circleId=${modData.circleId}`)
        .then((res) => res.json())
        .then((data) => setCity(data.data))
        .catch((err) => console.error("Error fetching SSAs:", err));
    }
  }, [modData.circleId, dbUrl]);

  // Generic Change Handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setmodData((prev) => ({ ...prev, [name]: value }));
  };

  // Mobile Validation
  const handleMobile = (e) => {
    const { name, value } = e.target;
    if (/^[0-9]*$/.test(value) && value.length <= 10) {
      setmodData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Pin Code Validation
  const handlePin = (e) => {
    const { name, value } = e.target;
    if (/^[0-9]*$/.test(value) && value.length <= 6) {
      setmodData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // IP Address Validation
  const handleIpChange = (e) => {
    const { name, value } = e.target;
    const filteredValue = value.replace(/[^0-9.]/g, "");
    const ipRegex =
      /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){0,3}$/;
    if (filteredValue === "" || ipRegex.test(filteredValue)) {
      setmodData((prev) => ({ ...prev, [name]: filteredValue }));
    }
  };

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${routerUrl}/ctopup-api-reports/updateReportUser`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(modData),
      });
      const data = await res.json();
      setMessage(data.message);
      setShowPopup(true);
    } catch (err) {
      console.error("Error updating user:", err);
    }
  };

  const handleOkPopup = () => {
    setShowPopup(false);
    navigate("/ModifyUser");
  };

  // Role-Based Field Access
  const isZoneDisabled = role_id === 1 || role_id === 2 || role_id === 3;
  const isCircleDisabled = role_id === 2 || role_id === 3;
  const isSsaDisabled = role_id === 3;

  return (
    <div style={containerStyle}>
      <Sidebar />
      <div className="row justify-content-center">
        <div className="col-lg-11">
          <div style={cardStyle}>
            <h3 style={headerStyle}>Modify User</h3>

            <form onSubmit={handleSubmit} autoComplete="off">
              <div className="row">
                {/* LEFT SECTION */}
                <div className="col-md-6">
                  <div className="row mb-3 align-items-center">
                    <div className="col-sm-4">
                      <label style={labelStyle}>HRMS ID</label>
                    </div>
                    <div className="col-sm-8">
                      <input
                        type="text"
                        className="form-control"
                        style={inputStyle}
                        name="hrmsId"
                        readOnly
                        value={modData.hrmsId || ""}
                      />
                    </div>
                  </div>

                  <div className="row mb-3 align-items-center">
                    <div className="col-sm-4">
                      <label style={labelStyle}>Username</label>
                    </div>
                    <div className="col-sm-8">
                      <input
                        type="text"
                        className="form-control"
                        style={inputStyle}
                        name="username"
                        readOnly
                        value={modData.username || ""}
                      />
                    </div>
                  </div>

                  <div className="row mb-3 align-items-center">
                    <div className="col-sm-4">
                      <label style={labelStyle}>First Name</label>
                    </div>
                    <div className="col-sm-8">
                      <input
                        type="text"
                        className="form-control"
                        style={inputStyle}
                        name="firstName"
                        readOnly
                        value={modData.firstName || ""}
                      />
                    </div>
                  </div>

                  <div className="row mb-3 align-items-center">
                    <div className="col-sm-4">
                      <label style={labelStyle}>Last Name</label>
                    </div>
                    <div className="col-sm-8">
                      <input
                        type="text"
                        className="form-control"
                        style={inputStyle}
                        name="lastName"
                        readOnly
                        value={modData.lastName || ""}
                      />
                    </div>
                  </div>

                  <div className="row mb-3 align-items-center">
                    <div className="col-sm-4">
                      <label style={labelStyle}>Designation</label>
                    </div>
                    <div className="col-sm-8">
                      <input
                        type="text"
                        className="form-control"
                        style={inputStyle}
                        name="designation"
                        value={modData.designation || ""}
                        onChange={handleChange}
                        placeholder="Enter Designation"
                      />
                    </div>
                  </div>

                  <div className="row mb-3 align-items-center">
                    <div className="col-sm-4">
                      <label style={labelStyle}>Email</label>
                    </div>
                    <div className="col-sm-8">
                      <input
                        type="email"
                        className="form-control"
                        style={inputStyle}
                        name="email"
                        readOnly
                        value={modData.email || ""}
                      />
                    </div>
                  </div>
                </div>

                {/* RIGHT SECTION */}
                <div className="col-md-6">
                  <div className="row mb-3 align-items-center">
                    <div className="col-sm-4">
                      <label style={labelStyle}>Address</label>
                    </div>
                    <div className="col-sm-8">
                      <input
                        type="text"
                        className="form-control"
                        style={inputStyle}
                        name="address"
                        value={modData.address || ""}
                        onChange={handleChange}
                        placeholder="Enter Address"
                      />
                    </div>
                  </div>

                  <div className="row mb-3 align-items-center">
                    <div className="col-sm-4">
                      <label style={labelStyle}>Date of Birth</label>
                    </div>
                    <div className="col-sm-8">
                      <input
                        type="date"
                        className="form-control"
                        style={inputStyle}
                        name="dob"
                        readOnly
                        value={modData.dob || ""}
                      />
                    </div>
                  </div>

                  <div className="row mb-3 align-items-center">
                    <div className="col-sm-4">
                      <label style={labelStyle}>IP Address</label>
                    </div>
                    <div className="col-sm-8">
                      <input
                        type="text"
                        className="form-control"
                        style={inputStyle}
                        name="ipAddress"
                        value={modData.ipAddress || ""}
                        onChange={handleIpChange}
                        placeholder="Enter IP Address"
                      />
                    </div>
                  </div>

                  <div className="row mb-3 align-items-center">
                    <div className="col-sm-4">
                      <label style={labelStyle}>Mobile Number</label>
                    </div>
                    <div className="col-sm-8">
                      <input
                        type="text"
                        className="form-control"
                        style={inputStyle}
                        name="mobileNumber"
                        value={modData.mobileNumber || ""}
                        onChange={handleMobile}
                        placeholder="Enter Mobile Number"
                        maxLength={10}
                      />
                    </div>
                  </div>

                  <div className="row mb-3 align-items-center">
                    <div className="col-sm-4">
                      <label style={labelStyle}>Pincode</label>
                    </div>
                    <div className="col-sm-8">
                      <input
                        type="text"
                        className="form-control"
                        style={inputStyle}
                        name="pincode"
                        value={modData.pincode || ""}
                        onChange={handlePin}
                        placeholder="Enter Pincode"
                        maxLength={6}
                      />
                    </div>
                  </div>

                  <div className="row mb-3 align-items-center">
                    <div className="col-sm-4">
                      <label style={labelStyle}>User Level</label>
                    </div>
                    <div className="col-sm-8">
                      <select
                        className="form-select"
                        style={inputStyle}
                        name="userLevel"
                        value={modData.userLevel || ""}
                        onChange={handleChange}
                      >
                        <option value="">Select User Level</option>
                        <option value="1">Zone Level</option>
                        <option value="2">Circle Level</option>
                        <option value="3">SSA Level</option>
                        <option value="4">Customer Care</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* ZONE / CIRCLE / SSA Fields */}
              <div className="row mt-3">
                <div className="col-md-4 mb-3">
                  <label style={labelStyle}>Select Zone</label>
                  <select
                    className="form-select"
                    style={inputStyle}
                    name="zoneId"
                    value={modData.zoneId || ""}
                    onChange={handleChange}
                    disabled={isZoneDisabled}
                  >
                    <option value="">Select Zone</option>
                    {zones.map((z) => (
                      <option key={z.zoneId} value={z.zoneId}>
                        {z.zoneName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-4 mb-3">
                  <label style={labelStyle}>Select Circle</label>
                  <select
                    className="form-select"
                    style={inputStyle}
                    name="circleId"
                    value={modData.circleId || ""}
                    onChange={handleChange}
                    disabled={isCircleDisabled}
                  >
                    <option value="">Select Circle</option>
                    {region.map((c) => (
                      <option key={c.circleId} value={c.circleId}>
                        {c.circleName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-4 mb-3">
                  <label style={labelStyle}>Select SSA</label>
                  <select
                    className="form-select"
                    style={inputStyle}
                    name="ssaId"
                    value={modData.ssaId || ""}
                    onChange={handleChange}
                    disabled={isSsaDisabled}
                  >
                    <option value="">Select SSA</option>
                    {city.map((s) => (
                      <option key={s.ssaId} value={s.ssaId}>
                        {s.ssaName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Submit Button */}
              <div className="text-center mt-4">
                <button
                  type="submit"
                  style={buttonStyle}
                  onMouseEnter={(e) => e.target.style.backgroundColor = "#e05a1f"}
                  onMouseLeave={(e) => e.target.style.backgroundColor = "#fc692a"}
                >
                  Update User
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Success Popup */}
      {showPopup && (
        <div style={popupStyle}>
          <div style={popupContentStyle}>
            <p style={{ margin: 0, fontSize: "16px", color: "#333" }}>{message}</p>
            <button style={popupButtonStyle} onClick={handleOkPopup}>
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Modifyuseredit;
