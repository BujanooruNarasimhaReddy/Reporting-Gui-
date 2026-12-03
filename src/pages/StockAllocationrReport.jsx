
import React, { useEffect, useRef, useState } from 'react';
import '../App.css'
import { dbUrl } from '../components/Baseurl';
import format from 'date-fns/format'
import 'react-date-range/dist/styles.css'
import 'react-date-range/dist/theme/default.css'
import { ThemeProvider, createTheme } from '@mui/material';
import { getDburl, getRouterUrl } from '../components/configloader';

function StockAllocationReport() {
const[loading,setLoading]=useState(false);
  const [showzonename, setshowzonename] = useState(false);
  const [showTable2, setShowTable2] = useState(false);
  const [showzoneid, setshowzoneid] = useState(false);
  const [showcirclename, setshowcirclename] = useState(false);
  const [showcircleid, setshowcircleid] = useState(false);
  const [showssaid, setshowssaid] = useState(false);
  const [showssaname, setshowssaname] = useState(false);
  const [stocks, setStocks] = useState([]);
  const [message, setMessage] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showTable1, setShowTable1] = useState(false);

  const defaultMaterialTheme = createTheme();
  const [zones, setzones] = useState([]);
  const [region, setregion] = useState([]);
  const [city, setcity] = useState([]);
  const [dealers, setdealer] = useState([]);
  const [selectedCircleName, setSelectedCircleName] = useState("");
  const [selectedSsaName, setSelectedSsaName] = useState("");

  let roleid = localStorage.getItem('role_Id');

  let zonename = sessionStorage.getItem('zoneName');
  let regionname = sessionStorage.getItem('regionname');
  let ssaname = sessionStorage.getItem('ssaname');
  let circleName = sessionStorage.getItem('circleName');
  let ZoneId = sessionStorage.getItem('zoneId');
  let CircleId = sessionStorage.getItem('circleId');
  let ssaId = sessionStorage.getItem('ssaId');

   const [routerUrl, setRouterUrl] = useState("");
       const [dbUrl, setDbUrl] = useState("");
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
    if (roleid == "1") {
      setshowzonename(true);
      setshowzoneid(false);
      setshowcirclename(false);
      setshowcircleid(true);
      // setshowssaid(true);
      setshowssaname(false);
    }
    else if (roleid == "2") {
      setshowzonename(true);
      setshowzoneid(false);
      setshowcirclename(true);
      setshowcircleid(false);
      //  setshowssaid(true);
      setshowssaname(false);
    }
    else if (roleid == "3") {
      setshowzonename(true);
      // setshowssaname(true);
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
      //  setshowssaid(true);
      setshowssaname(false);
    }
    else {
    }
  }, [roleid,dbUrl])

