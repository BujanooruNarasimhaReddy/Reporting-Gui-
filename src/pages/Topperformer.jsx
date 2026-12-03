import React, { useEffect, useRef, useState } from 'react';
import '../App.css'
import { baseurl, } from '../components/Baseurl';
import { dbUrl } from '../components/Baseurl';
import { dbUrl3 } from '../components/Baseurl';
import { getDburl, getRouterUrl } from '../components/configloader';
import format from 'date-fns/format'
import 'react-date-range/dist/styles.css'
import 'react-date-range/dist/theme/default.css'
import { DateRangePicker } from 'react-date-range';
import { useForm } from 'react-hook-form';
import Sidebar from '../components/sidebar/Sidebar';
import MaterialTable from "material-table";
import { ThemeProvider, createTheme } from '@mui/material';

function Topperformer() {
  const [message, setMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [selectedCircleName, setSelectedCircleName] = useState('');
  const [Ssaname, setSelectedSsaName] = useState('');
  const [showzonename, setshowzonename] = useState(false);
  const [category, setcateogry] = useState([]);
  const [showzoneid, setshowzoneid] = useState(false);
  const [showcirclename, setshowcirclename] = useState(false);
  const [showcircleid, setshowcircleid] = useState(false);
  const [showssaid, setshowssaid] = useState(false);
  const [showssaname, setshowssaname] = useState(false);
  const [showmsisdn, setshowmsisdn] = useState(false);

  const defaultMaterialTheme = createTheme();
  const [summary, setsummary] = useState("Summary");
  const [value, setValue] = useState("Alldealers");
  const [status, setstatus] = useState("Successful");
  const [zones, setzones] = useState([]);
  const [region, setregion] = useState([]);
  const [city, setcity] = useState([]);
  const [dealers, setdealer] = useState([]);
  const [showTable1, setShowTable1] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(null);

  let role_Id = localStorage.getItem('role_Id');
  let zonename = localStorage.getItem('zoneName');
  let regionname = localStorage.getItem('regionname');
  let ssaname = localStorage.getItem('ssaName');
  let circleName = localStorage.getItem('circleName');
  let ZoneId = localStorage.getItem('zoneId');
  let CircleId = localStorage.getItem('circleId');
  let SsaId = localStorage.getItem('ssaId');

  console.log('role_Id' + role_Id);
  console.log('regionname' + regionname);
  console.log('zonename' + zonename);
  console.log('ssaname' + ssaname);
  console.log('circleName' + circleName);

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
    else if (role_Id == "6" || role_Id == "4") {
      setshowzonename(false);
      setshowzoneid(true);
      setshowcirclename(false);
      setshowcircleid(true);
      setshowssaid(true);
      setshowssaname(false);
    }
  }, [role_Id, dbUrl]);

  useEffect(() => {
    if (role_Id == "1") {
      fetch(`${dbUrl}/masterdata-db-api/zonebasedcircles?zoneId=${ZoneId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      })
        .then((response) => response.json())
        .then((data) => {
          console.log('Success:', data.data);
          setregion(data.data);
        })
        .catch((error) => {
          console.error('Error:', error);
        });
    }
  }, [role_Id, dbUrl]);

  useEffect(() => {
    if (role_Id == "6" || role_Id == "4") {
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
    else if (role_Id == "2") {
      fetch(dbUrl + `/masterdata-db-api/ssas?circleId=${CircleId}`, {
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
  }, [role_Id, dbUrl]);

  const [formdata, setformData] = useState({
    zone_id: "",
    circleId: "",
    ssaId: "",
    reportType: "",
    fromDate: "",
    toDate: "",
  });

  /**
   * Generate filename based on report type, zone name, and date range
   * Report name appears only once (Top_Performer_Report or Top_Frc_Report)
   */
  const generateFileName = (reportType, fromDate, toDate, zoneName) => {
    const formattedFromDate = fromDate.replace(/-/g, '');
    const formattedToDate = toDate.replace(/-/g, '');
    const formattedZoneName = zoneName ? zoneName.replace(/\s+/g, '_') : 'DEFAULT';
    
    let reportName = "";
    if (reportType === "topperformer") {
      reportName = "Top_Performer_Report";
    } else if (reportType === "topfrc") {
      reportName = "Top_Frc_Report";
    }
    
    return `${reportName}_${formattedZoneName}_${formattedFromDate}_to_${formattedToDate}`;
  };

  const downloadCsv = () => {
    setShowPopup(false);
    
    // Check if URL is absolute or relative
    let finalUrl = downloadUrl;
    if (downloadUrl && !downloadUrl.startsWith('http')) {
      finalUrl = routerUrl + downloadUrl;
    }
    
    // Get zone name based on role
    let zoneNameForFile = '';
    if (role_Id == "1") {
      zoneNameForFile = zonename;
    } else if (role_Id == "2" || role_Id == "3") {
      zoneNameForFile = zonename;
    } else if (role_Id == "4" || role_Id == "5" || role_Id == "6") {
      const selectedZone = zones.find(z => z.zoneId === parseInt(formdata.zone_id));
      zoneNameForFile = selectedZone ? selectedZone.zoneName : '';
    }
    
    // If no zone name found, use default
    if (!zoneNameForFile && zonename) {
      zoneNameForFile = zonename;
    }
    
    // Generate filename based on report type, zone name, and date range
    const fileName = generateFileName(formdata.reportType, formdata.fromDate, formdata.toDate, zoneNameForFile);
    
    // Open in new tab with custom filename
    const link = document.createElement('a');
    link.href = finalUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setShowTable1(false);
    setMessage("");
    
    setformData({
      zone_id: "",
      circleId: "",
      ssaId: "",
      reportType: "",
      fromDate: "",
      toDate: "",
    });
    
    setSelectedCircleName("");
    setSelectedSsaName("");
  };

  const changeHandler = e => {
    const { name, value } = e.target;
    if (value === '') {
      // User de-selected zone — clear all list and reset dependent fields
      setformData({ 
        ...formdata, 
        [name]: '', 
        circleId: '', 
        ssaId: '', 
        reportType: '', 
        fromDate: '', 
        toDate: '' 
      });
      setregion([]);
      setcity([]);
      setSelectedCircleName('');
      setSelectedSsaName('');
    } else {
      const zone_id = value;
      setformData({ 
        ...formdata, 
        [name]: value, 
        circleId: '', 
        ssaId: '', 
        reportType: '' 
      });
      setSelectedCircleName('');
      setSelectedSsaName('');
      setcity([]);
      console.log('Passing zone_id: ' + zone_id);

      fetch(`${dbUrl}/masterdata-db-api/zonebasedcircles?zoneId=${zone_id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      })
        .then((response) => response.json())
        .then((data) => {
          console.log('Success:', data.data);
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
      setformData({ 
        ...formdata, 
        [e.target.name]: '', 
        ssaId: '', 
        reportType: '', 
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
        [e.target.name]: e.target.value, 
        ssaId: '', 
        reportType: '' 
      });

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

  const handle1 = () => {
    window.location.reload("")
  }

  const setCity = e => {
    if (e.target.value === '') {
      setSelectedSsaName('');
      setformData({ 
        ...formdata, 
        [e.target.name]: '', 
        reportType: '', 
        fromDate: '', 
        toDate: '' 
      });
    } else {
      const selectedIndex = e.target.selectedIndex;
      const selectedOption = e.target.options[selectedIndex];
      const ssaName = selectedOption.textContent || selectedOption.innerText;

      setSelectedSsaName(ssaName);
      setformData({ 
        ...formdata, 
        [e.target.name]: e.target.value, 
        reportType: '' 
      });
    }
  }

  const setwalletype1 = e => {
    setformData({ ...formdata, [e.target.name]: e.target.value })
    console.log("report_type" + formdata)
  };

  const handleOkPopup = () => {
    setLoading(false);
    window.location.href = 'Topperformer';
  }

  const {
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onChange',
  })
  
  const [loading, setLoading] = useState(false);
  const today = new Date();
  const todayStr = today.toISOString().split("T")[0];

  const handleDateChange = (event) => {
    const { name, value } = event.target;
    setformData(prevFormData => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const formatDateToYYYYMMDD = (dateString) => {
    if (!dateString) return '';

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

  const submitHandler = async () => {
    setLoading(true);

    const fromDateFormatted = formatDateToYYYYMMDD(formdata.fromDate);
    const toDateFormatted = formatDateToYYYYMMDD(formdata.toDate);

    // Get zone name based on role
    let zoneNameToSend = '';
    let circleNameToSend = '';
    let SsaNameToSend = '';
    if (role_Id == "1") {
      zoneNameToSend = zonename; // From localStorage
      if (formdata.circleId) {
        const selectedCircle = region.find(c => c.circleId === parseInt(formdata.circleId));
        circleNameToSend = selectedCircle ? selectedCircle.circleName : '';
      }
    }
    else if (role_Id == "2" ) {
      zoneNameToSend = zonename; // From localStorage
      circleNameToSend = circleName; // From localStorage
    }
    else if ( role_Id == "3") {
      zoneNameToSend = zonename; 
      circleNameToSend = circleName;
      SsaNameToSend = ssaname;
    }
    else if (role_Id == "4" || role_Id == "5" || role_Id == "6") {
      zoneNameToSend = getZoneNameFromId(formdata.zone_id); // From dropdown
      if (formdata.circleId) {
        const selectedCircle = region.find(c => c.circleId === parseInt(formdata.circleId));
        circleNameToSend = selectedCircle ? selectedCircle.circleName : '';
      }
    }

    // ✅ Fallback safety
    if (!circleNameToSend && selectedCircleName) {
      circleNameToSend = selectedCircleName;
    }

    // ✅ SSA Name Population
    if (!SsaNameToSend && formdata.ssaId && formdata.ssaId !== "ALL") {
      const selectedSsa = city.find(
        c => c.ssaId.toString() === formdata.ssaId.toString()
      );
      SsaNameToSend = selectedSsa ? selectedSsa.ssaName : Ssaname;
    }

    // Format zone name for path (remove spaces, uppercase)
    const formattedZoneName = zoneNameToSend ? zoneNameToSend.replace(/\s+/g, '_').toUpperCase() : 'DEFAULT';
    
    // Determine report type for path
    let requestBody;
    let endurl;
    
    const reportTypeForPathmin = formdata.reportType === "topperformer" ? "topperformer" : "topfrc";
    const reportTypeForPathclick = formdata.reportType === "topperformer" ? "top_performer" : "top_frc";

    // Prepare request body for new API
    if (formdata.ssaId) {
         requestBody = {
 reportType: reportTypeForPathclick,
 fromDate: fromDateFormatted,
 toDate: toDateFormatted,
 zone: formattedZoneName,
 circle: circleNameToSend,
 ssa: SsaNameToSend ? SsaNameToSend  : null
        }
       endurl = "http://10.44.24.27:8080/reports/export"
    }
    else{
   requestBody = {
      path: `TOP_PERFORMER_REPORT/${formattedZoneName}/${reportTypeForPathmin}`,
      fromDate: fromDateFormatted,
      toDate: toDateFormatted,
      circleName: circleNameToSend
    };
     endurl = "https://reportsgui.pyrogroup.com/ctopup-reporting-api/ctopup-api-reports/exportcombinedzip"
 
    }
  

    console.log("Request Body:", JSON.stringify(requestBody));

    const finalEndUrl = endurl.startsWith('http') ? endurl : `${routerUrl}${endurl}`;

    try {
      const response = await fetch(
        finalEndUrl,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(requestBody),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        setMessage(errorData.message || `Error: ${response.status}`);
        setShowPopup(true);
        setLoading(false);
        return;
      }

      const responseData = await response.json();
      console.log("Response Data:", responseData);

      if (responseData.status === 200 && responseData.data && responseData.data.downloadUrl) {
        setDownloadUrl(responseData.data.downloadUrl);
        setShowTable1(true);
        setMessage(responseData.message || "");
      } else {
        setMessage(responseData.message || "Failed to generate report");
        setShowPopup(true);
      }
    } catch (err) {
      console.error("Error:", err);
      setMessage(err.message || "An error occurred");
      setShowPopup(true);
    } finally {
      setLoading(false);
    }
  };

  const [show, setShow] = useState(true);

  return (
    <div className={show ? '' : null} style={{  marginTop: "100px", marginLeft: "210px"}}>
      <div className='slide-toggle' onClick={() => setShow(!show)}>
        <Sidebar />
        <div className="row d-flex justify-content-center">
          <div className='col-lg-12 form-box form_box_cust border rounded shadow-sm p-4'>
            <h4 className="rep-name text-center mb-4">Top Performer Report</h4>
            <div class="form-box form_box_cust">
              <div class="form-section">
                <form onSubmit={handleSubmit(submitHandler)} id="myForm">
                  <div className='row mb-3'>
                    <div className='col-lg-4'>
                      {showzoneid && (
                        <div class="form-group">
                          <label for="Date" className="lable-cus">Select Zone</label><span style={{ color: '#fc692a' }}>*</span>
                          <select
                            required
                            className="form-select"
                            name="zone_id"
                            value={formdata.zone_id}
                            disabled={showPopup || showTable1}
                            onChange={changeHandler}>
                            <option value=""> -- Select -- </option>
                            {zones.map((zone) => (
                              <option key={zone.id} value={zone.zoneId}>
                                {zone.zoneName}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                      {showzonename && (
                        <div class="form-group">
                          <label for="Date" className="lable-cus">Select Zone</label><span style={{ color: '#fc692a' }}>*</span>
                          <div class="form-group">
                            <input
                              type="text"
                              disabled={true}
                              class="form-control"
                              value={zonename}
                              name='zone'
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
                          <select
                            className="form-select"
                            required
                            value={formdata.circleId}
                            disabled={showPopup || showTable1}
                            name="circleId"
                            onChange={changeCity}>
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
                          <input
                            type="text"
                            class="form-control"
                            value={circleName}
                            disabled={true}
                            name='circleName'
                            placeholder="Circle"
                          />
                        </div>
                      )}
                    </div>

                    <div className='col-lg-4'>
                      {showssaid && (
                        <div class="form-group">
                          <label for="Date" className="lable-cus">Select SSA</label>
                          <select
                            class="form-select"
                            value={formdata.ssaId}
                            disabled={showPopup || showTable1}
                            name="ssaId"
                            onChange={setCity}>
                            <option value=""> -- Select -- </option>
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
                        <div class="form-group">
                          <label for="Date" className="lable-cus">Select SSA</label>
                          <input
                            type="text"
                            class="form-control"
                            value={ssaname}
                            disabled={true}
                            name='ssaName'
                            placeholder="Ssa"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className='row'>
                    <div className='col-lg-4'>
                      <label htmlFor="reportType" className="lable-cus">Report Type</label><span style={{ color: '#fc692a' }}>*</span>
                      <select
                        id="reportType"
                        required
                        className='form-select'
                        name='reportType'
                        value={formdata.reportType}
                        onChange={setwalletype1}
                        disabled={showPopup || showTable1}
                      >
                        <option value="">Choose Report Type</option>
                        <option value="topperformer">Top Performer</option>
                        <option value="topfrc">Top Frc</option>
                      </select>
                    </div>

                    <div className='col-lg-4'>
                      <div className="form-group">
                        <label htmlFor="startdate" className="lable-cus">From-Date</label><span style={{ color: '#fc692a' }}>*</span>
                        <input
                          type="date"
                          name="fromDate"
                          required
                          value={formdata.fromDate}
                          disabled={showPopup || showTable1}
                          onChange={handleDateChange}
                          className="form-control"
                          max={todayStr}
                        />
                      </div>
                    </div>

                    <div className='col-lg-4'>
                      <div className="form-group">
                        <label htmlFor="enddate" className="lable-cus">To-Date</label><span style={{ color: '#fc692a' }}>*</span>
                        <input
                          type="date"
                          name="toDate"
                          required
                          value={formdata.toDate}
                          disabled={showPopup || showTable1}
                          onChange={handleDateChange}
                          className="form-control"
                          max={todayStr}
                        />
                      </div>
                    </div>
                  </div>

                  {!showTable1 && (
                    <div className='row m-1'>
                      <div className='col mt-3' style={{ marginLeft: "-15px" }}>
                        <button
                          className='border-0 rounded px-2 py-1 text-white m-1'
                          style={{ backgroundColor: "#fc692a", fontSize: "0.9rem" }}
                          type="submit"
                          disabled={showPopup || loading}
                        >
                          Submit
                        </button>
                        <button
                          className='border-0 rounded px-2 py-1 text-white m-1'
                          style={{ fontSize: '0.9rem', marginLeft: "-20px", backgroundColor: "#fc692a" }}
                          type="button"
                          onClick={handle1}
                          disabled={showPopup || loading}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  {showTable1 && (
                    <div className="sales-export mb-3 mt-3">
                      <div className="row justify-content-md-start justify-content-center">
                        <div className="col-auto text-md-start text-center">
                          <button
                            className="btn btn-success border-0 rounded px-2 py-1 text-white m-1 mt-3 me-2 mb-3 responsive-button"
                            style={{ fontSize: '0.9rem' }}
                            type="button"
                            onClick={downloadCsv}
                          >
                            Download Report
                          </button>
                          <button
                            className="btn btn-success border-0 rounded px-2 py-1 text-white m-1 ms-2"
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
                    <div className="popup-content d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 10px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
                      <p>{message}</p>
                      <button
                        className='border-0 rounded text-white m-3'
                        onClick={handleOkPopup}>
                        OK
                      </button>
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

export default Topperformer;