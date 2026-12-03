import React, { useEffect, useRef, useState } from 'react';
import '../App.css';
import { baseurlotp } from '../components/Baseurl';
import format from 'date-fns/format'
import 'react-date-range/dist/styles.css'
import 'react-date-range/dist/theme/default.css'
import { DateRangePicker } from 'react-date-range';
import { useForm } from 'react-hook-form';
import Sidebar from '../components/sidebar/Sidebar';
import MaterialTable from "material-table";
import { ThemeProvider, createTheme } from '@mui/material';

function Cbpcommissionreport() {
  const defaultMaterialTheme = createTheme();
  const [value, setValue] = useState("alldealers");
  const [zones, setzones] = useState([]);
  const [region, setregion] = useState([]);
  const [city, setcity] = useState([]);


  let roleid = sessionStorage.getItem('roleid');
  let ZoneId = sessionStorage.getItem('Zone_Id');
  let zonename = sessionStorage.getItem('Zone_Name');
  let circleName = sessionStorage.getItem('circleName');
  let ssaName = sessionStorage.getItem('ssaName');
  let ssaId = sessionStorage.getItem('ssaId');
  let CircleId = sessionStorage.getItem('circleId');
  let CircleId1 = localStorage.getItem('circleId');

  const [selectedCircleName, setSelectedCircleName] = useState(circleName);
  const [selectedSsaName, setSelectedSsaName] = useState(ssaName);


  console.log('roleid' + roleid);
  console.log('zoneIdname' + ZoneId);
  console.log('zonename' + zonename);
  console.log(' circleName' +  circleName);
  console.log('ssaname' + ssaName);



  // useEffect(() => {
  //   if (roleid == "6" || roleid == "4" || roleid == "5") {
  //     fetch(baseurlotp + '/ctopup/zones')
  //       .then((response) => response.json())
  //       .then((data) => {
  //         console.log('zones' + JSON.stringify(data.data));
  //         setzones(data.data);
  //       })
  //       .catch((err) => {
  //         console.log(err.message);
  //       });
  //   }
  //   else if (roleid == "2") {
  //     fetch(baseurl + '/getCircleAPI?zoneId=' + zonename + '')
  //       .then((response) => response.json())
  //       .then((data) => {
  //         console.log('zones' + JSON.stringify(data.data));
  //         setregion(data.data);
  //       })
  //       .catch((err) => {
  //         console.log(err.message);
  //       });
  //   }
  //   else if (roleid == "3") {
  //     fetch(baseurl + '/getSSAAPI?zoneId=' + zonename + '' + '&circleID=' +  circleName + '')
  //       .then((response) => response.json())
  //       .then((data) => {
  //         console.log('zones' + JSON.stringify(data.data));
  //         setcity(data.data);
  //       })
  //       .catch((err) => {
  //         console.log(err.message);
  //       });
  //   }

  //   else {
  //     console.log('zones' + JSON.stringify(data.data));

  //   }
  // }, []);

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
  const handleDateChange = (event) => {
    const { name, value } = event.target;
    const today = new Date().toISOString().split('T')[0]; // Get today's date in YYYY-MM-DD format
  
    if (value > today) {
      alert("Please select a date that is not in the future.");
      return; // Prevent the state from updating with a future date
    }
  
    setformData(prevFormData => ({
      ...prevFormData,
      [name]: value,
    }));
  };
  
  const [msisdnshow, setMsisdnshow] = useState(false);

  const [formdata, setformData] = useState({
    zone_id:'',
    circle_id:'',
    ssa_id: '',
    request_type: "", // alldealers,onedealer
    mobile_number: '',
    selecttype: '',
    startdate: '', // or initialize with a default date in "yyyy-MM-dd" format
    enddate: '',
 
    // startdate: format(new Date(), 'yyyy-MM-dd'),
    // enddate: format(new Date(), 'yyyy-MM-dd'),

  });
  const [data, setData] = useState([]);
  const { selecttype, salestype, msisdn, citytype } = formdata;

  const [columns, setColumns] = useState([{}]);

  function onChangeValue(event) {
    setValue(event.target.value);
    if (event.target.value == "alldealers") {

      document.getElementById("msisdn").setAttribute('disabled', true);
    }
    else {
      document.getElementById("msisdn").removeAttribute('disabled');
    }
    setformData({ ...formdata, [event.target.name]: event.target.value })
  }
  const changeHandler = e => {
    if (e.target.value == '') {
      setformData({ ...formdata, [e.target.name]: e.target.value })

    }
    else if (roleid == "6")  {

      const zone_id = e.target.value
      setformData({ ...formdata, [e.target.name]: e.target.value })
      console.log('Passing zonename' + zonename)

      fetch(`${baseurlotp}/ctopup/zonebasedcircles?zoneId=${zone_id}`, {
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
    else  {

      const zone_id = e.target.value
      setformData({ ...formdata, [e.target.name]: e.target.value })
      console.log('Passing zonename' + zonename)

      fetch(`${baseurlotp}/ctopup/zonebasedcircles?zoneId=${ZoneId}`, {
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
  // const changeCity = e => {
  //   const city = e.target.value
  //   console.log("Name:", e.target.name, "Value:", e.target.value);

  //   const selectedIndex = e.target.selectedIndex; // Get the index of the selected option
  //   const selectedOption = e.target.options[selectedIndex]; // Get the selected option element
  //   const circleName = selectedOption.textContent || selectedOption.innerText;
    
  //   setSelectedCircleName(circleName); // Store the selected circle name
  //   console.log('Selected Circle Name:', selectedOption.textContent || selectedOption.innerText);

  //   if (e.target.value == '') {
  //     setformData({ ...formdata, [e.target.name]: e.target.value })

  //   } else {
  //     const circlename = e.target.value
  //     const zonename = formdata.salestype;
  //     console.log('Passing city zonename' + zonename)

  //     setformData({ ...formdata, [e.target.name]: [e.target.value] })
  //     console.log('Passing zonename' + zonename)
    
  //       fetch(baseurlotp + `/ctopup/ssas?circleId=${circlename}`, {
  //         method: 'GET', // or 'PUT'
  //         headers: {
  //           'Content-Type': 'application/json',
  //         },
  //       })
  //         .then((response) => response.json())
  //         .then((data) => {
  //           console.log('Success:', data);
  //           setcity(data.data);

  //         })
  //         .catch((error) => {
  //           console.error('Error:', error);
  //         });
   
  //       fetch(baseurl + '/getSSAAPI?zoneId=' + sessionStorage.getItem('zonename') + '&circleID=' + circlename, {
  //         method: 'GET', // or 'PUT'
  //         headers: {
  //           'Content-Type': 'application/json',
  //         },
  //       })
  //         .then((response) => response.json())
  //         .then((data) => {
  //           console.log('Success:', data);
  //           setcity(data.data);

  //         })
  //         .catch((error) => {
  //           console.error('Error:', error);
  //         });

    
  //       fetch(baseurl + '/getSSAAPI?zoneId=' + sessionStorage.getItem('zonename') + '&circleID=' + circlename, {
  //         method: 'GET', // or 'PUT'
  //         headers: {
  //           'Content-Type': 'application/json',
  //         },
  //       })
  //         .then((response) => response.json())
  //         .then((data) => {
  //           console.log('Success:', data);
  //           setcity(data.data);

  //         })
  //         .catch((error) => {
  //           console.error('Error:', error);
  //         });
      

  //   }
  // }
  useEffect(() => {
    // Define the fetch function
 if(roleid === "1" ){

     

      fetch(`${baseurlotp}/ctopup/zonebasedcircles?zoneId=${ZoneId}`, {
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
         if(roleid === "2" ) {
        fetch(`${baseurlotp}/ctopup/ssas?circleId=${CircleId1}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        })
        .then((response) => response.json())
        .then((data) => {
            console.log('SSA Data Fetch Success:', data);
            setcity(data.data);  // Assuming 'setcity' updates the 'city' state
        })
        .catch((error) => {
            console.error('Error Fetching SSA Data:', error);
        });
    }

}, [roleid, CircleId1]); // Dependency array

  const setCity = e => {
    const city = e.target.value
    const selectedIndex = e.target.selectedIndex; // Get the index of the selected option
    const selectedOption = e.target.options[selectedIndex]; // Get the selected option element
    const ssaName = selectedOption.textContent || selectedOption.innerText;
    
    setSelectedSsaName(ssaName); // Store the selected circle name

    setformData({ ...formdata, [e.target.name]: e.target.value })



  }

  const setmssidn = e => {

    setformData({ ...formdata, [e.target.name]: e.target.value })

  }

  const setwalletype = e => {
    setformData({ ...formdata, [e.target.name]: e.target.value })

  }

  const {
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onChange',
  })
  const [loading, setLoading] = useState(false);


  // const submitHandler = async (e) => {

  //   setLoading(true);



  //   var bodydata = '';
  //   if (roleid == "1") {
  //     var bodydata = {
  //       zone_id: ZoneId,
  //       circle_id: formdata.circle_id + '',
  //       startdate:formdata.startdate,
  //       enddate:formdata.enddate,
  //       mobile_number: formdata.mobile_number + '',
  //       ssa_id: formdata.ssa_id + '', 
  //       request_type: formdata.request_type + '' }
  //   }
  //   else if (roleid == "2") {
  //     var bodydata = {   
  //       zone_id: ZoneId,
  //       circle_id:CircleId1,
  //       startdate:formdata.startdate,
  //       enddate:formdata.enddate,
  //       mobile_number: formdata.mobile_number + '',
  //       ssa_id: formdata.ssa_id + '', 
  //       request_type: formdata.request_type + ''  }

  //   }
  //   else if (roleid == "3") {
  //     var bodydata = { 
  //       zone_id: ZoneId,
  //       circle_id:CircleId1,
  //       startdate:formdata.startdate,
  //       enddate:formdata.enddate,
  //       mobile_number: formdata.mobile_number + '',
  //       ssa_id: ssaId, 
  //       request_type: formdata.request_type + '' 
  //      }

  //   }
  //   else {
  //     var bodydata = { 
  //       zone_id: formdata.zone_id,
  //       circle_id: formdata.circle_id + '',
  //       startdate:formdata.startdate,
  //       enddate:formdata.enddate,
  //       mobile_number: formdata.mobile_number + '',
  //       ssa_id: formdata.ssa_id + '', 
  //       request_type: formdata.request_type + '' }

  //   }

  //   console.log('bodydate' + JSON.stringify(bodydata));

  //   setLoading(true);
  //   setLoading(true);

  //   if (bodydata.zonename == "North Zone") {
  //     setColumns([

  //       { field: 'trans_date', title: 'Transaction Date' },
  //       { field: 'subscriber_circle', title: 'Subscriber Circle' },
  //       { field: 'dealer_circle', title: 'Dealer Circle' },
  //       { field: 'seller_category', title: 'Seller Category' },
  //       { field: 'ssa', title: 'City' },
  //       { field: 'seller_number', title: 'Seller Number' },
  //       { field: 'destination_number', title: 'Destination Number' },
  //       { field: 'amount', title: 'Amount' },
  //       { field: 'retailer_comm', title: 'Retailer Commission' },
  //       { field: 'retailer_bal_before', title: 'Retailer Balance Before' },
  //       { field: 'retailer_bal_after', title: 'Retailer Balance After' },
  //       { field: 'master_number', title: 'Master Number' },
  //       { field: 'master_bal_before', title: 'Master Balance Before ' },
  //       { field: 'master_bal_after', title: 'Master Balance After' },
  //       { field: 'master_comm', title: 'Master Commission' },
  //       { field: 'sub_master_number', title: 'Sub Master Number' },
  //       { field: 'sub_master_bal_before', title: 'Sub Master Balance Before' },
  //       { field: 'sub_master_bal_after', title: 'Sub Master Balance After' },
  //       { field: 'sub_master_comm', title: 'Sub Master Commission' },
  //       { field: 'record_id', title: 'Record Id' },
  //       { field: 'tds', title: 'TDS' },
  //     ]);
  //   }

  //   else if (bodydata.zonename == "South Zone") {
  //     setColumns([

  //       { field: 'basis', title: 'Basis' },
  //       { field: 'circle_name', title: 'Circle' },
  //       { field: 'dealer_circle', title: 'Dealer Circle' },
  //       { field: 'ssa_name', title: 'Ssa' },
  //       { field: 'transid', title: 'Transaction Id' },
  //       { field: 'trans_date', title: 'Transaction Date' },
  //       { field: 'sub_scriber_msisdn', title: 'Sub Subscriber Msisdn' },
  //       { field: 'subscriber_acct_no', title: 'Subscriber Account No.' },
  //       { field: 'oustanding_amount', title: 'Outstanding Amount' },
  //       { field: 'bill_payment_amount', title: 'Bill Payment Amount' },
  //       { field: 'fra_msisdn', title: 'Franchise Number' },
  //       { field: 'msisdn', title: 'Mobile Number ' },
  //       { field: 'agenttype', title: 'Agent Type ' },
  //       { field: 'fra_p_bal', title: 'Fra_P_Bal' },
  //       { field: 'fra_n_bal', title: 'Fra_N_Bal' },
  //       { field: 'src_p_bal', title: 'Src_P_Bal' },
  //       { field: 'src_n_bal', title: 'Src_N_Bal' },
  //       { field: 'gross_cbp_comm', title: 'Gross CBP Commission' },
  //       { field: 'ctopup_tds_amount', title: 'Ctopup TDS Amount' },
  //       { field: 'ctopup_comm', title: 'Ctopup Commission' },
  //     ]);
  //   }
  //   else {
  //     setColumns([

  //       { field: 'basis', title: 'Basis' },
  //       { field: 'circle_name', title: 'Circle' },
  //       { field: 'ssa_name', title: 'Ssa' },
  //       { field: 'transid', title: 'Transaction Id' },
  //       { field: 'trans_date', title: 'Transaction Date' },
  //       { field: 'sub_scriber_msisdn', title: 'Sub Subscriber Msisdn' },
  //       { field: 'subscriber_acct_no', title: 'Subscriber Account No.' },
  //       { field: 'oustanding_amount', title: 'Outstanding Amount' },
  //       { field: 'bill_payment_amount', title: 'Bill Payment Amount' },
  //       { field: 'fra_msisdn', title: 'Franchise Number' },
  //       { field: 'msisdn', title: 'Mobile Number ' },
  //       { field: 'fra_p_bal', title: 'Fra_P_Bal' },
  //       { field: 'fra_n_bal', title: 'Fra_N_Bal' },
  //       { field: 'src_p_bal', title: 'Src_P_Bal' },
  //       { field: 'src_n_bal', title: 'Src_N_Bal' },
  //       { field: 'gross_cbp_comm', title: 'Gross CBP Commission' },
  //       { field: 'ctopup_tds_amount', title: 'Ctopup TDS Amount' },
  //       { field: 'ctopup_comm', title: 'Ctopup Commission' },
  //     ]);
  //   }

  //   console.log(bodydata);
  //   setLoading(false);
  //   setLoading(true);
  //   const response = await fetch(baseurl + '/ctopup-reports-api/postpaidreports', {
  //     method: 'POST',
  //     headers: {
  //       'Content-Type': 'application/json',
  //     },
  //     body: JSON.stringify(bodydata)

  //   });

  //   const logindata = await response.json();

  //   console.log('reportdata' + logindata.data)
  //   if (logindata.status == 200) {
  //     console.log('reportdAAAAAAAAAAAA')
  //   exportToCSV(logindata.data, 'Postpaid Reports.csv' , selectedCircleName ,selectedSsaName);
  //   }
  //   if (logindata.status == 500) {
  //     window.location.href = 'Pagenotfound';
  //   }
  //   else if (logindata.status == 404) {
  //     alert(logindata.data);
  //     window.location.href = 'Cbpcommissionreport';
  //   }
  //   else {
  //     const logindataa = setData(logindata.data);
  //     setLoading(false);
  //   }


  //   var doc = document.getElementById("myForm").reset();
  //   var res = logindata.data;
  //   console.log(res);
  //   if (res.length === 0) {
  //     alert('No data Found')
  //   }
  //   var hed = data.length && Object.keys(data[0]);
  // }

  function displayVisible() {
    // document.getElementById("display-property").style.display = "block";
        // exportToCSV(data, 'Postpaid report.csv', selectedCircleName , selectedSsaName );
  }
  const exportToCSV = (data, fileName) => {
    if (!Array.isArray(data) || data.length === 0) {
        console.error("Invalid or empty data provided");
        return;
    }

    // Extract column headers dynamically from the first object
    const headers = Object.keys(data[0]);
    const csvData = [headers.join(',')]; // Add headers as the first row

    // Process the data rows
    data.forEach(item => {
        const row = headers.map(header => {
            const value = item[header];
            // Ensure proper CSV formatting by escaping quotes and commas
            if (typeof value === 'string') {
                return `"${value.replace(/"/g, '""')}"`;
            }
            return value != null ? value : ''; // Handle null or undefined values
        }).join(',');
        csvData.push(row);
    });

    // Join all rows into a single CSV content
    const csvContent = csvData.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();

    URL.revokeObjectURL(url);
};
  const options={ exportButton:true, exportFileName: 'CBP_Commission_Report',exportAllData:true }
  const [show, setShow] = useState(true);


    return (
      <div className={show ? '' : null}  style={{  marginTop: "100px", marginLeft: "210px"}}>
        <div className='slide-toggle' onClick={() => setShow(!show)}>
   
          <div className="row d-flex justify-content-center ">
            <div className='col-lg-12 form-box form_box_cust border rounded shadow-sm p-4'>
              <h4 className="rep-name text-center mb-4">CBP COMMISSION REPORT</h4>
              <div class="form-box form_box_cust">
                <div class="form-section mx-3">
 
                    <div className='row mb-3'>
                      <div className='col-lg-4'>
                      <div class="form-group ">
                          <label for="zone" className="lable-cus">Zone</label>
                          <input type="name" class="form-control"
                           value={zonename} onChange={setmssidn}
                            name='zone' placeholder="zone" />
                        </div>
                      </div>
                      <div className='col-lg-4'>
                        <div class="form-group">
                          <label for="Date" className="lable-cus">Select Circle</label>
                          <select className="form-select" value={formdata.circle_id}  name="circle_id" >
  <option value=""> -- Select -- </option>
  {region.map((regiondata) => (
    <option key={regiondata.id} value={regiondata.circleId}>
      {regiondata.circleName}
    </option>
  ))}
</select>
                        </div>
                      </div>
                      <div className='col-lg-4'>
                        <div class="form-group">
                          <label for="Date" className="lable-cus">Select SSA</label>
                          <select class="form-select" value={formdata.ssa_id} name="ssa_id" onChange={setCity}>
                            <option value=""> -- Select    -- </option>
                            {city.map((cityes) => <option  key={cityes.id} value={cityes.ssaId} >{cityes.ssaName}</option>)}
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className='row' >
                      <div className='col-lg-4'>
                      <label className='lable-cus'>Request Type</label>
                      <select class="form-select" value={formdata.request_type} name="request_type" onChange={onChangeValue}>
                            <option value=""> -- Select  -- </option>
                            <option value="alldealers"> All Dealers </option>
                            <option value="onedealer"> One Dealer </option>
                          </select>
                      </div>

                      <div className='col-lg-4'>
                        <div class="form-group">
                          <label className='lable-cus'>Msisdn</label>
                          <input input id='msisdn' type="text" class="form-control" value={formdata.mobile_number}
                           onChange={setmssidn} name='mobile_number' placeholder="Msisdn"  />
                        </div>
                      </div>
                      <div className='col-lg-4'>

<div class="form-group">

<div>
<label htmlFor="startdate" className="lable-cus">From-Date</label>
<input 
type="date" 
name="startdate"
value={formdata.startdate}
onChange={handleDateChange}
className="form-control" 
max={new Date().toISOString().split('T')[0]} // Set max date to today
/>
</div>
</div>
</div>
                      <div className='row mt-3'>
   
      
        <div className='col-lg-4'>

<div class="form-group">
          <label htmlFor="enddate" className="lable-cus">To-Date</label>
          <input 
            type="date" 
            name="enddate"
            value={formdata.enddate}
            onChange={handleDateChange}
            className="form-control" 
            max={new Date().toISOString().split('T')[0]} // Set max date to today
             min={formdata.fromDate}
          />
        </div>
              
                      </div>
                  
                      </div>
                    </div>
                  
                    {msisdnshow ?
                      <div class="form-group">
                        <label>Sales Person Number</label>
                        <input type="text" class="form-control" value={msisdn} onChange={changeHandler} name='msisdn' placeholder="Msisdn" />
                      </div> : null
                    }

                    <center><button type="submit" name='submit' className="btn btn-primary login-bnt mt-3" onClick={displayVisible}>Submit</button></center>
            
                </div>
              </div>


            </div>

          </div>
        </div>
      </div>
    )
  }

  




export default Cbpcommissionreport;

































