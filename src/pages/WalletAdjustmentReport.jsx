import React, { useEffect, useRef, useState } from 'react';
import '../App.css';
import { dbUrl } from '../components/Baseurl';
import { getDburl, getRouterUrl } from '../components/configloader';
function WalletAdjustmentReport() {
      let role_Id = localStorage.getItem('role_Id');
  let zonename = localStorage.getItem('zoneName');
  let regionname = localStorage.getItem('regionname');
  let ssaname = localStorage.getItem('ssaName');
  let circleName = localStorage.getItem('circleName');
  let ZoneId = localStorage.getItem('zoneId');
  let CircleId = localStorage.getItem('circleId');
 let SsaId  =  localStorage.getItem('ssaId');
  const [formdata, setFormdata] = useState({
    zone_id: '',
    circleId: '',
    ssaId: '',
    msisdn: '',
    walletType: '',
    adjustmentType: '',
    fromDate: '',
    toDate: ''
  });
  const [loading, setLoading] = useState(false);
    const [showTable1, setShowTable1] = useState(false);
    const [downloadUrl, setDownloadUrl] = useState(null);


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
  
        useEffect(() => {
 
    if (role_Id == "1") {
      setshowzonename(true);
      setshowzoneid(false);
      setshowcirclename(false);
      setshowcircleid(true);
      setshowssaid(true);
      setshowssaname(false);
    }
    else if (role_Id == "2") {
      setshowzonename(true);
      setshowzoneid(false);
      setshowcirclename(true);
      setshowcircleid(false);
      setshowssaid(true);
      setshowssaname(false);
    }
    else if (role_Id == "3") {
      setshowzonename(true);
      setshowssaname(true);
      setshowzoneid(false);
      setshowcirclename(true);
      setshowcircleid(false);
      setshowssaid(false);
    }
    else if (role_Id == "6" || role_Id == "4" || role_Id == "5") {
      setshowzonename(false);
      setshowzoneid(true);
      setshowcirclename(false);
      setshowcircleid(true);
      setshowssaid(true);
      setshowssaname(false);
    }
    else {
 
    }
 
  },[role_Id,dbUrl])

  useEffect(() => {
    if (role_Id == "1") {
      fetch(`${dbUrl}/masterdata-db-api/zonebasedcircles?zoneId=${ZoneId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json', // Corrected header value
        },
      })
        .then((response) => response.json())
        .then((data) => {
          console.log('Success:', data.data);
          setregion(data.data);
          console.log(region);
        })
        .catch((error) => {
          console.error('Error:', error);
        });
    }
  }, [dbUrl])
  useEffect(() =>{
if (role_Id == "2"){
      fetch(dbUrl + `/masterdata-db-api/ssas?circleId=${CircleId}`, {
           method: 'GET', // or 'PUT'
           headers: {
             'Content-Type': 'application/json',
           },
         })
           .then((response) => response.json())
           .then((data) => {
             console.log('Success:', data);
             setcity(data.data);
    
           })
           .catch((error) => {
             console.error('Error:', error);
           });
    }
  }, [role_Id, CircleId, dbUrl]);

  const setmssidn = (e) => {
    const input = e.target.value;
    // Remove non-numeric characters (like spaces, letters, symbols)
    const cleanedValue = input.replace(/\D/g, '');
    // Limit to 10 digits max (optional safety, since maxLength is set)
    const limitedValue = cleanedValue.slice(0, 10);
    setFormdata({ ...formdata, [e.target.name]: limitedValue });
  };

  useEffect(() => {
    if (role_Id == "6" || role_Id == "4" || role_Id == "5" ) {
      fetch(dbUrl + '/masterdata-db-api/zones')
        .then((response) => response.json())
        .then((data) => {
          console.log('zones' + JSON.stringify(data.data));
          setzones(data.data);
        })
        .catch((err) => {
          console.log(err.message);
        });
    }
  
    else if (role_Id == "1") {  
      console.log('Passing zonename' + zonename)
      fetch(`${dbUrl}/masterdata-db-api/zonebasedcircles?zoneId=${ZoneId}`, {
        method: 'GET', // or 'PUT'
        headers: {
          'Content-Type': 'applicazonestion/json',
        },
      })
        .then((response) => response.json())
        .then((data) => {
          console.log('Success:', data);
          setregion(data.data);
 
        })
        .catch((error) => {
          console.error('Error:', error);
        });
 
    }
    
    else {
      console.log('zones' + JSON.stringify(data.data));
 
    }
  }, [role_Id,dbUrl]);

 
  useEffect(() => {
    if (role_Id == "1") {
      fetch(`${dbUrl}/masterdata-db-api/zonebasedcircles?zoneId=${ZoneId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json', // Corrected header value
        },
      })
        .then((response) => response.json())
        .then((data) => {
          console.log('Success:', data.data);
          setregion(data.data);
          console.log(region);
        })
        .catch((error) => {
          console.error('Error:', error);
        });
    }
  }, [dbUrl])




       const [Ssaname, setSelectedSsaName] = useState('');
  
      const [city, setcity] = useState([]);
            const [selectedCircleName, setSelectedCircleName] = useState('');
      const [region, setregion] = useState([]);
      const [showcirclename, setshowcirclename] = useState(false);
    const [showcircleid, setshowcircleid] = useState(false);
    const [showssaid, setshowssaid] = useState(false);
    const [showssaname, setshowssaname] = useState(false);
        const [showzonename, setshowzonename] = useState(false);
      const [zones, setzones] = useState([]);
     const [showzoneid, setshowzoneid] = useState(false);

  // const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState('');
  const [data, setData] = useState([]);
  // Format date as dd/MM/yyyy
  const formatDateToDDMMYYYY = (date) => {
    if (!date) return '';
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  };

  // Handle input change
