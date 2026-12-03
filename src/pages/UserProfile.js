import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "../components/sidebar/Sidebar";

import { getRouterUrl } from '../components/configloader';

const UserProfile = () => {
  const HrmsId = localStorage.getItem("hrmsId"); // still needed for API call

  const [formdata, setFormdata] = useState({
    hrmsId: "",
    username: "",
    firstName: "",
    lastName: "",
    designation: "",
    email: "",
    mobileNumber: "",
    dob: "",
    address: "",
    pincode: "",

  });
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
 
  // Fetch user profile on mount
  useEffect(() => {
    if (!HrmsId) return;

    fetch(`${routerUrl}/ctopup-api-reports/findGuiUser?hrmsId=${HrmsId}`)
      .then((res) => res.json())
      .then((resData) => {
        if (resData?.data) {
          const data = resData.data;
          setFormdata({
            hrmsId: data.hrmsId || "",
            username: data.username || "",
            firstName: data.firstName || "",
            lastName: data.lastName || "",
            designation: data.designation || "",
            email: data.email || "",
            mobileNumber: data.mobileNumber || "",
            dob: data.dob || "",
            address: data.address || "",
            pincode: data.pincode || "",
      
          });
        }
      })
      .catch((err) => console.error("Error fetching profile:", err));
  }, [HrmsId]);

  return (
    <>
      <Sidebar />
      <section className="section" style={{ marginTop: "90px" }}>
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="card border rounded shadow-sm"style={{overflowY: "scroll" ,
}}>
              <div className="card-body">
                <h3 className="rep-name text-center">User Profile</h3>
                <form autoComplete="off">
                  {[
                    { label: "HRMS ID", name: "hrmsId" },
                    { label: "Username", name: "username" },
                    { label: "First Name", name: "firstName" },
                    { label: "Last Name", name: "lastName" },
                    { label: "Designation", name: "designation" },
                    { label: "Email", name: "email" },
                    { label: "Mobile Number", name: "mobileNumber" },
                    { label: "Date of Birth", name: "dob" },
                    { label: "Address", name: "address" },
                    { label: "Pincode", name: "pincode" },
                 
                  ].map((field, index) => (
                    <div className="row mb-3" key={index}>
                      <label className="col-sm-4 col-form-label">
                        {field.label}
                      </label>
                      <div className="col-sm-8">
                        <input
                          type="text"
                          className="form-control"
                          value={formdata[field.name]}
                          disabled
                        />
                      </div>
                    </div>
                  ))}

<div className="d-flex justify-content-center">
  <button
    type="button"
    className="px-3 ms-1 mt-4 py-1 text-white border-0 rounded"
    disabled
    style={{
      backgroundColor: true ? "#666" : "#fc692a", // Dark Gray when disabled, Orange when enabled
      cursor: "not-allowed",
      opacity: 0.9,
    }}
  >
    Submit
  </button>

  <button
    type="button"
    className="px-3 ms-3 mt-4 py-1 text-white border-0 rounded"
    disabled
    style={{
      backgroundColor: true ? "#666" : "#fc692a", // Dark Gray when disabled, Orange when enabled
      cursor: "not-allowed",
      opacity: 0.9,
    }}
  >
    Cancel
  </button>
</div>


                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default UserProfile;
