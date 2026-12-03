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

function PVSTV() {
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

  const [downloading, setDownloading] = useState(false);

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
  console.log('ssaname' + ZoneId);
  console.log('circleName' + circleName);

  function displayVisible() {
    // exportToCSV(data, 'report.csv', selectedCircleName , selectedSsaName );
  }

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
    else {

    }

  }, [role_Id, dbUrl])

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
          console.log(region);
        })
        .catch((error) => {
          console.error('Error:', error);
        });
    }

  }, [role_Id, dbUrl])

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
      startDate: new Date(),
      endDate: new Date(),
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

  // Hide on outside click
  const hideOnClickOutside = (e) => {
    // console.log(refOne.current)
    // console.log(e.target)
    if (refOne.current && !refOne.current.contains(e.target)) {
      setOpen(false)
    }
  }

  const [formdata, setformData] = useState({
    zone_id: "",
    circleId: "",
    ssaId: "",
    reportType: "",
    fromDate: "",
    toDate: "",
  });

    const downloadCsv = () => {
    setShowPopup(false);

    let finalUrl = downloadUrl;
    if (downloadUrl && !downloadUrl.startsWith('http')) {
      finalUrl = routerUrl + downloadUrl;
    }

    // Determine report name based on selected report type
    let reportDisplayName = "";
    if (formdata.reportType === "Summary") {
      reportDisplayName = "PV/STV_Summary";
    } else if (formdata.reportType === "Detailed") {
      reportDisplayName = "PV/STV_Detailed";
    } else {
      reportDisplayName = "PV/STV";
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
    reportType: "",
    fromDate: "",
    toDate: "",
    });

    setSelectedCircleName("");
    setSelectedSsaName("");
  };


  const [data, setData] = useState([]);
  const [columns, setColumns] = useState([{}]);

  const changeHandler = e => {
    if (e.target.value === '') {
      // User de-selected zone — clear all list and reset dependent fields
      setformData({ 
        ...formdata, 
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
      setformData({ 
        ...formdata, 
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
  
  const handleCancel = () => {
    window.location.reload("")
  }
  
  const handleClick = () => {
    window.location.reload("");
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
      setformData({ ...formdata, [e.target.name]: e.target.value, ssaId: '', reportType: '' });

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
      setformData({ ...formdata, [e.target.name]: e.target.value, reportType: '' });
    }
  };

  const setmssidn = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 10);
    setformData({ ...formdata, [e.target.name]: value });
  };

  const setwalletype1 = e => {
    setformData({ ...formdata, [e.target.name]: e.target.value })
    console.log("report_type" + formdata)
  };
  
  const Handlerequest = e => {
    setformData({ ...formdata, [e.target.name]: e.target.value })
    console.log("report_type: " + JSON.stringify(formdata));

    if (e.target.value == "alldealers") {
      setshowmsisdn(false);
    }
    else if (e.target.value == "onedealer") {
      setshowmsisdn(true);
    }
  };
  
  const setcategory = e => {
    setformData({ ...formdata, [e.target.name]: e.target.value })
  }
  
  const handleOkPopup = () => {
    setLoading(false);
    window.location.href = 'PVSTV';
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

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    setformData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "fromDate") {
      setformData((prev) => ({ ...prev, toDate: "" }));
    }
  };

  const getToDateMax = () => {
    if (!formdata.fromDate) return todayStr;
    const from = new Date(formdata.fromDate);
    const maxDate = new Date(from);
    maxDate.setDate(from.getDate() + 30);
    const finalMax = maxDate > today ? today : maxDate;
    return finalMax.toISOString().split("T")[0];
  };

  const changecategory = e => {
    setformData({ ...formdata, [e.target.name]: e.target.value })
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

  /**
   * Generate filename based on report type
   */
  const generateFileName = (circleName, fromDate, toDate, reportType) => {
    const formattedCircleName = circleName.replace(/\s+/g, '');
    const dateFormatted = `${fromDate}_${toDate}`;
    return `Ctopup_Recharge_Report_${reportType}_${formattedCircleName}_${dateFormatted}.zip`;
  };

  /**
   * Get circle name for filename
   */
  const getCircleNameForFile = () => {
    if (selectedCircleName) {
      return selectedCircleName;
    }
    if (circleName) {
      return circleName;
    }
    return "AllCircles";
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
      setLoading(true);
let catNameToSend;
  
  if (formdata.category) {
          const selectedCat = category.find(c => c.category_id === parseInt(formdata.category));
          catNameToSend = selectedCat ? selectedCat.categoryShortName : '';
        }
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
        if(formdata.ssaId){
             
            const selectedSsa = city.find(c => c.ssaId === parseInt(formdata.ssaId));
          SsaNameToSend = selectedSsa ? selectedSsa.ssaName : '';
        }
    
      }
      else if (role_Id == "2" ) {
        zoneNameToSend = zonename; // From localStorage
        circleNameToSend = circleName; // From localStorage
             if(formdata.ssaId){
             
            const selectedSsa = city.find(c => c.ssaId === parseInt(formdata.ssaId));
          SsaNameToSend = selectedSsa ? selectedSsa.ssaName : '';
        }
      }
           else if ( role_Id == "3") {
        zoneNameToSend = zonename; 
        circleNameToSend = circleName;
        SsaNameToSend = ssaname
           

      }
      else if (role_Id == "4" || role_Id == "5" || role_Id == "6") {
        zoneNameToSend = getZoneNameFromId(formdata.zone_id); // From dropdown
        if (formdata.circleId) {
          const selectedCircle = region.find(c => c.circleId === parseInt(formdata.circleId));
          circleNameToSend = selectedCircle ? selectedCircle.circleName : '';
        }
             if(formdata.ssaId){
             
            const selectedSsa = city.find(c => c.ssaId === parseInt(formdata.ssaId));
          SsaNameToSend = selectedSsa ? selectedSsa.ssaName : '';
        }
      }

    if (!circleNameToSend && selectedCircleName) {
      circleNameToSend = selectedCircleName;
    }

    // Format zone name for path (remove spaces, uppercase)
    // const formattedZoneName = zoneNameToSend ? zoneNameToSend.replace(/\s+/g, '_').toUpperCase() : 'DEFAULT';
    
    // Determine report type for path
   let requestBody;
        let endurl;
    

    try {
      let response;
      let downloadUrlResponse;
      let detailedPayload;
      // For Detailed report - use exportcombinedzip API
   
        const circleNameForApi = selectedCircleName || circleName || "Andhra Pradesh";
        
      if(formdata.ssaId){
         requestBody = {
         reportType: "pv_stv",
         fromDate: fromDateFormatted,
         toDate: toDateFormatted,
         zone: zoneNameToSend,
         circle: circleNameForApi,
         ssa:SsaNameToSend,
         viewType: formdata.reportType
        }
         endurl = "http://10.44.24.27:8080/reports/export"
   
}
else{
  requestBody = {
          path: `PVSTV_REPORT/${zoneNameToSend}`,
          fromDate: fromDateFormatted,
          toDate: toDateFormatted,
          circleName: circleNameForApi
        };
     endurl = "https://reportsgui.pyrogroup.com/ctopup-reporting-api/ctopup-api-reports/exportcombinedzip"
}
        console.log("Detailed Report Request:", JSON.stringify(detailedPayload));

        response = await fetch(`${endurl}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(requestBody),
        });

        if (!response.ok) throw new Error("Failed to generate detailed report");

        downloadUrlResponse = await response.json();
        console.log("Detailed Report Response:", downloadUrlResponse);

        if (downloadUrlResponse.status === 200 && downloadUrlResponse.data.downloadUrl) {
          setDownloadUrl(downloadUrlResponse.data.downloadUrl);
          setShowTable1(true);
        } else {
          throw new Error(downloadUrlResponse.message || "Failed to generate detailed report");
        }
      
      
     

    } catch (err) {
      console.error("Error generating report:", err);
      setMessage(err.message || "No Data Found");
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
            <h4 className="rep-name text-center mb-4">Ctopup Recharge Report</h4>
            <div class="form-box form_box_cust">
              <div class="form-section">
                <form onSubmit={handleSubmit(submitHandler)} id="myForm">
                  <div className='row mb-3'>
                    <div className='col-lg-4'>
                      {showzoneid && (
                        <div class="form-group   ">
                          <label for="Date" className="lable-cus">Select Zone</label><span style={{ color: '#fc692a' }}>*</span>

                          <select
                            required
                            className="form-select"
                            name="zone_id"
                            value={formdata.zone_id}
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

                            <input type="name" disabled={showPopup || showTable1} class="form-control"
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
                            value={formdata.circleId}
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
                      {showssaid && (
                        <div class="form-group ">
                          <label for="Date" className="lable-cus">Select SSA</label>

                          <select class="form-select" value={formdata.ssaId} disabled={showPopup || showTable1} name="ssaId" onChange={setCity}>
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
                            value={ssaname}
                            disabled={showPopup || showTable1} onChange={setCity}
                            name='ssaName' placeholder="Ssa" />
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
                        <option value="Summary">Summary</option>
                        <option value="Detailed">Detailed</option>
                      </select>
                    </div>
                    <div className='col-lg-4'>
                      <div className="form-group">
                        <div>
                          <label htmlFor="startdate" className="lable-cus">From-Date</label><span style={{ color: '#fc692a' }}>*</span>
                          <input
                            type="date"
                            name="fromDate"
                            className="form-control"
                            value={formdata.fromDate}
                            onChange={handleDateChange}
                            max={todayStr}
                          />
                        </div>
                      </div>
                    </div>

                    <div className='col-lg-4'>
                      <div className="form-group">
                        <label htmlFor="enddate" className="lable-cus">To-Date</label><span style={{ color: '#fc692a' }}>*</span>
                        <input
                          type="date"
                          name="toDate"
                          className="form-control"
                          value={formdata.toDate}
                          onChange={handleDateChange}
                          min={formdata.fromDate}
                          max={getToDateMax()}
                          disabled={!formdata.fromDate}
                        />
                      </div>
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
                            className="btn btn-success border-0 rounded px-2 py-1 text-white m-1 mt-3 me-2 mb-3"
                            style={{ fontSize: '0.9rem' }}
                            type="button"
                            onClick={downloadCsv}
                            disabled={downloading}
                          >
                            {downloading ? "Downloading..." : "Export to CSV"}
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
                  {downloading && (
                    <div className="loading-overlay">
                      <div className="loading-popup">
                        <span className="spinner-border spinner-border-sm" role="status"></span>
                        <span>Downloading report, please wait...</span>
                      </div>
                    </div>
                  )}

                </form>

                {loading && (
                  <div className="loading-overlay">
                    <div className="loading-popup">
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                      <span>Please wait, generating report..</span>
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

          <div className="row d-flex justify-content-center my-4" >

          </div>

        </div>
      </div>
    </div>
  )
}

export default PVSTV