const handleChange = (e) => {
  const { name, value } = e.target;

  // Allow only numbers for specific fields
  if (["msisdn", "zoneId", "circleId", "ssaId"].includes(name)) {
    const numericValue = value.replace(/\D/g, ""); // remove all non-digits
    setFormdata((prev) => ({ ...prev, [name]: numericValue }));
  } 
  // Reset adjustmentType when walletType changes (Ctopup/CBP)
  else if (name === "walletType") {
    setFormdata((prev) => ({
      ...prev,
      walletType: value,
      adjustmentType: "", // reset adjustment type when wallet changes
    }));
  } 
  else {
    setFormdata((prev) => ({ ...prev, [name]: value }));
  }
};


  // Close popup
  const handleOkPopup = () => {
    setShowPopup(false);
    setMessage('');
        setFormdata({
           zone_id:"",
    circleId: "",
    ssaId: "",  
     msisdn:"", 
        walletType: "",
    adjustmentType: "",
    fromDate: "",
    toDate: "",

    })
  };
// Mapping for Wallet & Adjustment labels

// Export Handler



const handle1 = () => {
  window.location.reload("");
}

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

  const getZoneNameFromId = (zoneId) => {
    if (!zoneId || !zones || zones.length === 0) return '';
    const zone = zones.find(z => z.zoneId === parseInt(zoneId));
    return zone ? zone.zoneName : '';
  };

 const submitHandler = async (e) => {
  e.preventDefault();
  setLoading(true);

  const formatDate = (date) => {
    if (!date) return "";
    const [y, m, d] = date.split("-");
    return `${y}-${m}-${d}`;
  };

  const getCircleId = (id) => (id === "ALL" ? null : id);

  const formatName = (name) =>
    name ? name.replace(/\s+/g, "_").toUpperCase() : "DEFAULT";

  let zoneNameToSend = "";
  let circleNameToSend = "";
  let circleIdToUse = "";
    let SsaNameToSend = '';
  const getCircleName = (circleId) => {
    if (!circleId) return '';
    if (circleId === "ALL") return "ALL";

    const circle = region.find(
      c => c.circleId.toString() === circleId
    );
    return circle ? circle.circleName : '';
  };
  // ✅ Role-based handling
  if (role_Id == "1") {
    zoneNameToSend = zonename;
    circleNameToSend = getCircleName(formdata.circleId);
       if(formdata.ssaId){
             
            const selectedSsa = city.find(c => c.ssaId === parseInt(formdata.ssaId));
          SsaNameToSend = selectedSsa ? selectedSsa.ssaName : '';
        }
  }
  else if (role_Id == "2" ) {
    zoneNameToSend = zonename;
    circleNameToSend = circleName; // already available
       if(formdata.ssaId){
             
            const selectedSsa = city.find(c => c.ssaId === parseInt(formdata.ssaId));
          SsaNameToSend = selectedSsa ? selectedSsa.ssaName : '';
        }
  }
  else if ( role_Id == "3"){
zoneNameToSend = zonename;
    circleNameToSend = circleName;
    SsaNameToSend = ssaname;
  }
  else if (role_Id == "4" || role_Id == "5" || role_Id == "6") {
    zoneNameToSend = getZoneNameFromId(formdata.zone_id);
    circleNameToSend = getCircleName(formdata.circleId);
       if(formdata.ssaId){
             
            const selectedSsa = city.find(c => c.ssaId === parseInt(formdata.ssaId));
          SsaNameToSend = selectedSsa ? selectedSsa.ssaName : '';
        }
  };

  // ✅ Final fallback
  if (!circleNameToSend) {
    circleNameToSend = selectedCircleName || "ALL";
  }

  // ✅ Format values
  const formattedZoneName = formatName(zoneNameToSend);
  const formattedCircleName =
    circleNameToSend === "ALL" ? "ALL" : formatName(circleNameToSend);

  const walletTypeForPath =
    formdata.walletType === "Prepaid" ? "Prepaid" : "Postpaid";

  const includeOrExclude =
    formdata.zeroTxn === "excludingZero"
      ? "includingZero"
      : "excludingZero";
  let requestBody;
  let endurl;
  if (formdata.ssaId || formdata.msisdn || (formdata.adjustmentType && formdata.adjustmentType !== "")) {
    requestBody = {
  "reportType": `wallet_adjustment_${walletTypeForPath}`,
  "fromDate": formatDate(formdata.fromDate),
  "toDate": formatDate(formdata.toDate),
  "zone": formattedZoneName,
  "circle": formattedCircleName,
      "ssa": SsaNameToSend ? SsaNameToSend : null,
      "msisdn": formdata.msisdn,
      "adjustmentType": formdata.adjustmentType
    }
endurl = "http://10.44.24.27:8080/reports/export"
}
else{
   requestBody = {
    path: `WALLET_ADJUSTMENT_REPORT/${formattedZoneName}/${walletTypeForPath}`,
    fromDate: formatDate(formdata.fromDate),
    toDate: formatDate(formdata.toDate),
    circleName: formattedCircleName, // ✅ FIXED
  }
  endurl = "https://reportsgui.pyrogroup.com/ctopup-reporting-api/ctopup-api-reports/exportcombinedzip"
}
  console.log("Request Body:", requestBody);

  try {
    const response = await fetch(
      `${endurl}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to generate report");
    }

    const url = data?.data?.downloadUrl;

    if (!url) throw new Error("Download URL not found");

    setDownloadUrl(url);
    setShowTable1(true);

  } catch (err) {
    console.error("Error:", err);
    setMessage(err.message || "No Data Found");
    setShowPopup(true);
  } finally {
    setLoading(false);
  }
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
    if (formdata.reportType === "Summary") {
      reportDisplayName = "WalletAdjustment_Summary";
    } else if (formdata.reportType === "Detailed") {
      reportDisplayName = "WalletAdjustment_Detailed";
    } else {
      reportDisplayName = "WalletAdjustment";
    }

    // Format dates for display (YYYY-MM-DD)
    const fromDateDisplay = formdata.fromDate ? formdata.fromDate : "";
    const toDateDisplay = formdata.toDate ? formdata.toDate : "";
    
    // Create filename with report name and date range
    const fileName = `${reportDisplayName}_${fromDateDisplay}_to_${toDateDisplay}`;
    
    window.open(finalUrl, fileName);

    
    setMessage("");

    setFormdata({
     zone_id: '',
    circle_id: '',
    ssa_id: '',
    msisdn: '',
    walletType: '',
    adjustmentType: '',
    fromDate: '',
    toDate: ''
   
    });

    setSelectedCircleName("");
    setSelectedSsaName("");
  };

     const setCity = e => {
       if (e.target.value === '') {
         setSelectedSsaName('');
         setFormdata({ 
           ...formdata, 
           [e.target.name]: '', 
           msisdn: '', 
           walletType: '', 
           adjustmentType: '', 
           fromDate: '', 
           toDate: '' 
         });
       } else {
         const selectedIndex = e.target.selectedIndex;
         const selectedOption = e.target.options[selectedIndex];
         const ssaName = selectedOption.textContent || selectedOption.innerText;

         setSelectedSsaName(ssaName);
         setFormdata({ 
           ...formdata, 
           [e.target.name]: e.target.value, 
           msisdn: '', 
           walletType: '', 
           adjustmentType: '' 
         });
       }
     }

const handleClick = () => {
        setFormdata({
          zone_id:"",
    circle_id: "",
    ssa_id: "",  
    msisdn:"",
        walletType: "",
    adjustmentType: "",
    fromDate: "",
    toDate: "",
})
}
const today = new Date().toISOString().split("T")[0];
const lastMonth = new Date();
lastMonth.setMonth(lastMonth.getMonth() - 1);
const minDate = lastMonth.toISOString().split("T")[0];
    const changeHandler = e => {
       if (e.target.value === '') {
         // User de-selected zone — clear all list and reset dependent fields
         setFormdata({ 
           ...formdata, 
           [e.target.name]: '', 
           circleId: '', 
           ssaId: '', 
           msisdn: '', 
           walletType: '', 
           adjustmentType: '', 
           fromDate: '', 
           toDate: '' 
         });
         setregion([]);
         setcity([]);
         setSelectedCircleName('');
         setSelectedSsaName('');
       } else {
         const zone_id = e.target.value;
         setFormdata({ 
           ...formdata, 
           [e.target.name]: e.target.value, 
           circleId: '', 
           ssaId: '', 
           msisdn: '', 
           walletType: '', 
           adjustmentType: '' 
         });
         setSelectedCircleName('');
         setSelectedSsaName('');
         setcity([]);
         console.log('Passing zonename' + zonename)
         fetch(`${dbUrl}/masterdata-db-api/zonebasedcircles?zoneId=${zone_id}`, {
           method: 'GET',
           headers: {
             'Content-Type': 'application/json',
           },
         })
           .then((response) => response.json())
           .then((data) => {
             console.log('Success:', data);
             setregion(data.data);
           })
           .catch((error) => {
             console.error('Error:', error);
           });
       }
     }

const handleCancel = () => {
  window.location.reload("")
}
          const changeCity = e => {
            if (e.target.value === '') {
              setSelectedCircleName('');
              setSelectedSsaName('');
              setcity([]);
              setFormdata((prev) => ({
                ...prev,
                [e.target.name]: '',
                ssaId: '',
                msisdn: '',
                walletType: '',
                adjustmentType: '',
                fromDate: '',
                toDate: ''
              }));
            } else {
              const circlename = e.target.value;
              const selectedIndex = e.target.selectedIndex;
              const selectedOption = e.target.options[selectedIndex];
              const circleNameText = selectedOption.textContent || selectedOption.innerText;

              setSelectedCircleName(circleNameText);
              setSelectedSsaName('');
              setFormdata((prev) => ({
                ...prev,
                [e.target.name]: e.target.value,
                ssaId: '',
                msisdn: '',
                walletType: '',
                adjustmentType: ''
              }));

              fetch(dbUrl + `/masterdata-db-api/ssas?circleId=${circlename}`, {
                method: 'GET',
                headers: {
                  'Content-Type': 'application/json',
                },
              })
                .then((response) => response.json())
                .then((data) => {
                  console.log('Success:', data);
                  setcity(data.data);
                })
                .catch((error) => {
                  console.error('Error:', error);
                });
            }
          }

  return (
    <div style={{  marginTop: "100px", marginLeft: "210px"}}>
      <div className="row d-flex justify-content-center" style={{ marginTop: "90px" }}>
        <div className='col-lg-12 form-box form_box_cust border rounded shadow-sm p-4'>
          <center><h4 className="rep-name mb-4">Dealer Wallet Adjustment Report</h4></center>

          <form id="myForm" onSubmit={submitHandler}>
          <div className='row mb-3'>
                    <div className='col-lg-4'>
                      {showzoneid && (
                        <div class="form-group   ">
                          <label for="Date" className="lable-cus ">Select Zone</label><span style={{ color: '#fc692a' }}>*</span>
                          
 
                         <select
                            required
                            disabled={showPopup || showTable1}
                            className="form-select"
                            name="zone_id"
                            value={formdata.zone_id}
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
  <div className="form-group">
    <label htmlFor="zone" className="label-cus">Select Zone</label><span style={{ color: '#fc692a' }}>*</span>
                          
    <div className="form-group">
      <input
        type="text"
           disabled={showPopup || showTable1}
        className="form-control"
        name="zone"
        id="zone"
        value={zonename}
        onChange={(e) => setzones(e.target.value)}
        placeholder="Zone"
      />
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
                               disabled={showPopup || showTable1}
                            value={formdata.circleId}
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
                            value={circleName} onChange={changeCity}
                            name='circleName' placeholder="Circle" />
                        </div>
                      )}
                    </div>
                    <div className='col-lg-4'>
                      {showssaid && (
                        <div class="form-group ">
                          <label for="Date" className="lable-cus">Select SSA</label>
 
                          <select class="form-select" disabled={showPopup || showTable1} value={formdata.ssaId} name="ssaId" onChange={setCity}>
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
  )} 
                          </select>
                        </div>
                      )}
                      {showssaname && (
                        <div class="form-group ">
                          <label for="Date" className="lable-cus">Select SSA</label>
 
                          <input type="name" class="form-control"
                            value={ssaname} onChange={setCity}
                            name='ssaName' placeholder="Ssa" />
                        </div>
                      )}
                    </div>
                  </div>

            <div className='row'>
              <div className='col-lg-4'>
                <label htmlFor="msisdn" className="lable-cus">Mobile Number</label>
                <input
                  type="text"
                  name="msisdn"
                 
                  maxLength={10}
                  value={formdata.msisdn}
                  onChange={handleChange}
                  placeholder='Enter Mobile Number'
                  className="form-control"
                />
              </div>

<div className="col-lg-4">
  <label htmlFor="walletType" className="lable-cus">
    Wallet Type
  </label>
  <span style={{ color: "#fc692a" }}>*</span>
  <select
    className="form-select"
    name="walletType"
    value={formdata.walletType}
    onChange={handleChange}
    required
  >
    <option value="">--Select--</option>
    <option value="Prepaid">Ctopup</option>
    <option value="Postpaid">Cbp</option>
  </select>
</div>

{/* Adjustment Type Field */}
<div className="col-lg-4">
  <label htmlFor="adjustmentType" className="lable-cus">
    Adjustment Type
  </label>
  <span style={{ color: "#fc692a" }}>*</span>
  <select
    required
    className="form-select"
    name="adjustmentType"
    value={formdata.adjustmentType}
    onChange={handleChange}
  >
    <option value="">--Select--</option>

  
    {formdata.walletType === "Prepaid" && (
      <>
         <option value="all">All</option>
        <option value="credit">Credit</option>
        <option value="debit">Debit</option>
      </>
    )}

    {formdata.walletType === "Postpaid" && (
      <>
        <option value="all">All</option>
        <option value="credit">Credit</option>
        <option value="debit">Debit</option>
      </>
    )}
  </select>
</div>


           
               </div>
  <div className='row'>
         <div className="col-md-4 mt-2">
  <label className="form-label">From Date</label><span style={{ color: '#fc692a' }}>*</span>
                          
  <input
    disabled={showPopup || showTable1}
    type="date"
    name="fromDate"
    className="form-control"
    value={formdata.fromDate}
    onChange={handleChange}
        max={new Date().toISOString().split("T")[0]}
    required
  />
</div>

<div className="col-md-4 mt-2">
  <label className="form-label">To Date</label><span style={{ color: '#fc692a' }}>*</span>
                          
  <input
    disabled={showPopup || showTable1}
    type="date"
    name="toDate"
    className="form-control"
    value={formdata.toDate}
    min={formdata.fromDate}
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
                <div className="popup mt-5" style={{ width: '370px', marginLeft: '-90px' }}>
                      <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 10px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
                        <p>{message}</p>
                        <button
                          className='border-0 rounded text-white m-3 '
                          onClick={handleOkPopup}>OK</button>
                      </div>
                    </div>
          )}
           
        </div>
      </div>
          </div>
  );
}

export default WalletAdjustmentReport;