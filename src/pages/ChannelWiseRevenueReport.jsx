import React, { useEffect, useRef, useState } from 'react';
import '../App.css';

import format from 'date-fns/format'
import 'react-date-range/dist/styles.css'
import 'react-date-range/dist/theme/default.css'
import { DateRangePicker } from 'react-date-range';
import { useForm } from 'react-hook-form';
import Sidebar from '../components/sidebar/Sidebar';
import MaterialTable from "material-table";
import { ThemeProvider, createTheme } from '@mui/material';
import { getDburl, getRouterUrl } from '../components/configloader'


function ChannelWiseRevenueReport() {
  // const [msisdnError, setMsisdnError] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(null);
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
  const [message, setMessage] = useState(false);

  const defaultMaterialTheme = createTheme();
  const [summary, setsummary] = useState("Summary");
  const [value, setValue] = useState("Alldealers");
  const [status, setstatus] = useState("Successful");
  const [zones, setzones] = useState([]);
  const [region, setregion] = useState([]);
  const [city, setcity] = useState([]);
  const [dealers, setdealer] = useState([]);
  const [showTable1, setShowTable1] = useState(false);

  let role_Id = localStorage.getItem('role_Id');
  let zonename = localStorage.getItem('zoneName');
  let regionname = localStorage.getItem('regionname');
  let ssaname = localStorage.getItem('ssaName');
  let circleName = localStorage.getItem('circleName');
  let ZoneId = localStorage.getItem('zoneId');
  let CircleId = localStorage.getItem('circleId');
  let ssaId = localStorage.getItem('ssaId');

  console.log('role_Id' + role_Id);
  console.log('regionname' + regionname);
  console.log('zonename' + zonename);
  console.log('ssaname' + ssaname);
  console.log('ssaname' + ZoneId);
  console.log('circleName' + circleName);

  const handleOkPopup = () => {
    setLoading(false);
    window.location.href = 'ChannelWiseRevenueReport';

  }

  const [formData, setFormData] = useState({
    zone_id: localStorage.getItem('zoneId') || "",
    circleId: "",
    reportType: "",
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

  }, [role_Id, dbUrl])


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

  }, [role_Id, ZoneId, dbUrl])



  // Log the updated category when it changes





  function onChangeValue(event) {
    setValue(event.target.value);
    if (event.target.value == "Alldealers") {

      document.getElementById("msisdn").setAttribute('disabled', true);
    }
    else {
      document.getElementById("msisdn").removeAttribute('disabled');
    }
  }
  function onChangeValuesummary(event) {
    setsummary(event.target.value);

  }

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
      console.log('zones' + JSON.stringify(data.data));
    }
  }, [role_Id, dbUrl]);

  function onChangeValuereportstatus(event) {
    setstatus(event.target.value);
  }

  const [msisdnshow, setMsisdnshow] = useState(false);
  const [range, setRange] = useState([
    {
      fromDate: new Date(),
      toDate: new Date(),
      key: 'selection'
    }
  ])

  // open close
  const [open, setOpen] = useState(false)

  // get the target element to toggle
  const refOne = useRef(null)

  useEffect(() => {
    // event listeners
    document.addEventListener("keydown", hideOnEscape, true)
    document.addEventListener("click", hideOnClickOutside, true)
  }, [])

  // hide dropdown on ESC press
  const hideOnEscape = (e) => {
    // console.log(e.key)
    if (e.key === "Escape") {
      setOpen(false)
    }
  }
  const handle1 = () => {
    window.location.reload("")
  }
  // Hide on outside click
  const hideOnClickOutside = (e) => {
    // console.log(refOne.current)
    // console.log(e.target)
    if (refOne.current && !refOne.current.contains(e.target)) {
      setOpen(false)
    }
  }

  // Initialize zoneId from localStorage if available

  const [data, setData] = useState([]);

  const handleClick = () => {
    window.location.reload("")
  }
  const [columns, setColumns] = useState([{}]);

  const changeHandler = e => {
    if (e.target.value === '') {
      // User de-selected zone — clear all list and reset dependent fields
      setFormData({ 
        ...formData, 
        [e.target.name]: '', 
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
      const zone_id = e.target.value;
      setFormData({ 
        ...formData, 
        [e.target.name]: e.target.value, 
        circleId: '', 
        ssaId: '', 
        reportType: '' 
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
  const changeCity = (e) => {
    if (e.target.value === '') {
      setSelectedCircleName('');
      setSelectedSsaName('');
      setcity([]);
      setFormData((prev) => ({
        ...prev,
        [e.target.name]: '',
        ssaId: '',
        reportType: '',
        fromDate: '',
        toDate: ''
      }));
    } else {
      const { name, value, selectedIndex, options } = e.target;
      const circleNameText = options[selectedIndex].textContent || options[selectedIndex].innerText;

      setSelectedCircleName(circleNameText);
      setSelectedSsaName('');
      setFormData((prev) => ({
        ...prev,
        [name]: value,
        ssaId: '',
        reportType: ''
      }));

      fetch(`${dbUrl}/masterdata-db-api/ssas?circleId=${value}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      })
        .then((response) => response.json())
        .then((data) => {
          setcity(data.data);
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(f => ({ ...f, [name]: value }));
  };

  const setCity = e => {
    if (e.target.value === '') {
      setSelectedSsaName('');
      setFormData({ 
        ...formData, 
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
      setFormData({ 
        ...formData, 
        [e.target.name]: e.target.value,
        reportType: '' 
      });
    }
  };
  const setmssidn = (e) => {
    const input = e.target.value;
    // Remove any non-numeric characters
    const cleanedValue = input.replace(/\D/g, '');
    // Limit to 10 digits
    const limitedValue = cleanedValue.slice(0, 10);
    setFormData({ ...formData, [e.target.name]: limitedValue });
  };

  const setwalletype1 = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    console.log("report_type" + formData)

  };
  const Handlerequest = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    console.log("report_type: " + JSON.stringify(formData));

    if (e.target.value == "alldealers") {
      setshowmsisdn(false);
    }
    else if (e.target.value == "onedealer") {
      setshowmsisdn(true);
    }


  };
  const setcategory = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value })

  }

  const {
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onChange',
  })
  const [loading, setLoading] = useState(false);
  const handleDateChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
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

  const resetFormData = {
    zone_id: "",
    circleId: "",
    reportType: "",
    fromDate: "",
    toDate: "",
  };

  const changecategory = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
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
    if (formData.reportType === "Summary") {
      reportDisplayName = "FranchiseReport_Summary";
    } else if (formData.reportType === "Detailed") {
      reportDisplayName = "FranchiseReport_Detailed";
    } else {
      reportDisplayName = "FranchiseReport";
    }

    // Format dates for display (YYYY-MM-DD)
    const fromDateDisplay = formData.fromDate ? formData.fromDate : "";
    const toDateDisplay = formData.toDate ? formData.toDate : "";

    // Create filename with report name and date range
    const fileName = `${reportDisplayName}_${fromDateDisplay}_to_${toDateDisplay}`;

    window.open(finalUrl, fileName);

    setShowTable1(false);
    setMessage("");

    setFormData({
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

    setLoading(true);

    const fromDateFormatted = formatDateToYYYYMMDD(formData.fromDate);
    const toDateFormatted = formatDateToYYYYMMDD(formData.toDate);
    const isDetailedReport = formData.reportType === "Detailed";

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

    // ✅ Format zone
    const formattedZoneName = zoneNameToSend
      ? zoneNameToSend.replace(/\s+/g, '_').toUpperCase()
      : 'DEFAULT';

    const requestBody = {
      path: `CHANNELWISE_REPORT/${formattedZoneName}/${formData.reportType}`,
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





  function displayVisible() {
    // document.getElementById("display-property").style.display = "block";
    // exportToCSV(data, 'report.csv', selectedCircleName , selectedSsaName );
  }
  const options = { exportButton: true, exportFileName: 'CBP_Sales_Report', exportAllData: true }
  const [show, setShow] = useState(true);
  const option = { exportButton: true, exportFileName: 'Landline_Report', exportAllData: true }



  const handleCancel = () => {
    window.location.reload("")
  }

  const todayStr = new Date().toISOString().split("T")[0];




  return (
    <div className={show ? '' : null} style={{  marginTop: "100px", marginLeft: "210px"}}>

      <div className='slide-toggle' onClick={() => setShow(!show)}>

        <Sidebar />
        <div className="row d-flex justify-content-center">
          <div className='col-lg-12 offset-2 form-box form_box_cust border rounded shadow-sm p-4'>
            <h4 className="rep-name text-center mb-4">Channel Wise Revenue Report </h4>
            <div class="form-box form_box_cust">
              <div class="form-section">

                <form onSubmit={handleSubmit(submitHandler)} id="myForm">
                  <div className='row mb-3'>
                    <div className='col-lg-4'>
                      {showzoneid && (
                        <div class="form-group   ">
                          <label for="Date" className="lable-cus ">Select Zone</label>  <span style={{ color: "#fc692a" }}> *</span>

                          <select
                            required
                            disabled={showPopup || showTable1}
                            className="form-select"
                            name="zone_id"
                            value={formData.zone_id}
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
                        <div className="form-group">
                          <label htmlFor="zone" className="label-cus">Select Zone</label>  <span style={{ color: "#fc692a" }}> *</span>
                          <div className="form-group">
                            <input
                              type="text"
                              className="form-control"
                              name="zone"
                              id="zone"
                              value={zonename}
                              onChange={(e) => setmssidn(e.target.value)}
                              placeholder="Zone"
                            />
                          </div>
                        </div>
                      )}

                    </div>
                    <div className="col-lg-4">
                      {showcircleid && (
                        <div className="form-group">
                          <label htmlFor="circleId" className="lable-cus">
                            Select Circle
                          </label>
                          <span style={{ color: "#fc692a" }}> *</span>

                          <select
                            id="circleId"
                            className="form-select"
                            required
                             disabled={showPopup || showTable1}
                            value={formData.circleId || ""}   // ✅ keep value synced
                            name="circleId"
                            onChange={(e) =>
                              setFormData((prev) => ({ ...prev, circleId: e.target.value }))
                            }
                          >
                            <option value=""> -- Select -- </option>
                            {region.map((regiondata) => (
                              <option key={regiondata.circleId} value={regiondata.circleId}>
                                {regiondata.circleName}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      {showcirclename && (
                        <div className="form-group">
                          <label htmlFor="circleName" className="lable-cus">
                            Select Circle
                          </label>
                          <span style={{ color: "#fc692a" }}> *</span>
                          <input
                            id="circleName"
                            type="text"
                            className="form-control"
                            value={circleName || ""}  // ✅ controlled input
                            name="circleName"
                            onChange={(e) => setshowcirclename(e.target.value)}
                            placeholder="Circle"
                             disabled={showPopup || showTable1}
                          />
                        </div>
                      )}
                    </div>

                    <div className='col-lg-4'>

                      <label for="Date" className="lable-cus"> Report Type</label>
                      <select
                        className="form-select"
                        name="reportType"
                        value={formData.reportType}
                         disabled={showPopup || showTable1}
                        required
                        onChange={(e) =>
                          setFormData({ ...formData, reportType: e.target.value })
                        }
                      >
                        <option value="">--Select Report Type--</option>
                        <option value="both">Both</option>
                        <option value="count">Recharge Count</option>
                        <option value="revenue">Recharge Revenue</option>
                      </select>
                    </div>
                  </div>


                  <div className='row'>

    <div className='col-lg-4 mt-2'>
                      <label htmlFor="startdate" className="lable-cus">From-Date</label>  <span style={{ color: "#fc692a" }}> *</span>
                      <input
                         disabled={showPopup || showTable1}
                        type="date"
                        name="fromDate"
                        required
                        className="form-control"
                        value={formData.fromDate}
                        onChange={handleChange}
                    max={new Date().toISOString().split("T")[0]}
                      />
                    </div>
                 

                    <div className='col-lg-4 mt-2 '>
                      <label htmlFor="enddate" className="lable-cus">To-Date</label>  <span style={{ color: "#fc692a" }}> *</span>
                      <input
                         disabled={showPopup || showTable1}
                        type="date"
                        name="toDate"
                         required
                        className="form-control"
                        value={formData.toDate}
                        onChange={handleChange}
                          max={new Date().toISOString().split("T")[0]}
                          min={formData.fromDate}
                      />
                    </div>
                                        {formData.fromDate && formData.toDate && new Date(formData.fromDate) > new Date(formData.toDate) && (
    <small style={{ color: "red", marginTop: "",fontSize:"13px" }}>
      From-Date should be less than<br/>or equal to To-Date
    </small>
  )}
                  </div>
                  {!(showTable1) && (
                    <div className='row m-1 '>
                      <div className='col  mt-3' style={{ marginLeft: "-15px" }}>
                        <button
                          className=' border-0 rounded px-2 py-1 text-white m-1 '
                          style={{ backgroundColor: "#fc692a", fontSize: "0.9rem" }}
                          type="submit"
                          disabled={showPopup}
                        >
                          Submit
                        </button>
                        <button
                          className='border-0 rounded px-2 py-1 text-white m-1 '
                          style={{ fontSize: '0.9rem', marginLeft: "-20px", backgroundColor: "#fc692a" }}
                          type="button"
                          onClick={handle1}
                          disabled={showPopup}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  {showTable1 && (
                    <div className="sales-export mb-3 ">
                      <div className="row justify-content-md-start justify-content-center">
                        <div className="col-auto text-md-start text-center ">
                          <button
                            className=" btn btn-success border-0 rounded px-2   py-1 text-white m-1 mt-3 me-2 mb-3 responsive-button"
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

export default ChannelWiseRevenueReport