const handleOkPopup = () => {
      setLoading(false);
    window.location.reload("");
      setLoading(false);
};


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
  }, [roleid, ZoneId,dbUrl]);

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
    else {
      console.log('zones' + JSON.stringify(data.data));

    }
  }, [roleid,dbUrl]);
  useEffect(() => {
    if (roleid == "6") {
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

    else if (roleid == "2") {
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
  }, [roleid,dbUrl]);
  const [range, setRange] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: 'selection'
    }
  ])

  const [open, setOpen] = useState(false)
  const refOne = useRef(null)
  const handleCancel = () => {
    window.location.reload("/StockAllocation")
  }

  const exporttocsv = () => {
    const headers = [
      'S.No',
      'Timestamp',
      'Dealer Id',
      'Dealer Msisdn',
      'Amount',
      'Cancel Date',
      'Cancel Type',
      'Balance Before Cancel',
    'Balance After Cancel',
 
    ];

    const csvRows = [headers.join(',')];

    if (stocks.length === 0) {
      csvRows.push('null,null,null,null,null,null,0,0,0,0,0,0,0');
    } else {
      stocks.forEach((stock, index) => {
        const values = [
          index + 1,
          stock['timeStamp'] || 'null',
          stock['dealerId'] || 'null',
          stock['dealerMsisdn'] || 'null',
          stock['amount'] || 'null',
          stock['cancelDate'] ?? '0',
          stock['cancelType'] ?? '0',
          stock['balanceBeforeCancel'] ?? '0',
          stock['balanceAfterCancel'] ?? '0',
        ];

        csvRows.push(values.join(','));
      });
    }

    setShowTable1(false);
    setShowTable2(false);
    setShowPopup(false);

    const walletTypeLabel =
      formdata.walletType === 'PREPAID'
        ? 'PREPAID'
        : formdata.walletType === 'POSTPAID'
          ? 'POSTPAID'
          : 'UnknownWallet';

    const stockTypeLabel =
      formdata.stockType === '1'
        ? 'StockAllocation'
        : formdata.stockType === '2'
          ? 'StockCancellation'
          : 'UnknownStock';

    const formatDate = (dateStr) => {
      if (!dateStr) return 'InvalidDate';
      const [year, month, day] = dateStr.split('-');
      return `${day}-${month}-${year}`;
    };

    const fromDateFormatted = formatDate(formdata.fromDate);
    const toDateFormatted = formatDate(formdata.toDate);

    const fileName = `StockReport-${stockTypeLabel}-${walletTypeLabel}-${fromDateFormatted}-to-${toDateFormatted}.csv`;

    const csvContent = csvRows.join('\n');
    const encodedUri = encodeURI(`data:text/csv;charset=utf-8,${csvContent}`);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setformData({
      zone_id:"",
      circleId: "",
      walletType: '',
      stockType: '',
      fromDate: '',
      toDate: ''
    });
    setStocks([]);
  };

  const exporttocsv1 = () => {
    const headers = [
      'S.No',
      'Timestamp',
      'Circle',
      'Ssa Name',
      'Franchise Name',
      'Dealer Msisdn',
      'Transaction Id',
      'Amount',
      'Balance Before',
      'Balance After',
    
    ];

    const csvRows = [headers.join(',')];

    if (stocks.length === 0) {
      csvRows.push('null,null,null,null,null,null,0,0,0,0,0,0,0');
    } else {
      stocks.forEach((stock, index) => {
        const values = [
          index + 1,
          stock['timeStamp'] || 'null',
          stock['circle'] || 'null',
          stock['ssa'] || 'null',
          stock['franchiseName'] || 'null',
          stock['dealerMsisdn'] || 'null',
          stock['pyroTransactionId'] ?? '0',
          stock['amount'] ?? '0',
          stock['balanceBefore'] ?? '0',
          stock['balanceAfter'] ?? '0',

        ];

        csvRows.push(values.join(','));
      });
    }

    setShowTable1(false);
    setShowTable2(false);
    setShowPopup(false);

    const walletTypeLabel =
      formdata.walletType === 'PREPAID'
        ? 'PREPAID'
        : formdata.walletType === 'POSTPAID'
          ? 'POSTPAID'
          : 'UnknownWallet';

    const stockTypeLabel =
      formdata.stockType === '1'
        ? 'StockAllocation'
        : formdata.stockType === '2'
          ? 'StockCancellation'
          : 'UnknownStock';

    const formatDate = (dateStr) => {
      if (!dateStr) return 'InvalidDate';
      const [year, month, day] = dateStr.split('-');
      return `${day}-${month}-${year}`;
    };

    const fromDateFormatted = formatDate(formdata.fromDate);
    const toDateFormatted = formatDate(formdata.toDate);

    const fileName = `StockReport-${stockTypeLabel}-${walletTypeLabel}-${fromDateFormatted}-to-${toDateFormatted}.csv`;

    const csvContent = csvRows.join('\n');
    const encodedUri = encodeURI(`data:text/csv;charset=utf-8,${csvContent}`);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setformData({
      zone_id:"",
      circleId: "",
      walletType: '',
      stockType: '',
      fromDate: '',
      toDate: ''
    });
    setStocks([]);
  };

  const [formdata, setformData] = useState({
    zone_id: "",
    
    circleId: "",
    ssaId: "",
    stockType: "",
    walletType: "",
    fromDate: "",
    toDate: ""
  });
  const [data, setData] = useState([]);
  const { selecttype, salestype, msisdn, citytype, walletType, category } = formdata;

  const [columns, setColumns] = useState([{}]);

