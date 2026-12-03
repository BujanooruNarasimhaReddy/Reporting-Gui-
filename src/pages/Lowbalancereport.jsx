
import React, { useEffect, useRef, useState } from 'react';
import '../App.css'
import { baseurl, baseurl1, Reportingurl } from '../components/Baseurl';
import { dbUrl } from '../components/Baseurl';
import { dbUrl3 } from '../components/Baseurl';

import format from 'date-fns/format'
import 'react-date-range/dist/styles.css'
import 'react-date-range/dist/theme/default.css'
import { DateRangePicker } from 'react-date-range';
import { useForm } from 'react-hook-form';
import Sidebar from '../components/sidebar/Sidebar';
import MaterialTable from "material-table";
import { ThemeProvider, createTheme } from '@mui/material';
import { getDburl, getRouterUrl } from '../components/configloader';

function Lowbalancereport() {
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
    window.location.href = 'Lowbalancereport';

  }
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

  const hideOnEscape = (e) => {

    if (e.key === "Escape") {
      setOpen(false)
    }
  }


  const hideOnClickOutside = (e) => {
    if (refOne.current && !refOne.current.contains(e.target)) {
      setOpen(false)
    }
  }


  const [formdata, setformData] = useState({
    zone_id: localStorage.getItem('zoneId') || "",
    circleId: "",
    ssaId: "",
    walletType: "",
    lowBalancelimit: "",
    status: "",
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
        lowBalancelimit: '', 
        walletType: '',
        status: '',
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
        lowBalancelimit: '',
        walletType: '',
        status: ''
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
        lowBalancelimit: '', 
        walletType: '',
        status: '',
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
        lowBalancelimit: '',
        walletType: '',
        status: '' 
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
  const handle1 = () => {
    window.location.reload("");
  }
  const setCity = e => {
    if (e.target.value === '') {
      setSelectedSsaName('');
      setformData({ 
        ...formdata, 
        [e.target.name]: '', 
        lowBalancelimit: '', 
        walletType: '',
        status: '',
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
        lowBalancelimit: '',
        walletType: '',
        status: '' 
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

    // ✅ Set zone & circle based on role
    if (role_Id == "1") {
      zoneNameToSend = zonename;
      circleNameToSend = getCircleName(formdata.circleId);
      if (formdata.ssaId) {

        const selectedSsa = city.find(c => c.ssaId === parseInt(formdata.ssaId));
        SsaNameToSend = selectedSsa ? selectedSsa.ssaName : '';
      }
    }
    else if (role_Id == "2") {
      zoneNameToSend = zonename;
      circleNameToSend = circleName; // already available
      if (formdata.ssaId) {

        const selectedSsa = city.find(c => c.ssaId === parseInt(formdata.ssaId));
        SsaNameToSend = selectedSsa ? selectedSsa.ssaName : '';
      }
    }
    else if (role_Id == "3") {
      zoneNameToSend = zonename;
      circleNameToSend = circleName;
      SsaNameToSend = ssaname;
    }
    else if (role_Id == "4" || role_Id == "5" || role_Id == "6") {
      zoneNameToSend = getZoneNameFromId(formdata.zone_id);
      circleNameToSend = getCircleName(formdata.circleId);
      if (formdata.ssaId) {

        const selectedSsa = city.find(c => c.ssaId === parseInt(formdata.ssaId));
        SsaNameToSend = selectedSsa ? selectedSsa.ssaName : '';
      }
    };

    // ✅ Fallback safety
    if (!circleNameToSend && selectedCircleName) {
      circleNameToSend = selectedCircleName;
    }

    // ✅ Format zone
    const formattedZoneName = zoneNameToSend
      ? zoneNameToSend.replace(/\s+/g, '_').toUpperCase()
      : 'DEFAULT';
    let requestBody;
    let endurl;
    if (formdata.ssaId) {
      requestBody = {
        reportType: formdata.walletType === "Postpaid" ? "low_balance_Postpaid" : "low_balance_Prepaid",
        fromDate: fromDateFormatted,
        toDate: toDateFormatted,
        zone: formattedZoneName,
        circle: circleNameToSend,
        ssa: SsaNameToSend ? SsaNameToSend : null,
        walletType: formdata.walletType,
        lowBalanceLimit: formdata.lowBalancelimit,
        status: formdata.status === "ALL" ? null : formdata.status
      }
      endurl = "http://10.44.24.27:8080/reports/export"
    }
    else {

      requestBody = {
        path: `LOW_BALANCE_REPORT/${formattedZoneName}/${formdata.walletType}`,
        fromDate: fromDateFormatted,
        toDate: toDateFormatted,
        circleName: circleNameToSend


      }
      endurl = "https://reportsgui.pyrogroup.com/ctopup-reporting-api/ctopup-api-reports/exportcombinedzip"
    };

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


  const downloadCsv = () => {
    setShowPopup(false);
    const finalUrl = downloadUrl && downloadUrl.startsWith('http')
      ? downloadUrl
      : routerUrl + downloadUrl;
    window.open(finalUrl, "_blank");
    window.location.reload("/Lowbalancereport");
  };

  const handleCancel = () => {
    window.location.reload("");
  }
  const [show, setShow] = useState(true);

  const handleChange = (e) => {
    setformData({ ...formdata, [e.target.name]: e.target.value })
  };


  const handleClick = () => {
    window.location.reload("");
  }


  return (
    <div className={show ? '' : null} style={{  marginTop: "100px", marginLeft: "210px"}}>

      <div className='slide-toggle' onClick={() => setShow(!show)}>

        <Sidebar />
        <div className="row d-flex justify-content-center">
          <div className='col-lg-12 offset-2 form-box form_box_cust border rounded shadow-sm p-4'>
            <h4 className="rep-name text-center mb-4">Low Balance Report </h4>
            <div class="form-box form_box_cust">
              <div class="form-section">
                <form onSubmit={submitHandler} id="myForm">
                  <div className='row mb-3'>
                    <div className='col-lg-4'>
                      {showzoneid && (
                        <div class="form-group">
                          <label for="Date" className="lable-cus">Select Zone<span style={{ color: '#fc692a' }}>*</span></label>

                          <select
                            required
                            className="form-select"
                            name="zone_id"
                              disabled={showPopup || showTable1} 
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
                          <label htmlFor="zone" className="label-cus">Select Zone<span style={{ color: '#fc692a' }}>*</span></label>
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
                          <label for="Date" className="lable-cus">Select Circle<span style={{ color: '#fc692a' }}>*</span></label>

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
                          <label for="Date" className="lable-cus">Select Circle<span style={{ color: '#fc692a' }}>*</span></label>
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

                          <select class="form-select" value={formdata.ssaId}
                            disabled={showPopup || showTable1} 
                          name="ssaId" onChange={setCity}>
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
                      <div className="form-group mt-2">
                        <label className="lable-cus">Low Balance Limit</label><span style={{ color: '#fc692a' }}>*</span>
                        <select
                          className="form-select"
                          required
                            disabled={showPopup || showTable1} 
                          name="lowBalancelimit"
                          value={formdata.lowBalancelimit}
                          onChange={handleChange}
                        >
                          <option value=""> -- Select -- </option>
                          <option value="500">Less than 500</option>
                          <option value="1000">Less than 1000</option>
                        </select>
                      </div>
                    </div>


                    <div className='col-lg-4 mt-2'>
                      <label htmlFor="walletType" className="lable-cus">Wallet Type</label><span style={{ color: '#fc692a' }}>*</span>
                      <select
                        className='form-select'
                        name='walletType'
                        id="walletType"
                        required   // ✅ makes it required
                          disabled={showPopup || showTable1} 
                        value={formdata.walletType}
                        onChange={setmssidn}
                      >
                        <option value=""> -- Choose Wallet Type -- </option>  {/* ✅ empty value for validation */}
                        <option value="Prepaid">CTOPUP</option>
                        <option value="Postpaid">CBP</option>
                      </select>
                    </div>


                    <div className='col-lg-4 mt-2'>
                      <label htmlFor="walletType" className="lable-cus">Status</label><span style={{ color: '#fc692a' }}>*</span>
                      <select
                        className='form-select'
                        name='status'
                        id="status"
                        required   // ✅ makes it required
                          disabled={showPopup || showTable1} 
                        value={formdata.status}
                        onChange={setmssidn}
                      >
                        <option value=""> -- Choose Status Type -- </option>  {/* ✅ empty value for validation */}
                        <option value="ALL">All</option>
                        <option value="Active">Active</option>
                        <option value="InActive">InActive</option>
                        <option value="Blocked">Blocked</option>
                      </select>
                    </div>
                  </div>

                  <div className='row'>
                    <div className='col-lg-4 mt-2'>
                      <label htmlFor="fromDate" className="lable-cus">From-Date</label><span style={{ color: '#fc692a' }}>*</span>
                      <input
                        type="date"
                        name="fromDate"
                        required
                        className="form-control"
                          disabled={showPopup || showTable1} 
                        value={formdata.fromDate}
                        onChange={handleDateChange}
                        max={new Date().toISOString().split("T")[0]}
                      />
                    </div>
                    <div className='col-lg-4 mt-2'>
                      <label htmlFor="toDate" className="lable-cus">To-Date</label><span style={{ color: '#fc692a' }}>*</span>
                      <input
                        type="date"
                        name="toDate"
                        required
                        className="form-control"
                        value={formdata.toDate}
                          disabled={showPopup || showTable1} 
                        onChange={handleDateChange}
                        min={formdata.fromDate}
                        max={new Date().toISOString().split("T")[0]}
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

export default Lowbalancereport