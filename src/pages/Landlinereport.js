import React, { useEffect, useRef, useState } from 'react';
import '../App.css'


import format from 'date-fns/format'
import 'react-date-range/dist/styles.css'
import 'react-date-range/dist/theme/default.css'
import { DateRangePicker } from 'react-date-range';
import { useForm } from 'react-hook-form';
import Sidebar from '../components/sidebar/Sidebar';
import MaterialTable from "material-table";
import { ThemeProvider, createTheme } from '@mui/material';
import { getRouterUrl,getDburl } from '../components/configloader';

function Landlinereport () {
   const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [showPopup, setShowPopup] = useState(false);
       const [showTable1, setShowTable1] = useState(false);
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
  
  const [downloadUrl, setDownloadUrl] = useState(null);
  const defaultMaterialTheme = createTheme();
  const [summary, setsummary] = useState("Summary");
  const [value, setValue] = useState("Alldealers");
  const [status, setstatus] = useState("Successful");
  const [zones, setzones] = useState([]);
  const [region, setregion] = useState([]);
  const [city, setcity] = useState([]);
  const [dealers, setdealer] = useState([]);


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
    //  exportToCSV(data, 'report.csv', selectedCircleName , selectedSsaName );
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
   }, [dbUrl]);
 
   
useEffect(() =>{

  if (role_Id == "1"){
    setshowzonename(true);
    setshowzoneid(false);
    setshowcirclename(false);
    setshowcircleid(true);
    setshowssaid(true);
    setshowssaname(false);
  }
  else if (role_Id == "2"){
    setshowzonename(true);
       setshowzoneid(false);
       setshowcirclename(true);
       setshowcircleid(false);
       setshowssaid(true);
       setshowssaname(false);
  }
  else if (role_Id == "3"){
    setshowzonename(true);
    setshowssaname(true);
    setshowzoneid(false);
    setshowcirclename(true);
    setshowcircleid(false);
    setshowssaid(false);
  }
  else if (role_Id == "6" || role_Id == "4" ){
    setshowzonename(false);
    setshowzoneid(true);
       setshowcirclename(false);
       setshowcircleid(true);
       setshowssaid(true);
       setshowssaname(false);
  }
  else {
    
  }

},[role_Id])


 useEffect(() => {
    if (role_Id == "1"  ){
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

 },[role_Id ,dbUrl])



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
    if (role_Id == "6" || role_Id == "4"  ) {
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
  
    else if  (role_Id == "2")  {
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
  }, [role_Id,dbUrl]);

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
   const downloadCsv = () => {
  setShowPopup(false);
  // const finalUrl = routerUrl + downloadUrl;
  const finalUrl =  downloadUrl;
  window.open(finalUrl, "_blank");
  window.location.reload("/Landlinereport")

};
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
    reportType:"",
    requestType:"",
    msisdn: "",
    fromDate: "",
    toDate: "",
   

  });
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
        requestType: '',
        msisdn: '',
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
        reportType: '',
        requestType: '',
        msisdn: ''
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
        requestType: '',
        msisdn: '',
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
        reportType: '',
        requestType: '',
        msisdn: '' 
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
        reportType: '', 
        requestType: '',
        msisdn: '',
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
        reportType: '',
        requestType: '',
        msisdn: '' 
      });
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

    if (e.target.value == "alldealers"){
      setshowmsisdn(false);
    }
    else if (e.target.value == "onedealer"){
      setshowmsisdn(true);
    }
  

  };
  const setcategory = e => {
    setformData({ ...formdata, [e.target.name]: e.target.value })

  }