const changeHandler = (e) => {
  const { name, value, options, selectedIndex } = e.target;
  const selectedOption = options[selectedIndex];
  const label = selectedOption?.textContent || selectedOption?.innerText;

  if (value === '') {
    // User de-selected zone
    setformData({ 
      ...formdata, 
      [name]: '', 
      zone_id: '', 
      zoneName: '', 
      circleId: '', 
      circleName: '', 
      ssaId: '', 
      stockType: '', 
      walletType: '', 
      fromDate: '', 
      toDate: '' 
    });
    setregion([]);
    setcity([]);
    setSelectedCircleName('');
    setSelectedSsaName('');
  } else {
    let updatedData = {
      ...formdata,
      [name]: value,
      zone_id: value,
      zoneName: label,
      circleId: '',
      circleName: '',
      ssaId: '',
      stockType: '',
      walletType: ''
    };
    setSelectedCircleName('');
    setSelectedSsaName('');
    setcity([]);

    fetch(`${dbUrl}/masterdata-db-api/zonebasedcircles?zoneId=${value}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => res.json())
      .then((data) => {
        setregion(data.data || []);
      })
      .catch((err) => console.error("Error:", err));

    setformData(updatedData);
  }
};
const changeCity = (e) => {
  const { name, value, options, selectedIndex } = e.target;
  const selectedOption = options[selectedIndex];
  const label = selectedOption?.textContent || selectedOption?.innerText;

  if (value === '') {
    setSelectedCircleName('');
    setSelectedSsaName('');
    setcity([]);
    setformData({ 
      ...formdata, 
      [name]: '', 
      circleId: '', 
      circleName: '', 
      ssaId: '', 
      stockType: '', 
      walletType: '', 
      fromDate: '', 
      toDate: '' 
    });
  } else {
    setSelectedCircleName(label);
    setSelectedSsaName('');
    setformData({
      ...formdata,
      [name]: value,
      circleId: value,
      circleName: label,
      ssaId: '',
      stockType: '',
      walletType: ''
    });

    fetch(`${dbUrl}/masterdata-db-api/ssas?circleId=${value}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    })
      .then((response) => response.json())
      .then((data) => {
        setcity(data.data || []);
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
        stockType: '', 
        walletType: '', 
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
        stockType: '',
        walletType: '' 
      });
    }
  };

  const setmssidn = e => {
    setformData({ ...formdata, [e.target.name]: e.target.value })

  }

  const setwalletype1 = e => {
    setformData({ ...formdata, [e.target.name]: e.target.value })

  };
  const setcategory = e => {
    setformData({ ...formdata, [e.target.name]: e.target.value })

  }

  
//   const downloadCsv = () => {
//   setShowPopup(false);
//   const finalUrl = routerUrl + downloadUrl;
//   window.open(finalUrl, "_blank");
//   window.location.reload("/StockAllocationReport");

// };

  const downloadCsv = () => {
    setShowPopup(false);
setShowTable2(false)
setShowTable1(false)
    let finalUrl = downloadUrl;
    if (downloadUrl && !downloadUrl.startsWith('http')) {
      finalUrl = routerUrl + downloadUrl;
    }

    // Determine report name based on selected report type
    let reportDisplayName = "";
    if (formdata.reportType === "Summary") {
      reportDisplayName = "STOCK_ALLOCATION_Summary";
    } else if (formdata.reportType === "Detailed") {
      reportDisplayName = "STOCK_ALLOCATION_Detailed";
    } else {
      reportDisplayName = "STOCK_ALLOCATION";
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
    stockType:"",
      walletType:"",
   
      fromDate: "",
      toDate: "",
      
    });

    setSelectedCircleName("");
    setSelectedSsaName("");
  };


