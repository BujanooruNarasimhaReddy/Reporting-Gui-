import React, { useState, useEffect } from "react";
import "../App.css";
import {  baseurlotp } from "../components/Baseurl";
import format from "date-fns/format";
import Sidebar from "../components/sidebar/Sidebar";
import { getRouterUrl } from '../components/configloader';
function Dealerwalletbalance() {
  
  const Username = localStorage.getItem("Username");
  let role_Id = localStorage.getItem("role_Id");
  let zonename = localStorage.getItem("zoneName");
  let regionname = localStorage.getItem("regionname");
  let ssaname = localStorage.getItem("ssaName");
  let circleName = localStorage.getItem("circleName");
  let ZoneId = localStorage.getItem("zoneId");
  let CircleId = localStorage.getItem("circleId");
  let SsaId = localStorage.getItem("ssaId");

  // ---------- STATES ----------
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const [zones, setZones] = useState([]);
  const [region, setRegion] = useState([]);
  const [city, setCityData] = useState([]);

  const [selectedCircleName, setSelectedCircleName] = useState("");
  const [selectedSsaName, setSelectedSsaName] = useState("");
  const [category, setcateogry] = useState([]);
  // Show/hide inputs based on role
  const [showzonename, setShowzonename] = useState(false);
  const [showzoneid, setShowzoneid] = useState(false);
  const [showcirclename, setShowcirclename] = useState(false);
  const [showcircleid, setShowcircleid] = useState(false);
  const [showssaid, setShowssaid] = useState(false);
  const [showssaname, setShowssaname] = useState(false);

  const [data, setData] = useState([]);

  const [formData, setformData] = useState({
    zone_id: "",
    circleId: "",
    ssaId: "",
    msisdn: "",
    walletType: "",
 status:"",
  });

  const today = format(new Date(), "yyyy-MM-dd");

  // ---------- FETCH ZONES / CIRCLES / SSAs ----------
  useEffect(() => {
    if (role_Id === "6" || role_Id === "4") {
      fetch(baseurlotp + "/masterdata-db-api/zones")
        .then((response) => response.json())
        .then((data) => {
          setZones(data.data);
        })
        .catch((err) => {
          console.log(err.message);
        });
    } else if (role_Id === "2") {
      fetch(baseurlotp + `/masterdata-db-api/ssas?circleId=${CircleId}`)
        .then((response) => response.json())
        .then((data) => {
          setCityData(data.data);
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    }
  }, [role_Id, CircleId]);
  const changecategory = e => {
    setformData({ ...formData, [e.target.name]: e.target.value })
  };
  // Show/hide fields based on role
  useEffect(() => {
    if (role_Id === "1") {
      setShowzonename(true);
      setShowzoneid(false);
      setShowcirclename(false);
      setShowcircleid(true);
      setShowssaid(true);
      setShowssaname(false);
    } else if (role_Id === "2") {
      setShowzonename(true);
      setShowzoneid(false);
      setShowcirclename(true);
      setShowcircleid(false);
      setShowssaid(true);
      setShowssaname(false);
    } else if (role_Id === "3") {
      setShowzonename(true);
      setShowssaname(true);
      setShowzoneid(false);
      setShowcirclename(true);
      setShowcircleid(false);
      setShowssaid(false);
    } else if (role_Id === "6" || role_Id === "4") {
      setShowzonename(false);
      setShowzoneid(true);
      setShowcirclename(false);
      setShowcircleid(true);
      setShowssaid(true);
      setShowssaname(false);
    }
  }, [role_Id]);

  // If role=1 load circles for that zone
  useEffect(() => {
    if (role_Id === "1") {
      fetch(`${baseurlotp}/masterdata-db-api/zonebasedcircles?zoneId=${ZoneId}`)
        .then((response) => response.json())
        .then((data) => {
          setRegion(data.data);
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    }
  }, [role_Id, ZoneId]);

  // ---------- HANDLERS ----------
  const changeHandler = (e) => {
    const { name, value } = e.target;
    setformData((f) => ({ ...f, [name]: value }));

    if (name === "zone_id" && value) {
      fetch(`${baseurlotp}/masterdata-db-api/zonebasedcircles?zoneId=${value}`)
        .then((response) => response.json())
        .then((data) => {
          setRegion(data.data);
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    }
  };

  const changeCity = (e) => {
    const { name, value } = e.target;
    const selectedIndex = e.target.selectedIndex;
    const selectedOption = e.target.options[selectedIndex];
    const circleName = selectedOption.textContent;

    setSelectedCircleName(circleName);
    setformData((f) => ({ ...f, [name]: value }));

    if (value) {
      fetch(baseurlotp + `/masterdata-db-api/ssas?circleId=${value}`)
        .then((response) => response.json())
        .then((data) => {
          setCityData(data.data);
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    }
  };

  const setCity = (e) => {
    const { name, value } = e.target;
    const selectedIndex = e.target.selectedIndex;
    const selectedOption = e.target.options[selectedIndex];
    const ssaName = selectedOption.textContent;

    setSelectedSsaName(ssaName);
    setformData((f) => ({ ...f, [name]: value }));
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    let processedValue = value;

    if (type === "tel") {
      processedValue = value.replace(/\D/g, "").slice(0, 10);
    }
    setformData((f) => ({ ...f, [name]: processedValue }));
  };

  const handleCancel = () => {
    window.location.reload();
  };

  const handleOkPopup = () => {
    setShowPopup("")
    setLoading(false);
    window.location.reload("");
   
  }

  // ---------- EXPORT CSV ----------
  const exportToCSV = (data, fileName) => {
    if (!data.length) return;
    const headers = Object.keys(data[0]);
    const csvRows = [headers.join(",")];
    data.forEach((item) => {
      const row = headers.map((h) => `"${item[h] ?? ""}"`);
      csvRows.push(row.join(","));
    });
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
  };

  // ---------- SUBMIT ----------

  useEffect(() => {
    fetch(`${baseurlotp}/masterdata-db-api/getCategory`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })
      .then((response) => response.json())
      .then((data) => {
        console.log('Success:', data.data);
        setcateogry(data.data);
      })
      .catch((error) => {
        console.error('Error:', error);
      });
  }, []);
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
  e.preventDefault(); // Prevent page reload
  setLoading(true);

let bodydata = {
  msisdn: formData.msisdn?.trim() !== "" ? formData.msisdn : null,
  category: formData.category === "ALL" ? null : formData.category,   // ✅ FIXED
  categoryType: formData.categoryType === "ALL" ? null : formData.categoryType,
  status: formData.status,
};

// Role-based fields
if (role_Id === "1") {
  bodydata.zoneId = ZoneId;
  bodydata.circleId = formData.circleId;
  bodydata.ssaId = formData.ssaId === "ALL" ? null : formData.ssaId;
} else if (role_Id === "2") {
  bodydata.zoneId = ZoneId;
  bodydata.circleId = CircleId;
  bodydata.ssaId = formData.ssaId === "ALL" ? null : formData.ssaId;
} else if (role_Id === "3") {
  bodydata.zoneId = ZoneId;
  bodydata.circleId = CircleId;
  bodydata.ssaId = SsaId === "ALL" ? null : SsaId; // fixed SSA
} else {
  bodydata.zoneId = formData.zone_id;
  bodydata.circleId = formData.circleId;
  bodydata.ssaId = formData.ssaId === "ALL" ? null : formData.ssaId;
}

  console.log("Request Body:", bodydata);

  try {
    const response = await fetch(`${routerUrl}/ctopup-api-reports/dealerCurrentBalanceReport`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bodydata),
    });

    const json = await response.json();
    console.log("Report Data:", json.data);

    setMessage(json.message || "No message from server");

    if (response.ok && Array.isArray(json.data)) {
      if (json.data.length > 0) {
        setShowPopup(true);
        setData(json.data);
        exportToCSV(json.data, "DealerCurrentBalance.csv");
      } else {
        setMessage("No data available for the given dates.");
        setShowPopup(true);
      }
    } else {
      setShowPopup(true);
    }
  } catch (err) {
    console.error("Error:", err);
    setShowPopup(true);
    setMessage("An error occurred while fetching the data.");
  } finally {
    setLoading(false);
  }
};

const handle1 = () => {
window.location.reload("");
}

  const setmssidn = (e) => {
  const value = e.target.value.replace(/\D/g, "").slice(0, 10);
  setformData({ ...formData, [e.target.name]: value });
};

  return (
    <div
      className="wallet-passbook"
      style={{  marginTop: "100px", marginLeft: "210px"}}
    >
      <div className="row d-flex justify-content-center">
        <div className="col-lg-10 offset-2 form-box form_box_cust border rounded shadow-sm p-4">
          <h4 className="text-center mb-4">Dealer Wallet Balance</h4>
          <form id="walletForm" onSubmit={handleSubmit}>
                <div className='row mb-3'>
                        <div className='col-lg-4'>
                       {showzoneid && (
                           <div class="form-group   ">
                           <label for="Date" className="lable-cus">Select Zone</label>  <span style={{ color: "#fc692a" }}> *</span>
                          
          <select 
                           required 
                           className="form-select"
                           name="zone_id" 
                             value={formData.zone_id}
                          disabled={showPopup}
                              onChange={changeHandler}>
                             <option value=""> -- Select    -- </option>  <span style={{ color: "#fc692a" }}> *</span>
 
                             {zones.map((zone) => (
   <option key={zone.id} value={zone.zoneId}>
     {zone.zoneName}
   </option>
 ))}
 
 
 
                           </select>
       
                         </div>
                       )}
                       {showzonename && (
                           <div class="form-group   ">
                           <label for="Date" className="lable-cus ">Select Zone</label>  <span style={{ color: "#fc692a" }}> *</span>
                          
                           <div class="form-group ">
                      
                          <input type="name"disabled={showPopup} class="form-control"
                           value={zonename} onChange={setmssidn}
                            name='zone' placeholder="zone" />
                        </div>
       
                         </div>
                       )}
                        </div>
                        <div className='col-lg-4'>
                        {showcircleid && (
                          <div class="form-group">
                            <label for="Date" className="lable-cus">Select Circle</label>  <span style={{ color: "#fc692a" }}> *</span>
                           
                            <select className="form-select"
                         required
                          value={formData.circleId} 
                          disabled={showPopup}
                       name="circleId" onChange={changeCity}>
  <option value=""> -- Select -- </option>
  {region.map((regiondata) => (
    <option key={regiondata.id} value={regiondata.circleId}>
      {regiondata.circleName}
    </option>
  ))}
</select>
                          </div>
                        )}


                          {showcirclename && (
                          <div class="form-group">
                            <label for="Date" className="lable-cus">Select Circle</label>  <span style={{ color: "#fc692a" }}> *</span>
                           
                            <input type="name" class="form-control"
                           value={circleName}
                           disabled={showPopup} onChange={changeCity}
                           name='circleName' placeholder="Circle" />
                          </div>
                        )}
                        </div>
                        <div className='col-lg-4'>
                      {showssaid &&(
                          <div class="form-group ">
                            <label for="Date" className="lable-cus">Select SSA</label> 
                             
        <select class="form-select" value={formData.ssaId}disabled={showPopup} name="ssaId" onChange={setCity}>
                              <option value=""> -- Select    -- </option>
                                    <option value="ALL"> All</option>
                              {city.map((cityes) => <option  key={cityes.id} value={cityes.ssaId} >{cityes.ssaName}</option>)}
                            </select>
                          </div>
                          )}


                             {showssaname &&(
                          <div class="form-group ">
                            <label for="Date" className="lable-cus">Select SSA</label>  
          
                            <input type="name" class="form-control"
                           value={ssaname}
                           disabled={showPopup} onChange={setCity}
                           name='ssaName' placeholder="Ssa" />
                          </div>
                          )}
                        </div>
                      </div>
            <div className="row ">
              <div className="col-4">
                <label className="form-label">Mobile Number</label>  
                <input
                  type="tel"
                  name="msisdn"
                  className="form-control"
                  value={formData.msisdn}
                  onChange={handleChange}
                  placeholder="Enter Mobile Number"
                  disabled={showPopup}
                />
              </div>

       

              <div className="col-4 ">
                <label className="form-label">Request Type</label>  <span style={{ color: "#fc692a" }}> *</span>
                <select
                  name="status"
                  className="form-select"
                  value={formData.status}
                  onChange={handleChange}
                  required
                  disabled={showPopup}
                >
                  <option value="">-- Select --</option>  <span style={{ color: "#fc692a" }}> *</span>
                  <option value="1">Active</option>
                  <option value="2">InActive</option>
                </select>
              </div>
                  <div className='col-lg-4 mt-2'>
                      <label htmlFor="Choose Dealer" className="lable-cus"> Category Type </label>  
                      <select
                        className="form-select"
                        name="category"
                        value={formData.category}
                        onChange={changecategory}>
 
                        <option value=""> -- Select -- </option>
        <option value="ALL">All</option>
                        {category.map((item) => (
                          <option key={item.id} value={item.category_id}>
                            {item.categoryShortName}
                          </option>
                        ))}
                      </select>
                    </div>
            </div>

               <button 

  type="submit"  
  className="px-3 ms-1 mt-4 py-1 text-white border-0 rounded" 
  style={{ backgroundColor: "#fc692a",fontSize:"0.9rem" }}
   disabled={showPopup}
>
  Submit
</button>
 
 
    <button 
 disabled={showPopup}
  type="submit"  
  onClick={handle1}
  className="px-3 ms-3 mt-4 py-1 text-white border-0 rounded" 
  style={{ backgroundColor: "#fc692a",fontSize:"0.9rem" }}
>
  Cancel
</button>

            {showPopup && (
              <div
                className="popup mt-5"
                style={{ width: "370px", marginLeft: "-90px" }}
              >
                <div
                  className="popup-content d-flex justify-content-center align-items-center"
                  style={{
                    boxShadow: "10px 40px 10px rgba(0, 0, 0, 0.1)",
                    border: "1px solid #fc692a",
                  }}
                >
                  <p>{message}</p>
                  <button
                    className="border-0 rounded text-white m-3"
                    onClick={handleOkPopup}
                  >
                    OK
                  </button>
                </div>
              </div>
            )}
              {loading && (
                    <div className="loading-overlay">
                      <div className="loading-popup">
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                        <span>Please wait, downloading report..</span>
                      </div>
                    </div>

                  )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default Dealerwalletbalance;
