import React, { useEffect, useRef, useState } from 'react';
import '../App.css'
import { getRouterUrl,getDburl } from '../components/configloader';
 
import format from 'date-fns/format'
import 'react-date-range/dist/styles.css'
import 'react-date-range/dist/theme/default.css'
import { DateRangePicker } from 'react-date-range';
import { useForm } from 'react-hook-form';
import Sidebar from '../components/sidebar/Sidebar';
import MaterialTable from "material-table";
import { ThemeProvider, createTheme } from '@mui/material';
 
 
function CircleSubscriberBasedReport () {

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
   const [message, setMessage] = useState(false);
 
  const defaultMaterialTheme = createTheme();
  const [summary, setsummary] = useState("Summary");
  const [value, setValue] = useState("Alldealers");
  const [status, setstatus] = useState("Successful");
  const [zones, setzones] = useState([]);
  const [region, setregion] = useState([]);
  const [city, setcity] = useState([]);
  const [dealers, setdealer] = useState([]);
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
 
   const handleOkPopup = () => {
     setLoading(false);
   window.location.href = 'CircleSubscriberBasedReport';
   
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
 
  }, [role_Id])
 
 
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
  }, [role_Id]);
 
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
 const handleClick = () => {
  window.location.reload("");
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
  const [formdata, setformData] = useState({
    zone_id: localStorage.getItem('zoneId') || "",
    circleId: "",
    ssaId: "",
    fromDate: "",
    toDate: "",
 
  });
  const [data, setData] = useState([]);
 
 
  const [columns, setColumns] = useState([{}]);
 
  const changeHandler = e => {
       if (e.target.value == '') {
         setformData({ ...formdata, [e.target.name]: [e.target.value] })
   
       }
   
       else {
         const zone_id = e.target.value
         setformData({ ...formdata, [e.target.name]: e.target.value })
         console.log('Passing zonename' + zonename)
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
  const changeCity = e => {
    // Log the name and value
 
    console.log("Name:", e.target.name, "Value:", e.target.value);
 
    const selectedIndex = e.target.selectedIndex; // Get the index of the selected option
    const selectedOption = e.target.options[selectedIndex]; // Get the selected option element
    const circleName = selectedOption.textContent || selectedOption.innerText;
 
    setSelectedCircleName(circleName); // Store the selected circle name
    console.log('Selected Circle Name:', selectedOption.textContent || selectedOption.innerText);
 
    if (e.target.value === '') {
      setformData({ ...formdata, [e.target.name]: e.target.value });
    }
 
    else {
      const circlename = e.target.value;
      const zonename = formdata.salestype;
      console.log('Passing city zonename' + circlename)
 
      setformData({ ...formdata, [e.target.name]: e.target.value })
      console.log('Passing zonename' + zonename)
 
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
  const setCity = e => {
    const city = e.target.value
    const selectedIndex = e.target.selectedIndex; // Get the index of the selected option
    const selectedOption = e.target.options[selectedIndex]; // Get the selected option element
    const ssaName = selectedOption.textContent || selectedOption.innerText;
 
    setSelectedSsaName(ssaName); // Store the selected circle name
 
    setformData({ ...formdata, [e.target.name]: e.target.value })
 
  }
 
const setmssidn = (e) => {
  const value = e.target.value;

  // ✅ Allow only numbers
  if (/^\d*$/.test(value)) {
    setformData({ ...formdata, [e.target.name]: value });
  }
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
 
  const {
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onChange',
  })
  const [loading, setLoading] = useState(false);
  const handleDateChange = (event) => {
    const { name, value } = event.target;
    setformData(prevFormData => ({
      ...prevFormData,
      [name]: value,
    }));
  };
 
  const changecategory = e => {
    setformData({ ...formdata, [e.target.name]: e.target.value })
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

const submitHandler = async (e) => {
  setLoading(true);

  // Format dates once
  const fromDateFormatted = formatDateToYYYYMMDD(formdata.fromDate);
  const toDateFormatted = formatDateToYYYYMMDD(formdata.toDate);

  // Base body data (no ssaId / msisdn initially)
  let bodydata = {
    fromDate: fromDateFormatted,
    toDate: toDateFormatted,
  };

  // Helper: handle SSA logic
  const handleSSA = (ssaId) => {
    if (!ssaId) return;                  // nothing selected → skip
    if (ssaId === "ALL") {               // All selected → send null
      bodydata.ssaId = null;
    } else {
      bodydata.ssaId = parseInt(ssaId, 10);
    }
  };

  // Add role-based fields
  if (role_Id === "1") {
    bodydata.zoneId = parseInt(ZoneId, 10);
    bodydata.circleId = formdata.circleId ? parseInt(formdata.circleId, 10) : null;
    handleSSA(formdata.ssaId);
  } else if (role_Id === "2") {
    bodydata.zoneId = parseInt(ZoneId, 10);
    bodydata.circleId = CircleId ? parseInt(CircleId, 10) : null;
    handleSSA(formdata.ssaId);
  } else if (role_Id === "3") {
    bodydata.zoneId = parseInt(ZoneId, 10);
    bodydata.circleId = CircleId ? parseInt(CircleId, 10) : null;
    if (SsaId) bodydata.ssaId = parseInt(SsaId, 10); // role 3 uses fixed SSA
  } else {
    bodydata.zoneId = formdata.zone_id ? parseInt(formdata.zone_id, 10) : null;
    bodydata.circleId = formdata.circleId ? parseInt(formdata.circleId, 10) : null;
    handleSSA(formdata.ssaId);
  }

  console.log("Request Body:", JSON.stringify(bodydata));

  try {
    const response = await fetch(routerUrl + "/ctopup-api-reports/subscriberReport", {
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
        exportToCSV(json.data, "CircleSubscriberReport.csv");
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





  function displayVisible() {
    // document.getElementById("display-property").style.display = "block";
    // exportToCSV(data, 'report.csv', selectedCircleName , selectedSsaName );
  }
  const options = { exportButton: true, exportFileName: 'CBP_Sales_Report', exportAllData: true }
  const [show, setShow] = useState(true);
  const option = { exportButton: true, exportFileName: 'Landline_Report', exportAllData: true }
 
const exportToCSV = (data, fileName) => {
  if (!data || data.length === 0) {
    console.error("No data to export");
    return;
  }
 
  // Dynamically extract headers from the first data object
  const headers = Object.keys(data[0]);
 
  // Create CSV data with dynamic headers
  const csvData = [headers.join(',')];
 
  data.forEach(item => {
    const row = headers.map(header => {
      return item[header] !== undefined ? item[header] : '';
    });
    csvData.push(row.join(','));
  });
 
  // Generate and trigger download
  const csvContent = csvData.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
};
 
 
 
 
 
 
 
 
  return (
    <div className={show ? '' : null}  style={{  marginTop: "100px", marginLeft: "210px"}}>
 
      <div className='slide-toggle' onClick={() => setShow(!show)}>
 
        <Sidebar />
        <div className="row d-flex justify-content-center">
          <div className='col-lg-12 offset-2 form-box form_box_cust border rounded shadow-sm p-4'>
            <h4 className="rep-name text-center mb-4">Circle Subscriber Based Report </h4>
            <div class="form-box form_box_cust">
              <div class="form-section">
                <form onSubmit={handleSubmit(submitHandler)} id="myForm">
                  <div className='row mb-3'>
                    <div className='col-lg-4'>
                      {showzoneid && (
                        <div class="form-group   ">
                          <label for="Date" className="lable-cus ">Select Zone <span style={{ color: '#fc692a' }}>*</span></label>
 
                          <select
                            required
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
    <label htmlFor="zone" className="label-cus">Select Zone <span style={{ color: '#fc692a' }}>*</span></label>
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
                    <div className='col-lg-4'>
                      {showcircleid && (
                        <div class="form-group">
                          <label for="Date" className="lable-cus">Select Circle <span style={{ color: '#fc692a' }}>*</span></label>
 
                          <select className="form-select"
                            required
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
                          <label for="Date" className="lable-cus">Select Circle <span style={{ color: '#fc692a' }}>*</span></label>
                          <input type="name" class="form-control"
                            value={circleName} onChange={changeCity}
                            name='circleName' placeholder="Circle" />
                        </div>
                      )}
                    </div>
                    <div className='col-lg-4'>
                      {showssaid && (
                        <div class="form-group ">
                          <label for="Date" className="lable-cus">Select SSA </label>
 
                          <select class="form-select" value={formdata.ssaId} name="ssaId" onChange={setCity}>
                            <option value=""> -- Select    -- </option>
                           <option value="ALL">All</option>
                            {city.map((cityes) => <option key={cityes.id} value={cityes.ssaId} >{cityes.ssaName}</option>)}
                          </select>
                        </div>
                      )}
                      {showssaname && (
                        <div class="form-group ">
                          <label for="Date" className="lable-cus">Select SSA </label>
 
                          <input type="name" class="form-control"
                            value={ssaname} onChange={setCity}
                            name='ssaName' placeholder="Ssa" />
                        </div>
                      )}
                    </div>
                  </div>
 
                  <div className='row'>
                    <div className='col-lg-4'>
 
                      <div class="form-group">
 
                 <div>
  <label htmlFor="fromDate" className="lable-cus">From-Date</label><span style={{ color: '#fc692a' }}>*</span>
<input
  type="date"
  required
  name="fromDate"
  value={formdata.fromDate}
  onChange={handleDateChange}
  className="form-control"
  max={new Date().toISOString().split("T")[0]} // restrict to today and past
/>
</div>

                      </div>
                    </div>
 
                 <div className="col-lg-4">
  <div className="form-group">
    <label htmlFor="toDate" className="lable-cus">To-Date</label><span style={{ color: '#fc692a' }}>*</span>
    <input
      type="date"
      required
      name="toDate"
      value={formdata.toDate}
      onChange={handleDateChange}
      className="form-control"
        max={new Date().toISOString().split("T")[0]}
      // min={new Date(new Date().setMonth(new Date().getMonth() - 1))
      //   .toISOString()
      //   .split("T")[0]}   // ✅ last 1 month
      // max={new Date().toISOString().split("T")[0]} // ✅ restrict future dates
    />
  </div>
</div>
  {formdata.fromDate && formdata.toDate && new Date(formdata.fromDate) > new Date(formdata.toDate) && (
    <small style={{ color: "red", marginTop: "5px",fontSize:"13px" }}>
      From-Date should be less than<br/>or equal to To-Date
    </small>
  )}
               
   
 
                  </div>
        
 
   <button 

  type="submit"  
  className="px-3 ms-1 mt-4 py-1 text-white border-0 rounded" 
  style={{ backgroundColor: "#fc692a" }}
   disabled={showPopup}
>
  Submit
</button>
 
 
    <button 
 disabled={showPopup}
  type="submit"  
  className="px-3 ms-3 mt-4 py-1 text-white border-0 rounded" 
  style={{ backgroundColor: "#fc692a" }}
  onClick={handleClick}
>
  Cancel
</button>
 
 
                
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
 
export default CircleSubscriberBasedReport