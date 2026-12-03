import React, { useEffect, useRef, useState } from 'react';
import '../App.css'
import { dbUrl } from '../components/Baseurl';
import { getDburl, getRouterUrl } from '../components/configloader';
import format from 'date-fns/format'
import 'react-date-range/dist/styles.css'
import 'react-date-range/dist/theme/default.css'
import { DateRangePicker } from 'react-date-range';
import { useForm } from 'react-hook-form';
import Sidebar from '../components/sidebar/Sidebar';
import MaterialTable from "material-table";
import { ThemeProvider, createTheme } from '@mui/material';

function SalesReportsPrepaid() {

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
  const [showTable1, setShowTable1] = useState(false);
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
  console.log('circleName' + circleName);

  const handleOkPopup = () => {
    setLoading(false);
    window.location.href = 'SalesReportsPrepaid';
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
    else if (role_Id == "6" || role_Id == "4" || role_Id == "5") {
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
  }, [dbUrl, ZoneId]);

  useEffect(() => {
    fetch(`${dbUrl}/masterdata-db-api/getCategory`, {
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
  }, [dbUrl]);

  useEffect(() => {
    if (role_Id == "2") {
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
  }, [dbUrl, CircleId, role_Id]);

  useEffect(() => {
    if (role_Id == "6" || role_Id == "4" || role_Id == "5") {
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
  }, [role_Id, dbUrl]);

  const handle1 = () => {
    window.location.reload("");
  }

  // Initialize formdata
  const [formdata, setformData] = useState({
    zone_id: localStorage.getItem('zoneId') || "",
    circleId: "",
    ssaId: "",
    reportType: "",
    walletType: "",
    msisdn: "",
    fromDate: "",
    toDate: "",
    category: "",
    requestType: "",
  });

  const changeHandler = e => {
    if (e.target.value === '') {
      // User de-selected zone — clear all list and reset dependent fields
      setformData({ 
        ...formdata, 
        [e.target.name]: '', 
        circleId: '', 
        ssaId: '', 
        reportType: '', 
        walletType: '', 
        category: '', 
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
        walletType: '', 
        category: '', 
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
        walletType: '', 
        category: '', 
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
        walletType: '', 
        category: '', 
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
        walletType: '', 
        category: '', 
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
        walletType: '', 
        category: '', 
        requestType: '', 
        msisdn: '' 
      });
    }
  };

  const setmssidn = e => {
    setformData({ ...formdata, [e.target.name]: e.target.value })
  }

  const setwalletype1 = e => {
    setformData({ ...formdata, [e.target.name]: e.target.value })
    console.log("report_type" + formdata)
  };

  const Handlerequest = e => {
    setformData({ ...formdata, [e.target.name]: e.target.value })
    console.log("request_type: " + JSON.stringify(formdata));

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

const downloadCsv = () => {
  setShowPopup(false);
  
  // For detailed reports, the downloadUrl is already a full URL
  // For summary reports, it's a relative path
  let finalUrl = downloadUrl;
  
  // Only prepend routerUrl if the downloadUrl is a relative path
  if (downloadUrl && !downloadUrl.startsWith('http')) {
    finalUrl = routerUrl + downloadUrl;
  }
  
  window.open(finalUrl, "_blank");
  setShowTable1(false);
  setMessage("");
  
  setformData({
    zone_id: "",
    circleId: "",
    ssaId: "",
    reportType: "",
    walletType: "",
    msisdn: "",
    fromDate: "",
    toDate: "",
    category: "",
    requestType: "",
  });
  
  setSelectedCircleName("");
  setSelectedSsaName("");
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

  const getZoneNameFromId = (zoneId) => {
    if (!zoneId || !zones || zones.length === 0) return '';
    const zone = zones.find(z => z.zoneId === parseInt(zoneId));
    return zone ? zone.zoneName : '';
  };

  const submitHandler = async () => {
    setLoading(true);

    const fromDateFormatted = formatDateToYYYYMMDD(formdata.fromDate);
    const toDateFormatted = formatDateToYYYYMMDD(formdata.toDate);

    const isDetailedReport = formdata.reportType === "Detailed";

  
      // ========== DETAILED REPORT - NEW API ==========
      // Only zone name, circle name, wallet type, from date, to date are required
      
      let zoneNameToSend = '';
      let circleNameToSend = '';
        let catNameToSend = '';
       let SsaNameToSend = '';
let bodydata = {}
  if (formdata.category) {
          const selectedCat = category.find(c => c.category_id === parseInt(formdata.category));
          catNameToSend = selectedCat ? selectedCat.categoryShortName : '';
        }
      // Get zone name based on role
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

      // Use selectedCircleName as fallback
      if (!circleNameToSend && selectedCircleName) {
        circleNameToSend = selectedCircleName;
      }

      // Format zone name for path (remove spaces, uppercase)
      const formattedZoneName = zoneNameToSend ? zoneNameToSend.replace(/\s+/g, '_').toUpperCase() : '';
      
      // Determine wallet type for path
      const walletTypeForPath = formdata.walletType === "Prepaid" ? "Prepaid" : "Postpaid";

      // Prepare request body for detailed report - only required fields
     let requestBody;
        let endurl;

if (formdata.ssaId || formdata.category || formdata.requestType) {
  requestBody = {
    reportType: `sales_${walletTypeForPath}`,
    fromDate: fromDateFormatted,
    toDate: toDateFormatted,
    zone: formattedZoneName,
    circle: circleNameToSend,
    ssa: SsaNameToSend ? SsaNameToSend : null ,
    category: catNameToSend ? catNameToSend : null,
    msisdn: formdata.msisdn || null ,
    viewType : formdata.reportType
  };
       endurl = "http://10.44.24.27:8080/reports/export"
} else {
  requestBody = {
    path: `SALES_REPORT/${formattedZoneName}/${walletTypeForPath}`,
    fromDate: fromDateFormatted,
    toDate: toDateFormatted,
    circleName: circleNameToSend
  };
  endurl = "https://reportsgui.pyrogroup.com/ctopup-reporting-api/ctopup-api-reports/exportcombinedzip"
}
   

      console.log("Detailed Report Request Body:", JSON.stringify(requestBody));

      try {
        const response = await fetch(`${endurl}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(requestBody),
        });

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

  const handleCancel = () => {
    window.location.reload("")
  }

  const [show, setShow] = useState(true);

  return (
    <div className={show ? '' : null} style={{  marginTop: "100px", marginLeft: "210px"}}>
      <div className='slide-toggle' onClick={() => setShow(!show)}>
        <Sidebar />
        <div className="row d-flex justify-content-center">
          <div className='col-lg-12 offset-2 form-box form_box_cust border rounded shadow-sm p-4'>
            <h4 className="rep-name text-center mb-4">Sales Reports </h4>
            <div class="form-box form_box_cust">
              <div class="form-section">
                <form onSubmit={handleSubmit(submitHandler)} id="myForm">
                  <div className='row mb-3'>
                    <div className='col-lg-4'>
                      {showzoneid && (
                        <div class="form-group">
                          <label className="lable-cus">Select Zone</label><span style={{ color: '#fc692a' }}>*</span>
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
                        <div className="form-group">
                          <label className="label-cus">Select Zone</label><span style={{ color: '#fc692a' }}>*</span>
                          <div className="form-group">
                            <input
                              type="text"
                              className="form-control"
                              value={zonename}
                              disabled={true}
                              placeholder="Zone"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <div className='col-lg-4'>
                      {showcircleid && (
                        <div class="form-group">
                          <label className="lable-cus">Select Circle</label><span style={{ color: '#fc692a' }}>*</span>
                          <select 
                            className="form-select"
                            required
                            value={formdata.circleId}
                            name="circleId" 
                              disabled={showPopup || showTable1} 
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
                          <label className="lable-cus">Select Circle</label><span style={{ color: '#fc692a' }}>*</span>
                          <input 
                            type="text" 
                            class="form-control"
                            value={circleName}
                            placeholder="Circle" 
                            disabled={true} 
                          />
                        </div>
                      )}
                    </div>

                    <div className='col-lg-4'>
                      {showssaid && (
                        <div class="form-group">
                          <label className="lable-cus">Select SSA</label>
                          <select class="form-select"
                            disabled={showPopup || showTable1} 
                          value={formdata.ssaId} name="ssaId" onChange={setCity}>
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
                          <label className="lable-cus">Select SSA</label>
                          <input 
                            type="text" 
                            class="form-control"
                            value={ssaname}
                            placeholder="Ssa" 
                            disabled={true} 
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className='row'>
                    <div className='col-lg-4 mt-2'>
                      <label className="lable-cus">Report Type</label><span style={{ color: '#fc692a' }}>*</span>
                      <select className='form-select' name='reportType'
                        disabled={showPopup || showTable1} 
                      value={formdata.reportType} onChange={setwalletype1} required>
                        <option value="">Choose Report Type</option>
                        <option value="Summary">Summary</option>
                        <option value="Detailed">Detailed</option>
                      </select>
                    </div>
                    
                    <div className='col-lg-4 mt-2'>
                      <label className="lable-cus">Wallet Type</label><span style={{ color: '#fc692a' }}>*</span>
                      <select className='form-select' name='walletType'
                        disabled={showPopup || showTable1} 
                      onChange={setmssidn} value={formdata.walletType} required>
                        <option value="">Choose Wallet Type</option>
                        <option value="Prepaid">CTOPUP</option>
                        <option value="Postpaid">CBP</option>
                      </select>
                    </div>

                    <div className='col-lg-4 mt-2'>
                      <label className="lable-cus">Category Type</label>
                      <select
                        className="form-select"
                        name="category"
                          disabled={showPopup || showTable1} 
                        value={formdata.category}
                        onChange={changecategory}>
                        <option value=""> -- Select -- </option>
                    

{/* ✅ Show "All" only if category has data */}
{category.length > 0 && <option value="ALL">All</option>}

{/* ✅ Category list */}
{category.map((item) => (
  <option key={item.id} value={item.category_id}>
    {item.categoryShortName}
  </option>
))}
                      </select>
                    </div>
                  </div>

                  <div className='row mt-3'>
                    <div className='col-lg-4 mt-2'>
                      <label className="lable-cus">Request Type</label>
                      <select className='form-select'
                        disabled={showPopup || showTable1} 
                      name='requestType' value={formdata.requestType} onChange={Handlerequest}>
                        <option value=""> -- Select -- </option>
                        <option value="alldealers">All Dealers</option>
                        <option value="onedealer">One Dealer</option>
                      </select>
                    </div>
                    
                    {formdata.requestType === "onedealer" && (
                      <div className='col-lg-4 mt-2'>
                        <div class="form-group">
                          <label className='lable-cus'>Msisdn</label><span style={{ color: '#fc692a' }}>*</span>
                          <input 
                            type="text"
                            class="form-control" 
                            value={formdata.msisdn}
                            required
                              disabled={showPopup || showTable1} 
                            onChange={setmssidn} 
                            name='msisdn' 
                            placeholder="Msisdn" 
                          />
                        </div>
                      </div>
                    )}
                    
                    <div className='col-lg-4 mt-2'>
                      <div className="form-group">
                        <label className="lable-cus">From Date</label><span style={{ color: '#fc692a' }}>*</span>
                        <input
                          type="date"
                          name="fromDate"
                            disabled={showPopup || showTable1} 
                          className="form-control"
                          value={formdata.fromDate}
                          onChange={handleDateChange}
                          max={todayStr}
                          required
                        />
                      </div>
                    </div>

                    <div className='col-lg-4 mt-2'>
                      <div className="form-group">
                        <label className="lable-cus">To Date</label><span style={{ color: '#fc692a' }}>*</span>
                        <input
                          type="date"
                          name="toDate"
                          className="form-control"
                          value={formdata.toDate}
                            disabled={showPopup || showTable1} 
                          onChange={handleDateChange}
                          min={formdata.fromDate}
                          max={getToDateMax()}
                          
                          required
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
  )
}

export default SalesReportsPrepaid;