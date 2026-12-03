import React, { useEffect, useRef, useState } from 'react';
import '../App.css';
import '../pages/Footer';
import {  dbUrl} from '../components/Baseurl';
import format from 'date-fns/format';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import { DateRangePicker } from 'react-date-range';
import { useForm } from 'react-hook-form';
import Sidebar from '../components/sidebar/Sidebar';
import MaterialTable from "material-table";
import { ThemeProvider, createTheme } from '@mui/material';
import { Footer } from 'rsuite';
import { getDburl, getRouterUrl } from '../components/configloader';
 
function TransactionReport() {
  const [loading, setLoading] = useState(false);
   const [message, setMessage] = useState("");
    const [selectedCircleName, setSelectedCircleName] = useState('');
    const [Ssaname, setSelectedSsaName] = useState('');
  const [showPopup, setShowPopup] = useState(false);
    const [showzonename, setshowzonename] = useState(false);
  const [showzoneid, setshowzoneid] = useState(false);
  const [showcirclename, setshowcirclename] = useState(false);
  const [showcircleid, setshowcircleid] = useState(false);
  const [showssaid, setshowssaid] = useState(false);
      const [showTable1, setShowTable1] = useState(false);
      const [downloadUrl, setDownloadUrl] = useState(null);
  const [showssaname, setshowssaname] = useState(false);
  const [zones, setzones] = useState([]);
  const [region, setregion] = useState([]);
  const [city, setcity] = useState([]);
  let role_Id = localStorage.getItem('role_Id');
  let zonename = localStorage.getItem('zoneName');
  let regionname = localStorage.getItem('regionname');
  let ssaname = localStorage.getItem('ssaName');
  let circleName = localStorage.getItem('circleName');
  let ZoneId = localStorage.getItem('zoneId');
  let CircleId = localStorage.getItem('circleId');
  let ssaId = localStorage.getItem('ssaId');
 
 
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
     const handleOkPopup = () => {
     setLoading(false);
   window.location.href = 'TransactionReport';
   
  }
 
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
 
  }, [role_Id,dbUrl])
 
  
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
 
  const [formdata, setformData] = useState({
    zone_id: localStorage.getItem('zoneId') || "",
    circleId: "",
    fromDate: "",
    toDate: "",
 
  });
   const [data, setData] = useState([]);
 
 
   const changeHandler = e => {
        if (e.target.value === '') {
          // User de-selected zone — clear all list and reset dependent fields
          setformData({ 
            ...formdata, 
            [e.target.name]: '', 
            circleId: '', 
            fromDate: '', 
            toDate: '' 
          });
          setregion([]);
          setcity([]);
          setSelectedCircleName('');
          setSelectedSsaName('');
        } else {
          const zone_id = e.target.value;
          setformData({ 
            ...formdata, 
            [e.target.name]: e.target.value, 
            circleId: '' 
          });
          setSelectedCircleName('');
          setSelectedSsaName('');
          setcity([]);
          
          fetch(`${dbUrl}/masterdata-db-api/zonebasedcircles?zoneId=${zone_id}`, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          })
            .then((response) => response.json())
            .then((data) => {
              setregion(data.data);
            })
            .catch((error) => {
              console.error('Error:', error);
            });
        }
      };

      const handleClick = () => {
        window.location.reload("")
      }
     const changeCity = e => {
       if (e.target.value === '') {
         setSelectedCircleName('');
         setSelectedSsaName('');
         setcity([]);
         setformData({ 
           ...formdata, 
           [e.target.name]: '', 
           fromDate: '', 
           toDate: '' 
         });
       } else {
         const circlename = e.target.value;
         const selectedIndex = e.target.selectedIndex;
         const selectedOption = e.target.options[selectedIndex];
         const circleNameText = selectedOption.textContent || selectedOption.innerText;

         setSelectedCircleName(circleNameText);
         setSelectedSsaName('');
         setformData({ 
           ...formdata, 
           [e.target.name]: e.target.value 
         });

         fetch(dbUrl + `/masterdata-db-api/ssas?circleId=${circlename}`, {
           method: 'GET',
           headers: {
             'Content-Type': 'application/json',
           },
         })
           .then((response) => response.json())
           .then((data) => {
             setcity(data.data);
           })
           .catch((error) => {
             console.error('Error:', error);
           });
       }
     };
     const setCity = e => {
       if (e.target.value === '') {
         setSelectedSsaName('');
         setformData({ 
           ...formdata, 
           [e.target.name]: '', 
           fromDate: '', 
           toDate: '' 
         });
       } else {
         const selectedIndex = e.target.selectedIndex;
         const selectedOption = e.target.options[selectedIndex];
         const ssaName = selectedOption.textContent || selectedOption.innerText;

         setSelectedSsaName(ssaName);
         setformData({ ...formdata, [e.target.name]: e.target.value });
       }
     };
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
})
 
     const exportToCSV = (data, fileName) => {
    if (!data.length) return;
 
    const headers = Object.keys(data[0]);
    const csvRows = [headers.join(',')];
 
    data.forEach(item => {
      const row = headers.map(h => `"${item[h] ?? ''}"`);
      csvRows.push(row.join(','));
    });
 
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
  };
 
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
      reportDisplayName = "SELF_CARE_REPORT_Summary";
    } else if (formdata.reportType === "Detailed") {
      reportDisplayName = "SELF_CARE_REPORT_Detailed";
    } else {
      reportDisplayName = "SELF_CARE_REPORT";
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

  const handleSubmit = async (e) => {
    e.preventDefault();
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
  if (role_Id == "1") {
    zoneNameToSend = zonename;
    circleNameToSend = getCircleName(formdata.circleId);
  }
  else if (role_Id == "2" || role_Id == "3") {
    zoneNameToSend = zonename;
    circleNameToSend = circleName; // already available
  }
  else if (role_Id == "4" || role_Id == "5" || role_Id == "6") {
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
    path: `SELF_CARE_PORTAL_REPORT/${formattedZoneName}/selfcare`,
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
  window.location.reload("")
}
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
 
 
    return (
        <div style={{  marginTop: "100px", marginLeft: "210px"}}>
    <div className='slide-toggle' >
  
  <Sidebar />
  <div className="row d-flex justify-content-center">
    <div className='col-lg-10 offset-2 form-box form_box_cust border rounded shadow-sm p-4'>
      <h4 className="rep-name text-center mb-4"> Self Care Transaction Reports</h4>
      <div class="form-box form_box_cust">
        <div class="form-section">
          <form  onSubmit={handleSubmit} >
            
 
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
<label htmlFor="startdate" className="lable-cus">From-Date</label><span style={{ color: '#fc692a' }}>*</span>
<input
  disabled={showPopup || showTable1}
  type="date"
  name="fromDate"
  className="form-control"
  value={formdata.fromDate}
  onChange={handleChange}
          max={new Date().toISOString().split("T")[0]}
  // min={new Date(new Date().setMonth(new Date().getMonth() - 1))
  //   .toISOString()
  //   .split("T")[0]}   // ✅ Today - 1 month
  // max={new Date().toISOString().split("T")[0]}       // ✅ Today
  required
/>
 
</div>
                  </div>
                 
 
                    <div className='row'>
 

<div className='col-lg-4'>
<label htmlFor="enddate" className="lable-cus">To-Date</label><span style={{ color: '#fc692a' }}>*</span>
  <input
  disabled={showPopup || showTable1}
  type="date"
  name="toDate"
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
  <div>
    <Footer/>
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
    );
}
 
export default TransactionReport;
 