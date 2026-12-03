import React, { useEffect, useState } from 'react';
import '../App.css';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import { getDburl, getRouterUrl } from '../components/configloader';
function BulkRecharge () {
  let role_Id = localStorage.getItem('role_Id');
  let zonename = localStorage.getItem('zoneName');
  let regionname = localStorage.getItem('regionname');
  let circleName = localStorage.getItem('circleName');
  let ZoneId = localStorage.getItem('zoneId');
  let CircleId = localStorage.getItem('circleId');
    let ssaname = localStorage.getItem('ssaName');
      let SsaId = localStorage.getItem('ssaId');
  const [Ssaname, setSelectedSsaName] = useState('');
  const [showTable1, setShowTable1] = useState(false);
  const [city, setcity] = useState([]);
  const [selectedCircleName, setSelectedCircleName] = useState('');
  const [region, setregion] = useState([]);
     const [downloadUrl, setDownloadUrl] = useState(null);
  const [showcirclename, setshowcirclename] = useState(false);
  const [showcircleid, setshowcircleid] = useState(false);
  const [showssaid, setshowssaid] = useState(false);
  const [showssaname, setshowssaname] = useState(false);
  const [showzonename, setshowzonename] = useState(false);
  const [zones, setzones] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [showzoneid, setshowzoneid] = useState(false);
  const [message, setMessage] = useState(false);
  // const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [formdata, setformdata] = useState({
    zone_id: localStorage.getItem('zoneId') || "",
    circleId: "",
    status: "",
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
    if (role_Id == "6") {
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
  }, [role_Id,dbUrl]);

  const setmssidn = (e) => {
    const input = e.target.value;
    // Remove non-numeric characters (like spaces, letters, symbols)
    const cleanedValue = input.replace(/\D/g, '');
    // Limit to 10 digits max (optional safety, since maxLength is set)
    const limitedValue = cleanedValue.slice(0, 10);
    setformdata({ ...formdata, [e.target.name]: limitedValue });
  };

  useEffect(() => {
    if (role_Id == "4" || role_Id == "5" || role_Id == "6") {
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
    else {
      console.log('zones' + JSON.stringify(data.data));

    }
  }, [role_Id,dbUrl]);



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
  }, [role_Id, ZoneId,dbUrl]);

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

  const setCity = e => {
    const city = e.target.value
    const selectedIndex = e.target.selectedIndex; // Get the index of the selected option
    const selectedOption = e.target.options[selectedIndex]; // Get the selected option element
    const ssaName = selectedOption.textContent || selectedOption.innerText;

    setSelectedSsaName(ssaName); // Store the selected circle name

    setformdata({ ...formdata, [e.target.name]: e.target.value })

  }

  const changeHandler = e => {
    if (e.target.value == '') {
      setformdata({ ...formdata, [e.target.name]: [e.target.value] })

    }

    else {
      const zone_id = e.target.value
      setformdata({ ...formdata, [e.target.name]: e.target.value })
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

const handleClick = () => {
  window.location.reload("");
}
  const handleCancel = () => {
    window.location.reload("");
  }
  const handleChange = (e) => {
    const { name, value, type } = e.target;
    let processedValue = value;
    processedValue = processedValue.trim();
    if (type == 'tel') {

      processedValue = value.replace(/\D/g, "");
      processedValue = processedValue.slice(0, 10);
    }

    setformdata(f => ({ ...f, [name]: processedValue }));
  };



  const handleOkPopup = () => {
    setLoading(false);
     window.location.href = 'Dealerstatuschangereport';

  }
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  let bodydata = {};

  const optionalMsisdn =
    formdata.msisdn && formdata.msisdn.trim() !== "" ? formdata.msisdn : null;

  // ✅ Normalize SSA ID
  const ssaIdToUse = formdata.ssaId === "ALL" ? null : formdata.ssaId;

  if (role_Id == 1) {
    bodydata = {
      zoneId: ZoneId,
      circleId: formdata.circleId,
      ssaId: ssaIdToUse,
      fromDate: formdata.fromDate,
      toDate: formdata.toDate,
      ...(optionalMsisdn && { msisdn: optionalMsisdn }),
    };
  }

  if (role_Id == 2) {
    bodydata = {
      zoneId: ZoneId,
      circleId: CircleId,
      ssaId: ssaIdToUse,
      fromDate: formdata.fromDate,
      toDate: formdata.toDate,
      ...(optionalMsisdn && { msisdn: optionalMsisdn }),
    };
  }

  if (role_Id == 3) {
    bodydata = {
      zoneId: ZoneId,
      circleId: CircleId,
      ssaId: ssaIdToUse,
      fromDate: formdata.fromDate,
      toDate: formdata.toDate,
      ...(optionalMsisdn && { msisdn: optionalMsisdn }),
    };
  }

  if (role_Id == 4 || role_Id == 5 || role_Id == 6) {
    bodydata = {
      zoneId: formdata.zone_id,
      circleId: formdata.circleId,
      ssaId: ssaIdToUse,
      fromDate: formdata.fromDate,
      toDate: formdata.toDate,
      ...(optionalMsisdn && { msisdn: optionalMsisdn }),
    };
  }

  try {
    const response = await fetch(
      `${routerUrl}/ctopup-api-reports/dealerStatusChangeReport`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodydata),
      }
    );

    if (!response.ok) throw new Error("Failed to generate report");

    const metadata = await response.json();
    console.log("Metadata:", metadata);

    if (!metadata.downloadUrl) throw new Error("Download URL not found");

    setDownloadUrl(metadata.downloadUrl);
    setShowTable1(true);
  } catch (err) {
    console.error("Error:", err);
    setMessage("No Data Found");
    setShowPopup(true);
  } finally {
    setLoading(false);
  }
};




  const downloadCsv = () => {
  setShowPopup(false);
  const finalUrl = routerUrl + downloadUrl;
  window.open(finalUrl, "_blank");
  window.location.reload("/Dealerstatuschangereport")

}
  const changeCity = e => {


    console.log("Name:", e.target.name, "Value:", e.target.value);

    const selectedIndex = e.target.selectedIndex; // Get the index of the selected option
    const selectedOption = e.target.options[selectedIndex]; // Get the selected option element
    const circleName = selectedOption.textContent || selectedOption.innerText;

    setSelectedCircleName(circleName); // Store the selected circle name
    console.log('Selected Circle Name:', selectedOption.textContent || selectedOption.innerText);

    if (e.target.value === '') {
      setformdata({ ...formdata, [e.target.name]: e.target.value });
    }

    else {
      const circlename = e.target.value;
      const zonename = formdata.salestype;
      console.log('Passing city zonename' + circlename)

      setformdata({ ...formdata, [e.target.name]: e.target.value })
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

const handle1 = () => {
window.location.reload("")
}

  return (
    <div>
      <div className='slide-toggle' >

        <div className="row d-flex justify-content-center" style={{  marginTop: "100px", marginLeft: "210px"}}>
          <div className='col-lg-12 form-box form_box_cust border rounded shadow-sm p-4'>
            <h4 className="rep-name text-center mb-4">Bulk Recharge Report</h4>
            <div class="form-box form_box_cust">
              <div class="form-section">
                <form
                  onSubmit={handleSubmit}
                >
                  <div className='row mb-3'>
                <div className='col-lg-4 mt-2'>
                        <div class="form-group">
                          <label className='lable-cus'>Msisdn</label>  
                          <input input id='msisdn' type="text"
                            class="form-control" value={formdata.msisdn}
                            onChange={setmssidn} name='msisdn' placeholder="Msisdn" />
                               {formdata.requestType === 'onedealer' && (formdata.msisdn || '').trim() === '' && (
                          <small className="text-danger">Msisdn is required</small>
                        )}
                        </div>
                   
                      </div>
                       <div className='col-lg-4 mt-2'>
                      <label className="lable-cus">Report Type</label><span style={{ color: '#fc692a' }}>*</span>
                      <select className='form-select' name='reportType' value={formdata.reportType}
                      //  onChange={setwalletype1} 
                       required>
                        <option value="">Choose Report Type</option>
                              <option value="Summary">All</option>
                        <option value="Summary">Success</option>
                        <option value="Detailed">Failed</option>
                                   <option value="Detailed">Pending</option>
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
                        value={formdata.fromDate}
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
                        value={formdata.toDate}
                        onChange={handleChange}
                          max={new Date().toISOString().split("T")[0]}
                           min={formdata.fromDate}
                      />
                    </div>
                                        {formdata.fromDate && formdata.toDate && new Date(formdata.fromDate) > new Date(formdata.toDate) && (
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
  );
}

export default BulkRecharge;
