import React, { useState, useEffect } from "react";
import "../App.css";
import { baseurl, baseurl1, baseurl5, dbUrl } from "../components/Baseurl";
import format from "date-fns/format";
import Sidebar from "../components/sidebar/Sidebar";
import { getDburl, getRouterUrl } from '../components/configloader';
function WalletPassbook() {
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
    const [showTable1, setShowTable1] = useState(false);
    const [downloadUrl, setDownloadUrl] = useState(null);
  const [zones, setZones] = useState([]);
  const [region, setRegion] = useState([]);
  const [city, setCityData] = useState([]);

  const [selectedCircleName, setSelectedCircleName] = useState("");
  const [selectedSsaName, setSelectedSsaName] = useState("");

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
    fromDate: "",
    toDate: "",
  });

 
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
    }, [dbUrl]);
  // ---------- FETCH ZONES / CIRCLES / SSAs ----------
  useEffect(() => {
    if (role_Id === "6" || role_Id === "4") {
      fetch(dbUrl + "/masterdata-db-api/zones")
        .then((response) => response.json())
        .then((data) => {
          setZones(data.data);
        })
        .catch((err) => {
          console.log(err.message);
        });
    } else if (role_Id === "2") {
      fetch(dbUrl + `/masterdata-db-api/ssas?circleId=${CircleId}`)
        .then((response) => response.json())
        .then((data) => {
          setCityData(data.data);
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    }
  }, [role_Id, CircleId,dbUrl]);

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
  }, [role_Id,dbUrl]);

  // If role=1 load circles for that zone
  useEffect(() => {
    if (role_Id === "1") {
      fetch(`${dbUrl}/masterdata-db-api/zonebasedcircles?zoneId=${ZoneId}`)
        .then((response) => response.json())
        .then((data) => {
          setRegion(data.data);
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    }
  }, [role_Id, ZoneId,dbUrl]);

  // ---------- HANDLERS ----------
  const changeHandler = (e) => {
    const { name, value } = e.target;
    if (value === '') {
      // User de-selected zone — clear all list and reset dependent fields
      setformData({ 
        ...formData, 
        [name]: '', 
        circleId: '', 
        ssaId: '', 
        msisdn: '', 
        walletType: '', 
        fromDate: '', 
        toDate: '' 
      });
      setRegion([]);
      setCityData([]);
      setSelectedCircleName('');
      setSelectedSsaName('');
    } else {
      setformData((f) => ({ 
        ...f, 
        [name]: value, 
        circleId: '', 
        ssaId: '', 
        msisdn: '', 
        walletType: '' 
      }));
      setSelectedCircleName('');
      setSelectedSsaName('');
      setCityData([]);

      fetch(`${dbUrl}/masterdata-db-api/zonebasedcircles?zoneId=${value}`)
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
    if (value === '') {
      setSelectedCircleName('');
      setSelectedSsaName('');
      setCityData([]);
      setformData((f) => ({ 
        ...f, 
        [name]: '', 
        ssaId: '', 
        msisdn: '', 
        walletType: '', 
        fromDate: '', 
        toDate: '' 
      }));
    } else {
      const selectedIndex = e.target.selectedIndex;
      const selectedOption = e.target.options[selectedIndex];
      const circleNameText = selectedOption.textContent;

      setSelectedCircleName(circleNameText);
      setSelectedSsaName('');
      setformData((f) => ({ 
        ...f, 
        [name]: value, 
        ssaId: '', 
        msisdn: '', 
        walletType: '' 
      }));

      fetch(dbUrl + `/masterdata-db-api/ssas?circleId=${value}`)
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
    if (value === '') {
      setSelectedSsaName('');
      setformData((f) => ({ 
        ...f, 
        [name]: '', 
        msisdn: '', 
        walletType: '', 
        fromDate: '', 
        toDate: '' 
      }));
    } else {
      const selectedIndex = e.target.selectedIndex;
      const selectedOption = e.target.options[selectedIndex];
      const ssaName = selectedOption.textContent;

      setSelectedSsaName(ssaName);
      setformData((f) => ({ 
        ...f, 
        [name]: value, 
        msisdn: '', 
        walletType: '' 
      }));
    }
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
  setShowPopup(false); 
  window.location.href = "WalletPassbook"; // full reload
};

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
const today = new Date().toISOString().split("T")[0];
const lastMonth = new Date();
lastMonth.setMonth(lastMonth.getMonth() - 1);
const minDate = lastMonth.toISOString().split("T")[0];

  // ---------- SUBMIT ----------
 const formatDateToYYYYMMDD = (dateString) => {
  if (!dateString) return '';
  
  // If already in YYYY-MM-DD format, just return it
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    return dateString;
  }

  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  
  return `${year}-${month}-${day}`;
};

// const handleSubmit = async (e) => {
//   e.preventDefault(); // Prevent page reload
//   setLoading(true);

//   // Basic validation
//   if (!formData.walletType || !formData.fromDate || !formData.toDate) {
//     setMessage("Please fill all required fields.");
//     setShowPopup(true);
//     setLoading(false);
//     return;
//   }

//   const fromDateFormatted = formatDateToYYYYMMDD(formData.fromDate);
//   const toDateFormatted = formatDateToYYYYMMDD(formData.toDate);

//   let bodydata = {
//     fromDate: fromDateFormatted,
//     toDate: toDateFormatted,
//     walletType: formData.walletType,
//   };

//   if (formData.msisdn?.trim() !== "") {
//     bodydata.msisdn = formData.msisdn;
//   }

//   // Role-based fields
//   if (role_Id === "1") {
//     bodydata.zoneId = ZoneId;
//     bodydata.circleId = formData.circleId;
//     bodydata.ssaId =
//       formData.ssaId && formData.ssaId !== "ALL" ? formData.ssaId : null;
//   } else if (role_Id === "2") {
//     bodydata.zoneId = ZoneId;
//     bodydata.circleId = CircleId;
//     bodydata.ssaId =
//       formData.ssaId && formData.ssaId !== "ALL" ? formData.ssaId : null;
//   } else if (role_Id === "3") {
//     bodydata.zoneId = ZoneId;
//     bodydata.circleId = CircleId;
//     bodydata.ssaId = SsaId && SsaId !== "ALL" ? SsaId : null;
//   } else {
//     bodydata.zoneId = formData.zone_id;
//     bodydata.circleId = formData.circleId;
//     bodydata.ssaId =
//       formData.ssaId && formData.ssaId !== "ALL" ? formData.ssaId : null;
//   }

//   console.log("Request Body:", bodydata);

//   try {
//     const response = await fetch(
//       `${routerUrl}/ctopup-api-reports/walletTransactions`,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(bodydata),
//       }
//     );

//      if (!response.ok) throw new Error("Failed to generate report");

//       const metadata = await response.json();
//       console.log("Metadata:", metadata);

//       if (!metadata.downloadUrl) throw new Error("Download URL not found");
//       setDownloadUrl(metadata.downloadUrl);
//       setShowTable1(true);
//     } catch (err) {
//       console.error("Error:", err);
//       setMessage("No Data Found");
//       setShowPopup(true);
//     } finally {
//       setLoading(false);
//     }
// };


 const getZoneNameFromId = (zoneId) => {
    if (!zoneId || !zones || zones.length === 0) return '';
    const zone = zones.find(z => z.zoneId === parseInt(zoneId));
    return zone ? zone.zoneName : '';
  };

  const downloadCsv = () => {
    setShowPopup(false);
setShowTable1(false);
    let finalUrl = downloadUrl;
    if (downloadUrl && !downloadUrl.startsWith('http')) {
      finalUrl = routerUrl + downloadUrl;
    }

    // Determine report name based on selected report type
    let reportDisplayName = "";
    if (formData.reportType === "Summary") {
      reportDisplayName = "WALLET_PASSBOOK_REPORT_Summary";
    } else if (formData.reportType === "Detailed") {
      reportDisplayName = "WALLET_PASSBOOK_REPORT_Detailed";
    } else {
      reportDisplayName = "WALLET_PASSBOOK_REPORT";
    }

    // Format dates for display (YYYY-MM-DD)
    const fromDateDisplay = formData.fromDate ? formData.fromDate : "";
    const toDateDisplay = formData.toDate ? formData.toDate : "";
    
    // Create filename with report name and date range
    const fileName = `${reportDisplayName}_${fromDateDisplay}_to_${toDateDisplay}`;
    
    window.open(finalUrl, fileName);

    setShowTable1(false);
    setMessage("");

    setformData({
       zone_id: "",
    circleId: "",
    ssaId: "",
    msisdn: "",
    walletType: "",
    fromDate: "",
    toDate: "",
   
    });

    setSelectedCircleName("");
    setSelectedSsaName("");
  };



  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const fromDateFormatted = formatDateToYYYYMMDD(formData.fromDate);
    const toDateFormatted = formatDateToYYYYMMDD(formData.toDate);
    const isDetailedReport = formData.reportType === "Detailed";

  // ========== DETAILED REPORT ==========
  let zoneNameToSend = '';
  let circleNameToSend = '';
let SsaNameToSend = '';
  // ✅ Helper function
  const getCircleName = (circleId) => {
    if (!circleId) return '';
    if (circleId === "ALL") return "ALL";

    const circle = region.find(
      c => c.circleId.toString() === circleId
    );
    return circle ? circle.circleName : '';
  };

  // ✅ Set zone & circle based on role
  if (role_Id == "1") {
    zoneNameToSend = zonename;
    circleNameToSend = getCircleName(formData.circleId);
  }
  else if (role_Id == "2" || role_Id == "3") {
    zoneNameToSend = zonename;
    circleNameToSend = circleName; // already available
  }
  else if (role_Id == "4" || role_Id == "5" || role_Id == "6") {
    zoneNameToSend = getZoneNameFromId(formData.zone_id);
    circleNameToSend = getCircleName(formData.circleId);
  }

  
       
  // ✅ Fallback safety
  if (!circleNameToSend && selectedCircleName) {
    circleNameToSend = selectedCircleName;
  }

  // ✅ SSA Name Population
  if (formData.ssaId && formData.ssaId !== "ALL") {
    const selectedSsa = city.find(
      c => c.ssaId.toString() === formData.ssaId.toString()
    );
    SsaNameToSend = selectedSsa ? selectedSsa.ssaName : selectedSsaName;
  }

  // ✅ Format zone
  const formattedZoneName = zoneNameToSend
    ? zoneNameToSend.replace(/\s+/g, '_').toUpperCase()
    : 'DEFAULT';

    let requestBody ;
     let endurl;
if (formData.ssaId || formData.msisdn){
   requestBody = {
    reportType: `wallet_passbook_${formData.walletType}`,
    fromDate: fromDateFormatted,
    toDate: toDateFormatted,
    zone: formattedZoneName,
    circle: circleNameToSend,
    ssa: SsaNameToSend ? SsaNameToSend : null ,
    msisdn: formData.msisdn,
    walletType: formData.walletType
  };
   endurl = "http://10.44.24.27:8080/reports/export"
}
else{
   requestBody = {
    path: `WALLET_PASSBOOK_REPORT/${formattedZoneName}/${formData.walletType}`,
    fromDate: fromDateFormatted,
    toDate: toDateFormatted,
    circleName: circleNameToSend
  };
  endurl = "https://reportsgui.pyrogroup.com/ctopup-reporting-api/ctopup-api-reports/exportcombinedzip"
}


  console.log("Detailed Report Request Body:", requestBody);

  try {
    const response = await fetch(`${endurl}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestBody),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.message || `Error: ${response.status}`);
    }

    if (responseData.status === 200 && responseData?.data?.downloadUrl) {
      setDownloadUrl(responseData.data.downloadUrl);
      setShowTable1(true);
      setMessage(responseData.message || "");
    } else {
      throw new Error(responseData.message || "Failed to generate report");
    }

  } catch (err) {
    console.error("Error:", err);
    setMessage(err.message || "An error occurred");
    setShowPopup(true);
  } finally {
    setLoading(false);
  }


  };



const handle1 = () => {
  window.location.reload("")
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
          <h4 className="text-center mb-4">Wallet Passbook</h4>
          <form id="walletForm" onSubmit={handleSubmit}>
                <div className='row mb-3'>
                        <div className='col-lg-4'>
                       {showzoneid && (
                           <div class="form-group   ">
                           <label for="Date" className="lable-cus">Select Zone</label><span style={{ color: '#fc692a' }}>*</span>
                          
                          
          <select 
                           required 
                           className="form-select"
                           name="zone_id" 
                             value={formData.zone_id}
                          disabled={showPopup || showTable1}
                              onChange={changeHandler}>
                             <option value=""> -- Select    -- </option>
 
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
                           <label for="Date" className="lable-cus ">Select Zone</label><span style={{ color: '#fc692a' }}>*</span>
                          
                          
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
                            <label for="Date" className="lable-cus">Select Circle</label><span style={{ color: '#fc692a' }}>*</span>
                          
                           
                            <select className="form-select"
                         required
                          value={formData.circleId} 
                          disabled={showPopup || showTable1}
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
                            <label for="Date" className="lable-cus">Select Circle</label><span style={{ color: '#fc692a' }}>*</span>
                          
                           
                            <input type="name" class="form-control"
                           value={circleName}
                           disabled={showPopup || showTable1} onChange={changeCity}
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
                                                            {city?.length > 0 ? (
    <>
      <option value="ALL">All</option>
      {city.map((cityes) => (
        <option key={cityes.id} value={cityes.ssaId}>
          {cityes.ssaName}
        </option>
      ))}
    </>
  ) : (
    <option disabled>No cities available</option>
  )}                             </select>
                          </div>
                          )}


                             {showssaname &&(
                          <div class="form-group ">
                            <label for="Date" className="lable-cus">Select SSA</label>
          
                            <input type="name" class="form-control"
                           value={ssaname}
                           disabled={showPopup || showTable1} onChange={setCity}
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
                  disabled={showPopup || showTable1}
                />
              </div>
  <div className="col-4 ">
                <label className="form-label">Wallet Type</label><span style={{ color: '#fc692a' }}>*</span>
                          
                <select
                  name="walletType"
                  className="form-select"
                  value={formData.walletType}
                  onChange={handleChange}
                  required
                  disabled={showPopup || showTable1}
                >
                  <option value="">-- Select --</option>
                  <option value="Prepaid">Ctopup-up</option>
                  <option value="Postpaid">CBP</option>
                </select>
              </div>




         <div className="col-4" >
  <label className="form-label ">From Date</label><span style={{ color: '#fc692a' }}>*</span>
                          
  <input
    disabled={showPopup || showTable1}
    type="date"
    name="fromDate"
    className="form-control"
    value={formData.fromDate}
    onChange={handleChange}
          max={new Date().toISOString().split("T")[0]}   // ✅ Today
    required
  />
</div>
            
            </div>
            <div className="row">


<div className="col-md-4 mt-2">
  <label className="form-label">To Date</label><span style={{ color: '#fc692a' }}>*</span>
                          
  <input
    disabled={showPopup || showTable1}
    type="date"
    name="toDate"
    className="form-control"
    value={formData.toDate}
    min={formData.fromDate}
    onChange={handleChange}
        max={new Date().toISOString().split("T")[0]}
    required
  />
</div>
            </div>

           {!(showTable1) && (
                    <div className='row m-1 '>
                      <div className='col  mt-3' style={{ marginLeft: "-15px" }}>
                        <button
                          className=' border-0 rounded px-2 py-1 text-white m-1 '
                          style={{ backgroundColor: "#fc692a", fontSize: "0.9rem" }}
                          type="submit"
                          disabled={showPopup || showTable1}
                        >
                          Submit
                        </button>
                        <button
                          className='border-0 rounded px-2 py-1 text-white m-1 '
                          style={{ fontSize: '0.9rem', marginLeft: "-20px", backgroundColor: "#fc692a" }}
                          type="button"
                          onClick={handle1}
                          disabled={showPopup || showTable1}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                  {showTable1 && (
                    <div className="sales-export mb-3 mt-3">
                      <div className="row justify-content-md-start justify-content-center">
                        <div className="col-auto text-md-start text-center ">
                          <button
                            className=" btn btn-success border-0 rounded px-2 py-1 text-white m-1 mt-3 me-2 mb-3 responsive-button"
                            style={{ fontSize: '0.9rem' }}
                            type="button"
                            onClick={downloadCsv}
                          >
                            Export to CSV
                          </button>

                          <button
                            className="btn btn-success  border-0 rounded px-2 py-1 text-white m-1 ms-2"
                            style={{ fontSize: '0.9rem' }}
                            type="button"
                            onClick={handleCancel}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>

                  )}
                   </form>
  {loading && (
                    <div className="loading-overlay">
                      <div className="loading-popup">
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                        <span>Please wait, downloading report..</span>
                      </div>
                    </div>

                  )}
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
         
        </div>
      </div>
    </div>
  );
}

export default WalletPassbook;
