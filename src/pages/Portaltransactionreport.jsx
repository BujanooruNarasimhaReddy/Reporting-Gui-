import React, { useEffect, useRef, useState } from 'react';
import '../App.css'
import { dbUrl } from '../components/Baseurl';
import { exportcsvurl } from '../components/Baseurl';
import { DateRangePicker } from 'react-date-range';
import format from 'date-fns/format';
import { useForm } from 'react-hook-form';
import Sidebar from '../components/sidebar/Sidebar';
import MaterialTable from "material-table";
import { ThemeProvider, createTheme } from '@mui/material';
 import { getDburl, getRouterUrl } from '../components/configloader';

function Portaltransactionreport() {
  const defaultMaterialTheme = createTheme();
  const [zones, setzones] = useState([]);
  const [region, setregion] = useState([]);
  const [city, setcity] = useState([]);
  const [showDate, setshowDate] = useState(false);
  const [showDate1, setshowDate1] = useState(false);
  const [message, setMessage] = useState("");
   let roleid = localStorage.getItem('role_Id');
  const [showPopup, setShowPopup] = useState(false);
  let zonename = localStorage.getItem('zoneName');
  let regionname = localStorage.getItem('regionname');
  let ssaname = localStorage.getItem('ssaName');
  let circleName = localStorage.getItem('circleName');
  let ZoneId = localStorage.getItem('zoneId');
  let CircleId = localStorage.getItem('circleId');
  let ssaId = localStorage.getItem('ssaId');
  
  console.log("Retrieved from localStorage: " + ZoneId);
  console.log("Retrieved from localStorage: " + CircleId);
  console.log("Retrieved from sessionStorage: " + CircleId);
  console.log(CircleId);
  console.log('roleid: ' + roleid);
 
  console.log('zonename: ' + zonename);
 
  console.log('regionname: ' + circleName);
 
     const handleOkPopup = () => {
     setLoading(false);
   window.location.href = 'Portaltransactionreport';
   
  }
    const [loading, setLoading] = useState(false);
 const [routerUrl, setRouterUrl] = useState("");
     const [dbUrl, setDbUrl] = useState("");
  const [showTable1, setShowTable1] = useState(false);
 
   const [downloadUrl, setDownloadUrl] = useState(null); 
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

  useEffect(() => {
    if (roleid == "6" || roleid == "4" || roleid == "5" ) {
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
  
    else if (roleid == "1") {  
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
  }, [roleid,dbUrl]);
  
 
 
 
 
  const [msisdnshow, setMsisdnshow] = useState(false);
  const [range, setRange] = useState([
    {
      fromDate: new Date(),
      toDate: new Date(),
      key: 'selection'
    }
  ])
  const [formdata, setformData] = useState({
    zoneId: '',
    circleId: '',
    ssaId: '' ,
   fromDate: '', // or initialize with a default date in "yyyy-MM-dd" format
  toDate: '',
  
 
  });
 
  const [selectedDate, setSelectedDate] = useState('');
  const [data, setData] = useState([]);
 
  const { selecttype, salestype, msisdn, citytype, walletType } = formdata;
 
  const [columns, setColumns] = useState([{}]);
 
  const changeHandler = e => {
    if (e.target.value == '') {
      setformData({ ...formdata, [e.target.name]: [e.target.value] })
 
    }
 
    else {
 
      const zone_id = e.target.value
      setformData({ ...formdata, [e.target.name]: e.target.value })
      console.log('Passing zonename' + zone_id)
      fetch(`${dbUrl}/masterdata-db-api/zonebasedcircles?zoneId=${zone_id}`, {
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
  }
 
  const handleDateChange = (event) => {
    const { name, value } = event.target;
    setformData(prevFormData => ({
      ...prevFormData,
      [name]: value,
    }));
  };
  
 
  console.log("Retrieved from sessionStorage: " + CircleId);
  const setdata = e => {
    setformData({ ...formdata,
       [e.target.name]:
        e.target.value })
 
  }
const handleClick = () => {
  window.location.reload("");
}
  useEffect(() => {
    if(roleid === "1" ){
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
         else if(roleid === "2" ) {
        fetch(`${dbUrl}/masterdata-db-api/ssas?circleId=${CircleId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        })
        .then((response) => response.json())
        .then((data) => {
            console.log('SSA Data Fetch Success:', data);
            setcity(data.data);  // Assuming 'setcity' updates the 'city' state
        })
        .catch((error) => {
            console.error('Error Fetching SSA Data:', error);
        });
    }
 
 
}, [roleid, CircleId]); // Dependency array
circleName = sessionStorage.getItem('circleName');
console.log(circleName);
  const changeCity = e => {
    console.log("Name:", e.target.name, "Value:", e.target.value);
 
    const selectedIndex = e.target.selectedIndex; // Get the index of the selected option
    const selectedOption = e.target.options[selectedIndex]; // Get the selected option element
    const circleName = selectedOption.textContent || selectedOption.innerText;
    
    setSelectedCircleName(selectedCircleName || circleName); // Store the selected circle name
    if (roleid === "2") {
      setSelectedCircleName(circleName);
      console.log('Circle Name from Session:', circleName); // Log the session-stored circle name
    }
        else if(roleid === "6" ) {
      fetch(`${dbUrl}/masterdata-db-api/ssas?circleId=${selectedCircleName}`, {
          method: 'GET',
          headers: {
              'Content-Type': 'application/json',
          },
      })
      .then((response) => response.json())
      .then((data) => {
          console.log('SSA Data Fetch Success:', data);
          setcity(data.data);  // Assuming 'setcity' updates the 'city' state
      })
      .catch((error) => {
          console.error('Error Fetching SSA Data:', error);
      });
  }
 
    else {
      setSelectedCircleName(selectedCircleName);
      console.log('Selected Circle Name:', selectedCircleName); // Log the selected circle name
    }
    console.log('Selected Circle Name:', selectedOption.textContent || selectedOption.innerText);
 
    if (e.target.value === '') {
        setformData({ ...formdata, [e.target.name]: e.target.value });
    }
     else {
      const circlename = e.target.value
      const zonename = formdata.salestype;
      console.log('Passing city zoneid' + zonename)
 
      setformData({ ...formdata, [e.target.name]: e.target.value })
      console.log('Passing zoneid' + zonename)
      if (roleid == "1") {
        fetch(dbUrl + `/masterdata-db-api/ssas?circleId=${circlename}`, {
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
  
      else {
        fetch(dbUrl + `/masterdata-db-api/ssas?circleId=${circlename}`, {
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
 
    }
  }
  const [selectedCircleName, setSelectedCircleName] = useState('');
  const [selectedSsaName, setSelectedSsaName] = useState('');
  const setCity = e => {
    const city = e.target.value
    const selectedIndex = e.target.selectedIndex; // Get the index of the selected option
    const selectedOption = e.target.options[selectedIndex]; // Get the selected option element
    const ssaName = selectedOption.textContent || selectedOption.innerText;
    
    setSelectedSsaName(ssaName); // Store the selected circle name
 
    setformData({ ...formdata, [e.target.name]: e.target.value })
  }
 
  const setmssidn = e => {
    setformData({ ...formdata, [e.target.name]: e.target.value })
  }
 
  const setwalletype = e => {
    setformData({ ...formdata, [e.target.name]: e.target.value })
 
  
 
  }
  const setTimespan = e => {
    setformData({ ...formdata, [e.target.name]: e.target.value })
 
    if (e.target.value == 'monthly'){
      setshowDate(true);
      setshowDate1(false);
    }
    else{
      setshowDate(false);
      setshowDate1(true);
    }
 
  }
 
  const {
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onChange',
  })

 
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

  const downloadCsv = () => {
    setShowPopup(false);

    let finalUrl = downloadUrl;
    if (downloadUrl && !downloadUrl.startsWith('http')) {
      finalUrl = routerUrl + downloadUrl;
    }

    // Determine report name based on selected report type
    let reportDisplayName = "";
    if (formdata.reportType === "Summary") {
      reportDisplayName = "PORTAL_REPORT_Summary";
    } else if (formdata.reportType === "Detailed") {
      reportDisplayName = "PORTAL_REPORT_Detailed";
    } else {
      reportDisplayName = "PORTAL_REPORT";
    }

    // Format dates for display (YYYY-MM-DD)
    const fromDateDisplay = formdata.fromDate ? formdata.fromDate : "";
    const toDateDisplay = formdata.toDate ? formdata.toDate : "";
    
    // Create filename with report name and date range
    const fileName = `${reportDisplayName}_${fromDateDisplay}_to_${toDateDisplay}`;
    
    window.open(finalUrl, fileName);

    setShowTable1(false);
    setMessage("");

    setformData({
      zone_id: "",
      circleId: "",
      ssaId: "",
     
      fromDate: "",
      toDate: "",
   
    });

    setSelectedCircleName("");
    setSelectedSsaName("");
  };

  const submitHandler = async (e) => {
    // e.preventDefault();
    setLoading(true);

    const fromDateFormatted = formatDateToYYYYMMDD(formdata.fromDate);
    const toDateFormatted = formatDateToYYYYMMDD(formdata.toDate);
    const isDetailedReport = formdata.reportType === "Detailed";

  // ========== DETAILED REPORT ==========
  let zoneNameToSend = '';
  let circleNameToSend = '';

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
  if (roleid == "1") {
    zoneNameToSend = zonename;
    circleNameToSend = getCircleName(formdata.circleId);
  }
  else if (roleid == "2" || roleid == "3") {
    zoneNameToSend = zonename;
    circleNameToSend = circleName; // already available
  }
  else if (roleid == "4" || roleid == "5" || roleid == "6") {
    zoneNameToSend = getZoneNameFromId(formdata.zone_id);
    circleNameToSend = getCircleName(formdata.circleId);
  }

  // ✅ Fallback safety
  if (!circleNameToSend && selectedCircleName) {
    circleNameToSend = selectedCircleName;
  }

  // ✅ Format zone
  const formattedZoneName = zoneNameToSend
    ? zoneNameToSend.replace(/\s+/g, '_').toUpperCase()
    : 'DEFAULT';

  const requestBody = {
    path: `SELF_CARE_PORTAL_REPORT/${formattedZoneName}/portal`,
    fromDate: fromDateFormatted,
    toDate: toDateFormatted,
    circleName: circleNameToSend
  };

  console.log("Detailed Report Request Body:", requestBody);

  try {
    const response = await fetch(`${routerUrl}/ctopup-api-reports/exportcombinedzip`, {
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
  const handleCancel = () => {
    window.location.reload("");
  }

 const handle1 = () => {
     window.location.reload("");
 }
  const today = format(new Date(), 'yyyy-MM-dd');
 
    const handleChange = (e) => {
    const { name, value , type } = e.target;
          let processedValue = value;
         processedValue =  processedValue.trim();
if (type == 'tel'){
 
          processedValue = value.replace(/\D/g, "");
              processedValue = processedValue.slice(0, 10);
}
 
    setformData(f => ({ ...f, [name]: processedValue }));
  };
 
  const options = { exportButton: {csv:true}, exportFileName: 'Sales_Reconciliation_Report', exportAllData: true }
 
  const [show, setShow] = useState(true);
  if (roleid == "1") {
    return (
 
      <div className={show ? '' : null} style={{  marginTop: "100px", marginLeft: "210px"}}>
        <div className='slide-toggle' onClick={() => setShow(!show)}>
          <Sidebar />
          <div className="row d-flex justify-content-center">
            <div className='col-lg-12 form-box form_box_cust border rounded shadow-sm p-4'>
 
            <h4 className="rep-name text-center mb-4">Portal Transaction Report</h4>
              <div class="form-box form_box_cust ">
                <div class="form-section" >
 
                  <form onSubmit={handleSubmit(submitHandler)} id="myForm">
                    <div className='row'>
                      <div className='col-lg-4'>
                      <div class="form-group ">
                          <label for="zone" className="lable-cus">Zone</label><span style={{ color: '#fc692a' }}>*</span>
                          <input
        type="text"
        className="form-control"
        name="zone"
        id="zone"
        required
        value={zonename}
        disabled={showPopup || showTable1}
        onChange={(e) => setzones(e.target.value)}
        placeholder="Zone"
      />
                        </div>
                      </div>
                      <div className='col-lg-4'>
                        <div class="form-group">
                          <label for="Date" className="lable-cus">Select Circle</label><span style={{ color: '#fc692a' }}>*</span>
                          <select className="form-select"
                           required
                                 disabled={showPopup || showTable1}
                          value={formdata.circleId}  name="circleId" onChange={changeCity}>
  <option value=""> -- Select -- </option>
  {region.map((regiondata) => (
    <option key={regiondata.id} value={regiondata.circleId}>
      {regiondata.circleName}
    </option>
  ))}
</select>
                        </div>
                      </div>
                       
                     
                  </div>
 
                    <div className='row'>
<div className='col-lg-4 mt-2'>
<label htmlFor="fromDate" className="lable-cus">From-Date</label><span style={{ color: '#fc692a' }}>*</span>
  <input
    type="date"
    name="fromDate"
    disabled={showPopup || showTable1}
    className="form-control"
    value={formdata.fromDate}
    onChange={handleChange}
            max={new Date().toISOString().split("T")[0]}

    required
  />
 
</div>
<div className='col-4 mt-3'>
<label htmlFor="toDate" className="lable-cus">To-Date</label><span style={{ color: '#fc692a' }}>*</span>
   <input
    type="date"
    name="toDate"
    disabled={showPopup || showTable1}
    className="form-control"
    value={formdata.toDate}
    onChange={handleChange}
    min={formdata.fromDate}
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
          
                </div>
              </div>
            </div>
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
 
    )
  }
 
  else if (roleid == "2") {
    return (
      <div className={show ? '' : null} style={{marginTop:"90px",marginLeft:"250px"}}>
 
        <div className='slide-toggle' onClick={() => setShow(!show)}>
 
          <Sidebar />
          <div className="row d-flex justify-content-center">
            <div className='col-lg-12 form-box form_box_cust border rounded shadow-sm p-4'>
              <h4 className="rep-name text-center mb-4">Portal Transaction Report</h4>
              <div class="form-box form_box_cust">
                <div class="form-section form ">
                  <form onSubmit={handleSubmit(submitHandler)} id="myForm">
                    <div className='row'>
                      <div className='col-lg-4'>
                        <div class="form-group ">
                          <label for="zone" className="lable-cus">Zone</label><span style={{ color: '#fc692a' }}>*</span>
                          <input type="name" class="form-control"
                           value={zonename} onChange={setmssidn}
                           disabled={showPopup || showTable1}
                            required
                            name='zone' placeholder="zone" />
                        </div>
                      </div>
                      <div className='col-lg-4'>
                        <div class="form-group">
                        <label for="circle" className="lable-cus">Circle</label><span style={{ color: '#fc692a' }}>*</span>
                          <input type="name" class="form-control"
                           value={circleName} onChange={changeCity}
                            required
                           name='circleName' placeholder="Circle" />
                        </div>
                      </div>

                     
                  </div>
 
                    <div className='row'>
<div className='col-lg-4 mt-3'>
<label htmlFor="fromDate" className="lable-cus">From-Date</label><span style={{ color: '#fc692a' }}>*</span>
  <input
    type="date"
    name="fromDate"
    disabled={showPopup || showTable1}
    className="form-control"
    value={formdata.fromDate}
    onChange={handleChange}
     max={new Date().toISOString().split("T")[0]}
    required
  />
 
</div>
<div className='col-4 mt-3'>
<label htmlFor="toDate" className="lable-cus">To-Date</label><span style={{ color: '#fc692a' }}>*</span>
   <input
    type="date"
    name="toDate"
    disabled={showPopup || showTable1}
    className="form-control"
    value={formdata.toDate}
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
        
                </div>
              </div>
 
            </div>
 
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
  {loading && (
                    <div className="loading-overlay">
                      <div className="loading-popup">
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                        <span>Please wait, downloading report..</span>
                      </div>
                    </div>

                  )}
          </div>
        </div>
      </div>
    )
  }
   else if (roleid == "3") {
    return (
    <div className={show ? '' : null} style={{marginTop:"90px",marginLeft:"250px"}}>
 
        <div className='slide-toggle' onClick={() => setShow(!show)}>
          <Sidebar />
          <div className="row d-flex justify-content-center">
            <div className='col-lg-12 form-box form_box_cust border rounded shadow-sm p-4'>
 
              <h4 className="rep-name text-center mb-4">Portal Transaction Report</h4>
              <div class="form-box form_box_cust">
 
                <div class="form-section">
 
                  <form onSubmit={handleSubmit(submitHandler)} id="myForm">
                    <div className='row'>
                      <div className='col-lg-4'>
                        <div class="form-group">
                          <label for="zone" className="lable-cus">Zone</label><span style={{ color: '#fc692a' }}>*</span>
                          <input type="name" class="form-control"
                          value={zonename} onChange={setmssidn}
                           required
                           name='zone' placeholder="zone" />
                        </div>
                      </div>
                      <div className='col-lg-4'>
                        <div class="form-group">
                          <label for="circle" className="lable-cus">Circle</label><span style={{ color: '#fc692a' }}>*</span>
                          <input type="name" class="form-control"
                           value={circleName} onChange={setmssidn}
                            required
                           name='regionname' placeholder="Circle" />
                        </div>
                      </div>

                     
                  </div>
 
                    <div className='row'>
<div className='col-lg-4 mt-3'>
<label htmlFor="fromDate" className="lable-cus">From-Date</label><span style={{ color: '#fc692a' }}>*</span>
  <input
    type="date"
    name="fromDate"
    disabled={showPopup || showTable1}
    className="form-control"
    value={formdata.fromDate}
    onChange={handleChange}
     max={new Date().toISOString().split("T")[0]}
    required
  />
 
</div>
<div className='col-4 mt-3'>
<label htmlFor="toDate" className="lable-cus">To-Date</label><span style={{ color: '#fc692a' }}>*</span>
   <input
    type="date"
    name="toDate"
    disabled={showPopup || showTable1}
    className="form-control"
    value={formdata.toDate}
    onChange={handleChange}
     max={new Date().toISOString().split("T")[0]}
    required
  />
 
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
</div>
 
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
       
                </div>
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
                       
 
                <div>
 
                </div>
              </div>
 
            </div>
 
 
 
          </div>
        </div>
      </div>
    )
  }
  else {
    return (
      <div className={show ? '' : null} style={{marginTop:"90px",marginLeft:"250px"}}>
        <div className='slide-toggle' onClick={() => setShow(!show)}>
          <Sidebar />
          <div className="row d-flex justify-content-center">
            <div className='col-lg-12 form-box form_box_cust border rounded shadow-sm p-4'>
              <h4 className="rep-name text-center mb-4">Portal Transaction Report</h4>
              <div class="form-box form_box_cust">
                <div class="form-section">
                  <form onSubmit={handleSubmit(submitHandler)} id="myForm">
                  <div className='row'>
                      <div className='col-lg-4'>
                      <div class="form-group">
                          <label for="Date" className="lable-cus">Select Zone</label><span style={{ color: '#fc692a' }}>*</span>
                          <select name="zone_id"   disabled={showPopup || showTable1} required class="form-select" value={formdata.zone_id} onChange={changeHandler}>
                            <option value=""> -- Select    -- </option>
 
                        {zones.map((zone) => (
                              <option key={zone.id} value={zone.zoneId}>
                                {zone.zoneName}
                              </option>
                            ))}
 
 
                          </select>
                        </div>
                      </div>
                      <div className='col-lg-4'>
                        <div class="form-group">
                          <label for="Date"   disabled={showPopup || showTable1} className="lable-cus">Select Circle</label><span style={{ color: '#fc692a' }}>*</span>
                          <select className="form-select" value={formdata.circleId}  name="circleId" onChange={changeCity}>
  <option value=""> -- Select -- </option>
  {region.map((regiondata) => (
    <option key={regiondata.id} value={regiondata.circleId}>
      {regiondata.circleName}
    </option>
  ))}
</select>
                        </div>
                         </div>

                     
                  </div>
 
                    <div className='row'>
                         
<div className='col-lg-4 mt-3'>
<label htmlFor="fromDate" className="lable-cus">From-Date</label><span style={{ color: '#fc692a' }}>*</span>
  <input
    type="date"
    name="fromDate"
    disabled={showPopup || showTable1}
    className="form-control"
    value={formdata.fromDate}
    onChange={handleChange}
     max={new Date().toISOString().split("T")[0]}
    required
  />
 
</div>
<div className='col-4 mt-3'>
<label htmlFor="toDate" className="lable-cus">To-Date</label><span style={{ color: '#fc692a' }}>*</span>
   <input
    type="date"
    name="toDate"
    disabled={showPopup || showTable1}
    className="form-control"
    value={formdata.toDate}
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
 
 
       
         
 
          </div>
        </div>
      </div>
    )
  }
 
}
 
export default Portaltransactionreport;