import React, { useEffect, useState } from 'react';
import '../App.css';
import { getDburl, getRouterUrl } from '../components/configloader';

function BtsReport () {
  let role_Id = localStorage.getItem('role_Id');
  let zonename = localStorage.getItem('zoneName');
  let circleName = localStorage.getItem('circleName');
  let ZoneId = localStorage.getItem('zoneId');
  let CircleId = localStorage.getItem('circleId');
  
  const [formdata, setFormdata] = useState({
    zone_id: '',
    circleId: '',
    fromDate: '',
    toDate: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [showTable1, setShowTable1] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [routerUrl, setRouterUrl] = useState("");
  const [dbUrl, setDbUrl] = useState("");
  
  const [selectedCircleName, setSelectedCircleName] = useState('');
  const [region, setregion] = useState([]);
  const [showcirclename, setshowcirclename] = useState(false);
  const [showcircleid, setshowcircleid] = useState(false);
  const [showzonename, setshowzonename] = useState(false);
  const [zones, setzones] = useState([]);
  const [showzoneid, setshowzoneid] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState('');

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
    }
    else if (role_Id == "2") {
      setshowzonename(true);
      setshowzoneid(false);
      setshowcirclename(true);
      setshowcircleid(false);
    }
    else if (role_Id == "3") {
      setshowzonename(true);
      setshowzoneid(false);
      setshowcirclename(true);
      setshowcircleid(false);
    }
    else if (role_Id == "6" || role_Id == "4" || role_Id == "5") {
      setshowzonename(false);
      setshowzoneid(true);
      setshowcirclename(false);
      setshowcircleid(true);
    }
  },[role_Id]);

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
          setregion(data.data);
        })
        .catch((error) => {
          console.error('Error:', error);
        });
    }
  }, [dbUrl, ZoneId, role_Id]);

  useEffect(() => {
    if (role_Id == "6" || role_Id == "4" || role_Id == "5" ) {
      fetch(dbUrl + '/masterdata-db-api/zones')
        .then((response) => response.json())
        .then((data) => {
          setzones(data.data);
        })
        .catch((err) => {
          console.log(err.message);
        });
    }
    else if (role_Id == "1") {  
      fetch(`${dbUrl}/masterdata-db-api/zonebasedcircles?zoneId=${ZoneId}`, {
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
  }, [role_Id, dbUrl, ZoneId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata((prev) => ({ ...prev, [name]: value }));
  };

  const handleOkPopup = () => {
    setShowPopup(false);
    setMessage('');
    setFormdata({
      zone_id:"",
      circleId: "",
      fromDate: "",
      toDate: "",
    });
  };

  const handle1 = () => {
    window.location.reload("");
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

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    const fromDateFormatted = formatDateToYYYYMMDD(formdata.fromDate);
    const toDateFormatted = formatDateToYYYYMMDD(formdata.toDate);

    let zoneNameToSend = '';
    let circleNameToSend = '';

    if (role_Id == 1) {
      zoneNameToSend = zonename;
      if (formdata.circleId) {
        const selectedCircle = region.find(c => c.circleId === parseInt(formdata.circleId));
        circleNameToSend = selectedCircle ? selectedCircle.circleName : '';
      }
    }
    else if (role_Id == 2 || role_Id == 3) {
      zoneNameToSend = zonename;
      circleNameToSend = circleName;
    }
    else if (role_Id == 4 || role_Id == 5 || role_Id == 6) {
      if (formdata.zone_id) {
        const selectedZone = zones.find(z => z.zoneId === parseInt(formdata.zone_id));
        zoneNameToSend = selectedZone ? selectedZone.zoneName : '';
      }
      
      if (formdata.circleId) {
        const selectedCircle = region.find(c => c.circleId === parseInt(formdata.circleId));
        circleNameToSend = selectedCircle ? selectedCircle.circleName : '';
      }
    }

    if (!circleNameToSend && selectedCircleName) {
      circleNameToSend = selectedCircleName;
    }

    const formattedZoneName = zoneNameToSend ? zoneNameToSend.replace(/\s+/g, '_').toUpperCase() : '';
    
    const requestBody = {
      path: `BTS_WISE_REPORT/${formattedZoneName}`,
      fromDate: fromDateFormatted,
      toDate: toDateFormatted,
      circleName: circleNameToSend
    };

    try {
      const response = await fetch(
        `${routerUrl}/ctopup-api-reports/exportcombinedzip`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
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

      console.log(responseData.data.downloadUrl)

      if (responseData.status === 200 && responseData.data && responseData.data.downloadUrl) {
        setDownloadUrl(responseData.data.downloadUrl);
        setShowTable1(true);
        setMessage(responseData.message || "");
      } else {
        setMessage(responseData.message || "Failed to generate report");
        setShowPopup(true);
      }
    } 
    catch (err) {
      setMessage(err.message || "An error occurred");
      setShowPopup(true);
    } finally {
      setLoading(false);
    }
  };

const downloadCsv = () => {
  setShowPopup(false);
  window.open(downloadUrl, "BTS_WISE_REPORT");
  setShowTable1(false);
  setMessage("");
  
  // Reset all form fields to empty
  setFormdata({
    zone_id: "",
    circleId: "",
    fromDate: "",
    toDate: ""
  });
  
  // Reset selected circle name
  setSelectedCircleName("");
};

  const changeHandler = e => {
    if (e.target.value === '') {
      // User de-selected zone — clear all list and reset dependent fields
      setFormdata({ 
        ...formdata, 
        [e.target.name]: '', 
        circleId: '', 
        fromDate: '', 
        toDate: '' 
      });
      setregion([]);
      setSelectedCircleName('');
    } else {
      const zone_id = e.target.value;
      setFormdata({ ...formdata, [e.target.name]: e.target.value, circleId: '' });
      setSelectedCircleName('');
      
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
    window.location.reload("");
  };
  
  const changeCity = e => {
    if (e.target.value === '') {
      setSelectedCircleName('');
      setFormdata({ 
        ...formdata, 
        [e.target.name]: '', 
        fromDate: '', 
        toDate: '' 
      });
    } else {
      const selectedIndex = e.target.selectedIndex;
      const selectedOption = e.target.options[selectedIndex];
      const circleNameText = selectedOption.textContent || selectedOption.innerText;
      
      setSelectedCircleName(circleNameText);
      setFormdata({ ...formdata, [e.target.name]: e.target.value });
    }
  };

  return (
    <div style={{ marginTop: "110px", marginLeft: "260px" }}>
      <div className="row d-flex justify-content-center" style={{ marginTop: "90px" }}>
        <div className='col-lg-12 form-box form_box_cust border rounded shadow-sm p-4'>
          <center><h4 className="rep-name mb-4">BTS Wise Report</h4></center>

          <form id="myForm" onSubmit={submitHandler}>
            <div className='row mb-3'>
              <div className='col-lg-4'>
                {showzoneid && (
                  <div className="form-group">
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
                        value={zonename}
                        placeholder="Zone"
                      />
                    </div>
                  </div>
                )}
              </div>
              
              <div className='col-lg-4'>
                {showcircleid && (
                  <div className="form-group">
                    <label className="lable-cus">Select Circle</label><span style={{ color: '#fc692a' }}>*</span>
                    
                    <select 
                      className="form-select"
                      required
                     disabled={showPopup || showTable1} 
                      value={formdata.circleId}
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
                  <div className="form-group">
                    <label className="lable-cus">Select Circle</label><span style={{ color: '#fc692a' }}>*</span>
                    
                    <input 
                      type="text" 
                      className="form-control"
                      value={circleName} 
                      placeholder="Circle" 
                      disabled
                    />
                  </div>
                )}
              </div>
            </div>

            <div className='row'>
              <div className="col-md-4 mt-2">
                <label className="form-label">From Date</label><span style={{ color: '#fc692a' }}>*</span>
                
                <input
                 disabled={showPopup || showTable1} 
                  type="date"
                  name="fromDate"
                  className="form-control"
                  value={formdata.fromDate}
                  onChange={handleChange}
                  max={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>

              <div className="col-md-4 mt-2">
                <label className="form-label">To Date</label><span style={{ color: '#fc692a' }}>*</span>
                
                <input
                 disabled={showPopup || showTable1} 
                  type="date"
                  name="toDate"
                  className="form-control"
                  value={formdata.toDate}
                  onChange={handleChange}
                  max={new Date().toISOString().split("T")[0]}
                  min={formdata.fromDate}
                  required
                />
              </div>
            </div>

            {!(showTable1) && (
              <div className='row m-1 '>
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
                <span>Please wait...</span>
              </div>
            </div>
          )}
          
          {showPopup && (
            <div className="popup mt-5" style={{ width: '370px', marginLeft: '-90px' }}>
              <div className="popup-content d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 10px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
                <p>{message}</p>
                <button
                  className='border-0 rounded text-white m-3'
                  onClick={handleOkPopup}
                >
                  OK
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BtsReport;