const Handlezone = (e) => {
  const selectedZoneId = e.target.value;

  const selectedZone = zones.find(
    (zone) => zone.zoneId.toString() === selectedZoneId
  );

  setformData((prev) => ({
    ...prev,
    zone_id: selectedZoneId,                    // ✅ ID
    zoneName: selectedZone?.zoneName || "",     // ✅ Name
  }));
};

const handleSubmit = async (event) => {
  event.preventDefault();
  setLoading(true);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split("-");
    return `${year}-${month}-${day}`;
  };

    const getCircleName = (circleId) => {
    if (!circleId) return '';
    if (circleId === "ALL") return "ALL";

    const circle = region.find(
      c => c.circleId.toString() === circleId
    );
    return circle ? circle.circleName : '';
  };

  const getCircleId = (circleId) => {
    return circleId === "ALL" ? null : circleId;
  };
let zoneNameToSend = '';
let circleIdToUse = '';
  let circleNameToSend = '';

if (roleid === "1") {
  zoneNameToSend = zonename;
  circleIdToUse = getCircleId(formdata.circleId);
     circleNameToSend = getCircleName(formdata.circleId);
}
else if (roleid === "2" || roleid === "3") {
  zoneNameToSend = zonename;
  circleIdToUse = getCircleId(CircleId);
   circleNameToSend = circleName; 
}
else if (["4", "5", "6"].includes(roleid)) {
  zoneNameToSend = formdata.zoneName; // ✅ FIXED
  circleIdToUse = getCircleId(formdata.circleId);
     circleNameToSend = getCircleName(formdata.circleId);
}

  // ✅ Stock type mapping
  const stockTypeLabel =
    formdata.stockType === 'allocation'
      ? 'STOCK_ALLOCATION'
      : formdata.stockType === 'cancellation'
      ? 'STOCK_CANCELLATION'
      : 'UnknownStock';

   const formattedZoneName = zoneNameToSend
  ? zoneNameToSend.replace(/\s+/g, '_').toUpperCase()
  : 'DEFAULT';
    let bodydata;
    let endUrl ;
  // ✅ Common body
  if(formdata.walletType){
        bodydata = { 
  "reportType": stockTypeLabel,
  "fromDate": formatDate(formdata.fromDate),
  "toDate":  formatDate(formdata.toDate),
  "zone": formattedZoneName,
  "circle": circleNameToSend,
  "walletType": formdata.walletType
}
 endUrl = "http://10.44.24.27:8080/reports/export"
  }
