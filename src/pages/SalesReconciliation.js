import React, { useEffect, useState } from 'react';
import '../App.css'
import { dbUrl } from '../components/Baseurl';
import { getDburl, getRouterUrl } from '../components/configloader';
import { exportcsvurl } from '../components/Baseurl';
import { DateRangePicker } from 'react-date-range';
import format from 'date-fns/format';
import { useForm } from 'react-hook-form';
import Sidebar from '../components/sidebar/Sidebar';
import MaterialTable from "material-table";
import { ThemeProvider, createTheme } from '@mui/material';
import { el } from 'date-fns/locale';

function SalesReconciliation() {
  const handleclick = () => {
    window.location.reload("");
  }
  const [loading, setLoading] = useState(false);
  let ZoneId = sessionStorage.getItem('zoneId');
  const [showzonename, setshowzonename] = useState(false);
  let zonename = sessionStorage.getItem('zoneName');
  let circleName = sessionStorage.getItem('circleName');
  let ssaName = sessionStorage.getItem('ssaName');
  let ssaId = localStorage.getItem('ssaId');
  let CircleId1 = localStorage.getItem('circleId');
  let CircleId = localStorage.getItem('circleId');
  let ssaname = sessionStorage.getItem('ssaName');
  const [showcirclename, setshowcirclename] = useState(false);
  const [showssaname, setshowssaname] = useState(false);
  const [showExportButton, setShowExportButton] = useState(false);
  const [showcircleid, setshowcircleid] = useState(false);
  const [showssaid, setshowssaid] = useState(false);
  const [showzoneid, setshowzoneid] = useState(false);
  const [sales, setSales] = useState([]);
  const defaultMaterialTheme = createTheme();
  const [zones, setzones] = useState([]);
  const [region, setregion] = useState([]);
  const [city, setcity] = useState([]);
  const [showDate, setshowDate] = useState(false);
  const [showDate1, setshowDate1] = useState(false);
  let roleid = localStorage.getItem('role_Id');

  const [message, setMessage] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showTable1, setShowTable1] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [selectedCircleName, setSelectedCircleName] = useState('');
  const [selectedSsaName, setSelectedSsaName] = useState('');

  // Logging the retrieved values
  console.log("Retrieved from localStorage: " + ZoneId);
  console.log(CircleId);
  console.log('roleid: ' + roleid);
  console.log('zonename: ' + zonename);
  console.log('regionname: ' + circleName);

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
    if (roleid == "1") {
      setshowzonename(true);
      setshowzoneid(false);
      setshowcirclename(false);
      setshowcircleid(true);
      setshowssaid(true);
      setshowssaname(false);
    }
    else if (roleid == "2") {
      setshowzonename(true);
      setshowzoneid(false);
      setshowcirclename(true);
      setshowcircleid(false);
      setshowssaid(true);
      setshowssaname(false);
    }
    else if (roleid == "3") {
      setshowzonename(true);
      setshowssaname(true);
      setshowzoneid(false);
      setshowcirclename(true);
      setshowcircleid(false);
      setshowssaid(false);
    }
    else if (roleid == "6" || roleid == "4" || roleid == "5") {
      setshowzonename(false);
      setshowzoneid(true);
      setshowcirclename(false);
      setshowcircleid(true);
      setshowssaid(true);
      setshowssaname(false);
    }
  }, [roleid, dbUrl]);

  useEffect(() => {
    if (roleid == "1") {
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
  }, [roleid, ZoneId, dbUrl]);

  useEffect(() => {
    if (roleid == "4" || roleid == "5" || roleid == "6") {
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
  }, [roleid, dbUrl]);

  useEffect(() => {
    if (roleid == "2") {
      fetch(dbUrl + `/masterdata-db-api/ssas?circleId=${CircleId1}`, {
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
  }, [roleid, dbUrl]);

  const [formdata, setformData] = useState({
    zone_id: '',
    circleId: '',
    ssaId: '',
    msisdn: '',
    reportType: "",
    walletType: '',
    fromDate: '',
    toDate: '',
    zeroTxn: '',
  });

  const handle1 = () => {
    window.location.reload("");
  }

  const changeHandler = e => {
    if (e.target.value === '') {
      setformData({ 
        ...formdata, 
        [e.target.name]: '', 
        circleId: '', 
        ssaId: '', 
        msisdn: '', 
        reportType: '', 
        walletType: '', 
        zeroTxn: '', 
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
        msisdn: '', 
        reportType: '', 
        walletType: '', 
        zeroTxn: '' 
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

const changeCity = (e) => {
  const { value, name, options, selectedIndex } = e.target;
  const selectedOption = options[selectedIndex];
  const label = selectedOption?.textContent || selectedOption?.innerText;

  if (value === '') {
    setSelectedCircleName('');
    setSelectedSsaName('');
    setcity([]);
    setformData({ 
      ...formdata, 
      [name]: '', 
      ssaId: '', 
      msisdn: '', 
      reportType: '', 
      walletType: '', 
      zeroTxn: '', 
      fromDate: '', 
      toDate: '' 
    });
  } else if (value === "ALL") {
    setformData({
      ...formdata,
      [name]: "ALL",
      circleName: "ALL",
      ssaId: '', 
      msisdn: '', 
      reportType: '', 
      walletType: '', 
      zeroTxn: ''
    });
    setSelectedCircleName("ALL");
    setSelectedSsaName('');
    setcity([]);
  } else {
    // Normal selection
    setformData({
      ...formdata,
      [name]: value,
      circleName: label,
      ssaId: '', 
      msisdn: '', 
      reportType: '', 
      walletType: '', 
      zeroTxn: ''
    });
    setSelectedCircleName(label);
    setSelectedSsaName('');

    fetch(`${dbUrl}/masterdata-db-api/ssas?circleId=${value}`)
      .then((res) => res.json())
      .then((data) => {
        setcity(data.data || []);
      })
      .catch((err) => console.error("Error:", err));
  }
};
  const setCity = e => {
    if (e.target.value === '') {
      setSelectedSsaName('');
      setformData({ 
        ...formdata, 
        [e.target.name]: '', 
        msisdn: '', 
        reportType: '', 
        walletType: '', 
        zeroTxn: '', 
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
        msisdn: '', 
        reportType: '', 
        walletType: '', 
        zeroTxn: '' 
      });
    }
  };

  const setmssidn = (e) => {
    const input = e.target.value;
    const cleanedValue = input.replace(/\D/g, '');
    const limitedValue = cleanedValue.slice(0, 20);
    setformData({ ...formdata, [e.target.name]: limitedValue });
  };

  const setwalletype = e => {
    setformData({ ...formdata, [e.target.name]: e.target.value })
  }

  // UPDATED: Format date to YYYY-MM-DD
  const formatDateToYYYYMMDD = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

    const setreportType = e => {
    setformData({ ...formdata, [e.target.name]: e.target.value })
    console.log("report_type" + formdata)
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
    const formatName = (name) =>
    name ? name.replace(/\s+/g, "_").toUpperCase() : "DEFAULT";

  const formatDate = (date) => {
    if (!date) return "";
    const [y, m, d] = date.split("-");
    return `${y}-${m}-${d}`;
  };

  const getCircleId = (id) => (id === "ALL" ? null : id);



  let zoneNameToSend = "";
  let circleNameToSend = "";
  let circleIdToUse = "";
    let SsaNameToSend = '';

  if (roleid === "1") {
    zoneNameToSend = zonename;
    circleIdToUse = getCircleId(formdata.circleId);
    circleNameToSend = formdata.circleName || selectedCircleName;
  } 
  else if (roleid === "2" || roleid === "3") {
    zoneNameToSend = zonename;
    circleNameToSend = circleName;
  } 
  else if (roleid === "3") {
    zoneNameToSend = zonename;
    circleNameToSend = circleName;
    SsaNameToSend = ssaName;
  }
  else if (["4", "5", "6"].includes(roleid)) {
    zoneNameToSend = getZoneNameFromId(formdata.zone_id);
    circleIdToUse = getCircleId(formdata.circleId);
    circleNameToSend = formdata.circleName || selectedCircleName;
  }

  if (!circleNameToSend) {
    circleNameToSend = selectedCircleName || "ALL";
  }

  // ✅ SSA Name Population
  if (!SsaNameToSend && formdata.ssaId && formdata.ssaId !== "ALL") {
    const selectedSsa = city.find(
      c => c.ssaId.toString() === formdata.ssaId.toString()
    );
    SsaNameToSend = selectedSsa ? selectedSsa.ssaName : selectedSsaName;
  }

  // ✅ TXN Type Population
  let txnTypeToSend = "ALL";
  if (formdata.zeroTxn === "0") {
    txnTypeToSend = "INCLUDING_ZERO";
  } else if (formdata.zeroTxn === "1") {
    txnTypeToSend = "EXCLUDING_ZERO";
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
if (formdata.ssaId || formdata.zeroTxn || formdata.msisdn) {
  requestBody = {
    reportType: `sales_reconciliation_${walletTypeForPath}`,
    fromDate: fromDateFormatted,
    toDate: toDateFormatted,
    zone: formattedZoneName,
    circle: circleNameToSend,
    ssa: SsaNameToSend ? SsaNameToSend : null ,
    "viewType": formdata.reportType,
    msisdn: formdata.msisdn || null,
    txnType: txnTypeToSend
  };
 endurl = "http://10.44.24.27:8080/reports/export"
} else {
  requestBody = {
    path: `SALESRECONCILIATION_REPORT/${formattedZoneName}/${walletTypeForPath}`,
    fromDate: formatDate(formdata.fromDate),
    toDate: formatDate(formdata.toDate),
    circleName: formattedCircleName, // ✅ FIXED
  };
endurl = "https://reportsgui.pyrogroup.com/ctopup-reporting-api/ctopup-api-reports/exportcombinedzip"
}
  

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
  //  }
//     else {
//   // ========== SUMMARY REPORT ==========
// // ========== SUMMARY REPORT ==========

// const getCircleId = (id) => (id === "ALL" ? null : id);

// let zoneNameToSend = "";
// let circleNameToSend = "";
// let ssaNametosend = "";
// let circleIdToUse = "";

// // ✅ Role-based handling
// if (roleid === "1") {
//   zoneNameToSend = zonename;
//   circleIdToUse = getCircleId(formdata.circleId);
//   circleNameToSend = formdata.circleName || selectedCircleName;
//   ssaNametosend = formdata.ssaName || selectedSsaName;
// } 
// else if (roleid === "2") {
//   zoneNameToSend = zonename;
//   circleNameToSend = circleName;
//   ssaNametosend = formdata.ssaName || selectedSsaName;
// } 
// else if (roleid === "3") {
//   zoneNameToSend = zonename;
//   circleNameToSend = circleName;
//   ssaNametosend = ssaName;
// }
// else if (["4", "5", "6"].includes(roleid)) {
//   zoneNameToSend = getZoneNameFromId(formdata.zone_id);
//   circleIdToUse = getCircleId(formdata.circleId);
//   circleNameToSend = formdata.circleName || selectedCircleName;
//   ssaNametosend = formdata.ssaName || selectedSsaName;
// }

// // ✅ Final fallback
// if (!circleNameToSend) {
//   circleNameToSend = selectedCircleName || "ALL";
// }

// // ✅ Format AFTER assigning values
// const formattedZoneName = formatName(zoneNameToSend);
// const formattedCircleName =
//   circleNameToSend === "ALL" ? "ALL" : formatName(circleNameToSend);

// // ✅ Request body
// const bodydata = {
//   reportType: `sales_reconciliation_${formdata.walletType}`,
//   fromDate: fromDateFormatted,
//   toDate: toDateFormatted,

//   zoneId: formattedZoneName,
//   circleId: formattedCircleName,
//   ssaId: ssaNametosend,

//   msisdn:
//     formdata.requestType === "onedealer"
//       ? formdata.msisdn
//       : null,

//   txnType: formdata.zeroTxn,
//   viewType: "SUMMARY", // ✅ FIXED
// };

// console.log("Summary Report Request Body:", bodydata);


//   try {
//     const response = await fetch(`${routerUrl}/reports/export`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(bodydata),
//     });

//     const metadata = await response.json();

//     if (!response.ok) {
//       throw new Error(metadata.message || "Failed to generate report");
//     }

//     const url = metadata.downloadUrl || metadata?.data?.downloadUrl;

//     if (!url) {
//       throw new Error("Download URL not found");
//     }

//     setDownloadUrl(url);
//     setShowTable1(true);

//   } catch (err) {
//     console.error("Error:", err);
//     setMessage(err.message || "No Data Found");
//     setShowPopup(true);
//   } finally {
//     setLoading(false);
//   }
// }

};
  
  const downloadCsv = () => {
    setShowPopup(false);
    // Check if URL is absolute or relative
    let finalUrl = downloadUrl;
    if (downloadUrl && !downloadUrl.startsWith('http')) {
      finalUrl = routerUrl + downloadUrl;
    }
    window.open(finalUrl, "_blank");
    setShowTable1(false);
    setMessage("");
    
    setformData({
      zone_id: '',
      circleId: '',
      ssaId: '',
      msisdn: '',
      reportType: "",
      walletType: '',
      fromDate: '',
      toDate: '',
      zeroTxn: '',
    });
    
    setSelectedCircleName("");
    setSelectedSsaName("");
  };

  const handleCancel = () => {
    window.location.reload("");
  }

  const handleOkPopup = () => {
    setLoading(false);
    setShowPopup(false);
    setformData({
      zone_id: '',
      circleId: '',
      ssaId: '',
      msisdn: '',
      reportType: "",
      walletType: '',
      fromDate: '',
      toDate: '',
      zeroTxn: '',
    });
  };

  const [show, setShow] = useState(true);

  return (
    <div className={show ? '' : null} style={{  marginTop: "100px", marginLeft: "210px"}}>
      <div className='slide-toggle' onClick={() => setShow(!show)}>
        <div className="row d-flex justify-content-center" style={{ marginTop: "100px" }}>
          <div className='col-lg-12 form-box form_box_cust border rounded shadow-sm p-4'>
            <h4 className="rep-name text-center mb-4">SALES RECONCILIATION REPORT</h4>
            <div class="form-box form_box_cust">
              <div class="form-section">
                <form onSubmit={submitHandler} id="myForm">
                  <div className='row mb-3'>
                    <div className='col-lg-4'>
                      {showzoneid && (
                        <div class="form-group">
                          <label className="lable-cus">Select Zone</label><span style={{ color: '#fc692a' }}>*</span>
                          <select
                            required
                            disabled={showPopup || showTable1}
                            className="form-select"
                            name="zone_id"
                            value={formdata.zone_id}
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
                              disabled={true}
                              className="form-control"
                              name="zone"
                              id="zone"
                              value={zonename}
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
                          <select className="form-select"
                            required
                            disabled={showPopup || showTable1}
                            value={formdata.circleId}
                            name="circleId" onChange={changeCity}>
                            <option value=""> -- Select -- </option>
                         
                            {region.length > 0 && <option value="ALL">All</option>}

    {/* ✅ Render circles */}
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
                          <input type="text" class="form-control"
                            value={circleName} 
                            name='circleName' placeholder="Circle" disabled={true} />
                        </div>
                      )}
                    </div>

                    <div className='col-lg-4'>
                      {showssaid && (
                        <div class="form-group">
                          <label className="lable-cus">Select SSA</label>
                          <select class="form-select" disabled={showPopup || showTable1} value={formdata.ssaId} name="ssaId" onChange={setCity}>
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
                          <input type="text" class="form-control"
                            value={ssaName} 
                            name='ssaName' placeholder="Ssa" disabled={true} />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className='row'>
                    <div className='col-lg-4'>
                      <div class="form-group mb-2">
                        <label className="lable-cus">Wallet Type</label><span style={{ color: '#fc692a' }}>*</span>
                        <select class="form-select"
                          disabled={showPopup || showTable1} 
                          required value={formdata.walletType}
                           name="walletType" onChange={setwalletype}>
                          <option value=''>--Select--</option>
                          <option value="Prepaid">CTOPUP</option>
                          <option value="Postpaid">CBP</option>
                        </select>
                      </div>
                    </div>

                    <div className='col-lg-4'>
                      <div class="form-group mb-2">
                        <label className="lable-cus">TXN Type</label><span style={{ color: '#fc692a' }}>*</span>
                        <select
                          className="form-select"
                          disabled={showPopup || showTable1}
                          value={formdata.zeroTxn}
                          name="zeroTxn"
                          onChange={(e) => setformData({ ...formdata, zeroTxn: e.target.value })}>
                          <option value="">--Select--</option>
                          <option value="0">Including Zero</option>
                          <option value="1">Excluding Zero</option>
                        </select>
                      </div>
                    </div>

                    <div className='col-lg-4'>
                      <div className="form-group">
                        <label className="lable-cus">MSISDN</label>
                        <input
                          type="text"
                          disabled={showPopup || showTable1}
                          className="form-control"
                          value={formdata.msisdn}
                          onChange={setmssidn}
                          name="msisdn"
                          placeholder="Msisdn"
                        />
                      </div>
                    </div>
                    
                  </div>

                  <div className="row">

                    <div className='col-lg-4'>
                      <div class="form-group">
                        <label className="lable-cus">Report Type</label><span style={{ color: "#fc692a" }}> *</span>
                        <select
                          class="form-select"
                          required
                          value={formdata.reportType}
                               disabled={showPopup || showTable1} 
                          name="reportType"
                          onChange={setreportType}>
                          <option value=''>--Select--</option>
                          <option value="Summary">Summary</option>
                          <option value="Detailed">Detailed</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-lg-8">
                      <div className="form-group">
                        <div className="w-100 d-flex">
                          <div className="col-lg-5 me-4">
                            <label className="lable-cus">From Date</label><span style={{ color: '#fc692a' }}>*</span>
                            <input
                              type="date"
                              name="fromDate"
                              className="form-control"
                                   disabled={showPopup || showTable1} 
                              value={formdata.fromDate}
                              onChange={handleDateChange}
                              max={todayStr}
                              required
                            />
                          </div>
                          <div className="col-lg-5 ms-2">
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
                              // disabled={!formdata.fromDate}
                              required
                            />
                          </div>
                        </div>
                        {formdata.fromDate && formdata.toDate && new Date(formdata.fromDate) > new Date(formdata.toDate) && (
                          <small style={{ color: "red", marginTop: "5px", fontSize: "13px" }}>
                            From-Date should be less than or equal to To-Date
                          </small>
                        )}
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
                        <button className='border-0 rounded text-white m-3' onClick={handleOkPopup}>OK</button>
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
        </div>
      </div>
    </div>
  )
}

export default SalesReconciliation;