const handleOkPopup = () => {
     setLoading(false);
   window.location.href = 'Landlinereport';
}
  const {
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onChange',
  })

  const handleDateChange = (event) => {
    const { name, value } = event.target;
    setformData(prevFormData => ({
      ...prevFormData,
      [name]: value,
    }));
  };
 const handleClick = () => {
  window.location.reload("");
 }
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

    const getZoneNameFromId = (zoneId) => {
    if (!zoneId || !zones || zones.length === 0) return '';
    const zone = zones.find(z => z.zoneId === parseInt(zoneId));
    return zone ? zone.zoneName : '';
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

    // ✅ Set zone & circle & ssa based on role
    if (role_Id == "1") {
      zoneNameToSend = zonename;
      circleNameToSend = getCircleName(formdata.circleId);
      if (formdata.ssaId) {
        if (formdata.ssaId === "ALL") {
          SsaNameToSend = "ALL";
        } else {
          const selectedSsa = city.find(c => c.ssaId === parseInt(formdata.ssaId));
          SsaNameToSend = selectedSsa ? selectedSsa.ssaName : '';
        }
      }
    }
    else if (role_Id == "2" || role_Id == "3") {
      zoneNameToSend = zonename;
      circleNameToSend = circleName; // already available
      if (formdata.ssaId) {
        if (formdata.ssaId === "ALL") {
          SsaNameToSend = "ALL";
        } else {
          const selectedSsa = city.find(c => c.ssaId === parseInt(formdata.ssaId));
          SsaNameToSend = selectedSsa ? selectedSsa.ssaName : '';
        }
      } else {
        SsaNameToSend = ssaname;
      }
    }
    else if (role_Id == "4" || role_Id == "5" || role_Id == "6") {
      zoneNameToSend = getZoneNameFromId(formdata.zone_id);
      circleNameToSend = getCircleName(formdata.circleId);
      if (formdata.ssaId) {
        if (formdata.ssaId === "ALL") {
          SsaNameToSend = "ALL";
        } else {
          const selectedSsa = city.find(c => c.ssaId === parseInt(formdata.ssaId));
          SsaNameToSend = selectedSsa ? selectedSsa.ssaName : '';
        }
      }
    }

    // ✅ Fallback safety
    if (!circleNameToSend && selectedCircleName) {
      circleNameToSend = selectedCircleName;
    }

    // ✅ Format zone
    const formattedZoneName = zoneNameToSend
      ? zoneNameToSend.replace(/\s+/g, '_').toUpperCase()
      : 'DEFAULT';

    let requestBody;
    let endUrl;

    if (formdata.ssaId) {
      requestBody = {
        reportType: "landline",
        fromDate: fromDateFormatted,
        toDate: toDateFormatted,
        zone: formattedZoneName,
        circle: circleNameToSend,
        ssa: SsaNameToSend || null,
        viewType: formdata.reportType
      }
        if (formdata.msisdn) {
    requestBody.msisdn = formdata.msisdn;
  }
      endUrl = "http://10.44.24.27:8080/reports/export"
    }

    else {
      requestBody = {
        path: `/LANDLINE_REPORT/${formattedZoneName}`,
        fromDate: fromDateFormatted,
        toDate: toDateFormatted,
        circleName: circleNameToSend
      };

      endUrl = "https://reportsgui.pyrogroup.com/ctopup-reporting-api/ctopup-api-reports/exportcombinedzip"
    }


    console.log("Detailed Report Request Body:", requestBody);

    const finalEndUrl = endUrl.startsWith('http') ? endUrl : `${routerUrl}${endUrl}`;

    try {
      const response = await fetch(finalEndUrl, {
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

  const [show, setShow] = useState(true);
const handleCancel = () => {
  window.location.href="/Landlinereport"
}


  const today = new Date();
const maxFromDate = formdata.fromDate
  ? new Date(new Date(formdata.fromDate).setMonth(new Date(formdata.fromDate).getMonth() + 3))
  : today;

const finalMaxDate =
  maxFromDate > today ? today : maxFromDate;



    return (
        <div className={show ? '' : null}  style={{  marginTop: "100px", marginLeft: "210px"}}>
  
          <div className='slide-toggle' onClick={() => setShow(!show)}>
  
            <Sidebar />
            <div className="row d-flex justify-content-center">
              <div className='col-lg-12  form-box form_box_cust border rounded shadow-sm p-4'>
                <h4 className="rep-name text-center mb-4">Landline Report</h4>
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
                      {showssaid &&(
                          <div class="form-group ">
                            <label for="Date" className="lable-cus">Select SSA</label>
                             
        <select class="form-select" value={formdata.ssaId}disabled={showPopup} name="ssaId" onChange={setCity}>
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
  
                 
    <div className='row mt-3'>
                
                      <div className='col-lg-4 mt-2'>
                        <div class="form-group">
                          <label className="lable-cus">Report Type</label><span style={{ color: '#fc692a' }}>*</span>
                          <select class="form-select" required value={formdata.reportType} name="reportType" onChange={Handlerequest}>
                            <option value=''>--Select--</option>
                            <option value="SUMMARY">Summary</option>
                            <option value="DETAILED">Detailed</option>
                          </select>
                        </div>
                      </div>
                    <div className='col-lg-4 mt-2'>
                      <label htmlFor="Choose Dealer" className="lable-cus"> Request Type </label><span style={{ color: '#fc692a' }}>*</span>
                      <select className='form-select' name='requestType' value={formdata.requestType} onChange={Handlerequest} >
                        <option>Choose Request Type</option>
                        <option value="alldealers"> All Dealers </option>
                        <option value="onedealer">One Dealer</option>
 
                      </select>
                    </div>
 {formdata.requestType === "onedealer" && (
                      <div className='col-lg-4 mt-2'>
                        <div class="form-group">
                          <label className='lable-cus'>Msisdn</label><span style={{ color: '#fc692a' }}>*</span>
                          <input input id='msisdn' type="text"
                            class="form-control" value={formdata.msisdn}
                            required
                            onChange={setmssidn} name='msisdn' placeholder="Msisdn" />
                        </div>
                      </div>
                    )}
                    </div>
<div className='row mt-3'>
 <div className='col-lg-4 mt-2'>
  <div className="form-group">
    <div>
      <label htmlFor="startdate" className="lable-cus">From-Date</label><span style={{ color: '#fc692a' }}>*</span>
      <input
        type="date"
        name="fromDate"
        required
        value={formdata.fromDate}
        disabled={showPopup || showTable1}
        onChange={handleDateChange}
        className="form-control"
                max={new Date().toISOString().split("T")[0]}
   
      />
    </div>
  </div>
</div>
              <div className='col-lg-4 mt-2'>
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
      min={formdata.fromDate}
            max={finalMaxDate.toISOString().split("T")[0]}

    />
  </div>
</div>
          

 
         
                    </div>
{/* Show Submit + Cancel ONLY when table is NOT shown */}
{!showTable1 && (
  <>
    <button 
      type="submit"  
      className="px-3 ms-1 mt-4 py-1 text-white border-0 rounded" 
      style={{ backgroundColor: "#fc692a" }}
      disabled={showPopup || showTable1}
    >
      Submit
    </button>

    <button 
      disabled={showPopup || showTable1}
      type="button"   // ❗ FIX: must NOT be submit
      onClick={handleClick}
      className="px-3 ms-3 mt-4 py-1 text-white border-0 rounded" 
      style={{ backgroundColor: "#fc692a" }}
    >
      Cancel
    </button>
  </>
)}
  

{/* Show Export CSV + Cancel AFTER submit */}
{showTable1 && (
  <div className="sales-export mb-3 mt-3">
    <div className="row justify-content-md-start justify-content-center">
      <div className="col-auto text-md-start text-center ">

        <button
          className="btn btn-success border-0 rounded px-2 py-1 text-white m-1 mt-3 me-2 mb-3 responsive-button"
          style={{ fontSize: '0.9rem' }}
          type="button"
          onClick={downloadCsv}
        >
          Export to CSV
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
  
  
              <div className="row d-flex justify-content-center my-4" >
               
              </div>
  
            </div>
          </div>
        </div>
      )
}

export default Landlinereport