else{
  bodydata = {
    path: `${stockTypeLabel}_REPORT/${formattedZoneName}/${formdata.stockType}`, // ✅ FIXED
      circleName: circleNameToSend,
    fromDate: formatDate(formdata.fromDate),
    toDate: formatDate(formdata.toDate),
    // walletType: formdata.walletType,
    requestType: formdata.requestType,
  }
  endUrl = "https://reportsgui.pyrogroup.com/ctopup-reporting-api/ctopup-api-reports/exportcombinedzip"
};

 

  console.log("Request Body:", bodydata);

  try {
    const response = await fetch(
      `${endUrl}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodydata),
      }
    );

    const metadata = await response.json();
    console.log("Response:", metadata);

    if (!response.ok) {
      throw new Error(metadata.message || "Failed to generate report");
    }

    const url = metadata.downloadUrl || metadata?.data?.downloadUrl;

    if (!url) {
      throw new Error("Download URL not found");
    }

    setDownloadUrl(url);

    // ✅ FIXED condition
    if (formdata.stockType === "1") {
      setShowTable1(true);
    } else {
      setShowTable2(true);
    }

  } catch (err) {
    console.error("Error:", err);
    setMessage(err.message || "No Data Found");
    setShowPopup(true);
  } finally {
    setLoading(false);
  }
};



  const handleDateChange = (event) => {
    const { name, value } = event.target;
    setformData(prevFormData => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const setwalletype = e => {
    setformData({ ...formdata, [e.target.name]: e.target.value })
  };

  const handle1 = () => {
    window.location.reload("");
  }

  return (
    <div  style={{  marginTop: "100px", marginLeft: "210px"}}>
      <div className='slide-toggle '>
        <div className="row d-flex justify-content-center ">
          <div className='col-lg-12 form-box form_box_cust border rounded shadow-sm p-4'>
            <h4 className="rep-name text-center">STOCK ALLOCATION REPORT</h4>
            <div class="form-box form_box_cust">
              <div class="form-section">
                <form onSubmit={handleSubmit} id="myForm">
                  <div className='row mb-3 mt-4'>
                    <div className='col-lg-4'>
                      {showzoneid && (
                        <div class="form-group   ">
                          <label for="Date" className="lable-cus ">Select Zone</label><span style={{ color: '#fc692a' }}>*</span>

                      <select
  className="form-select"
  name="zone"
  value={formdata.zone_id || ""}
  onChange={changeHandler}
>
  <option value="">-- Select --</option>
  {zones.map((zone) => (
    <option key={zone.zoneId} value={zone.zoneId}>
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

                            <input type="name" class="form-control"
                              value={zonename} onChange={setmssidn}
                              disabled={showPopup || showTable1}
                              name='zonename' placeholder="zone" />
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
                            disabled={showPopup || showTable1}
                            onChange={changeCity}
                            name='circleName' placeholder="Circle" />
                        </div>
                      )}
                    </div>
                    <div className='col-lg-4'>
                 
                             <div>
                      <label htmlFor="Choose Dealer" className="lable-cus">Stock Type</label><span style={{ color: '#fc692a' }}>*</span>
                      <select className='form-select' name='stockType'
                        required
                        value={formdata.stockType} onChange={setwalletype1}
                        disabled={showPopup || showTable1}>
                        <option value="">Choose Stock Type</option>
                        <option value="allocation">Stock Allocation</option>
                        <option value="cancellation">Stock Cancellation</option>
                      </select>


                    </div>
                  
            
                    </div>
                  </div>

                  <div className='row mt-3'>
                       <div className='col-lg-4 '>
                      <label htmlFor="Choose Dealer" className="lable-cus">Wallet Type</label>
                      <select className='form-select' name='walletType'
                        required
                        value={formdata.walletType}
                        disabled={showPopup || showTable1}
                        onChange={setwalletype1}>
                        <option value="">Choose Wallet Type</option>
                        <option value="PREPAID">Ctopup</option>
                        <option value="POSTPAID">Cbp</option>
                      </select>


                    </div>
                   <div className='col-lg-4'>
  <label htmlFor="startdate" className="lable-cus">From-Date</label><span style={{ color: '#fc692a' }}>*</span>
  <input
    type="date"
    name="fromDate"
    value={formdata.fromDate}
    required
    disabled={showPopup || showTable1}
    onChange={handleDateChange}
    className="form-control"
            max={new Date().toISOString().split("T")[0]}

  />
</div>

<div className='col-lg-4'>
  <div className="form-group">
    <label htmlFor="enddate" className="lable-cus">To-Date</label><span style={{ color: '#fc692a' }}>*</span>
    <input
      type="date"
      name="toDate"
      required
      disabled={showPopup || showTable1}
      value={formdata.toDate}
      onChange={handleDateChange}
      className="form-control"
              max={new Date().toISOString().split("T")[0]}

    />
  </div>
</div>
                  </div>
                  {!(showTable1 || showTable2 ) && (
                  <div className='row m-1 '>
                    <div className='col  mt-3' style={{ marginLeft: "-15px" }}>
                

                          <button 

  type="submit"  
  className="px-3 ms-1 mt-4 py-1 text-white border-0 rounded" 
  style={{ backgroundColor: "#fc692a",fontSize:"0.9rem" }}
   disabled={showPopup || showTable1}
>
  Submit
</button>
 
 
    <button 
 disabled={showPopup || showTable1}
  type="submit"  
  onClick={handle1}
  className="px-3 ms-3 mt-4 py-1 text-white border-0 rounded" 
  style={{ backgroundColor: "#fc692a",fontSize:"0.9rem" }}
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
  {showTable2 && (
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
  )
}

export default StockAllocationReport
