import React, { useEffect, useRef, useState } from 'react';
import '../App.css'
// import { baseurl } from '../components/Baseurl';
import { baseurlotp } from '../components/Baseurl';
import { baseurlotp3 } from '../components/Baseurl';

import format from 'date-fns/format'
import 'react-date-range/dist/styles.css'
import 'react-date-range/dist/theme/default.css'
import { DateRangePicker } from 'react-date-range';
import { useForm } from 'react-hook-form';
import Sidebar from '../components/sidebar/Sidebar';
import MaterialTable from "material-table";
import { ThemeProvider, createTheme } from '@mui/material';


function Cbpsalesreport () {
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
  

  const defaultMaterialTheme = createTheme();
  const [summary, setsummary] = useState("Summary");
  const [value, setValue] = useState("Alldealers");
  const [status, setstatus] = useState("Successful");
  const [zones, setzones] = useState([]);
  const [region, setregion] = useState([]);
  const [city, setcity] = useState([]);
  const [dealers, setdealer] = useState([]);


  let roleid = sessionStorage.getItem('roleid');
  let zonename = sessionStorage.getItem('Zone_Name');
  let regionname = sessionStorage.getItem('regionname');
  let ssaname = sessionStorage.getItem('ssaname');
  let circleName = sessionStorage.getItem('circleName');
  let ZoneId = sessionStorage.getItem('Zone_Id');
  let CircleId = sessionStorage.getItem('circleId');
  let ssaId = sessionStorage.getItem('ssaId');

  console.log('roleid' + roleid);
  console.log('regionname' + regionname);
  console.log('zonename' + zonename);
  console.log('ssaname' + ssaname);
  console.log('ssaname' + ZoneId);
  console.log('circleName' + circleName);
  


useEffect(() =>{

  if (roleid == "1"){
    setshowzonename(true);
    setshowzoneid(false);
    setshowcirclename(false);
    setshowcircleid(true);
    setshowssaid(true);
    setshowssaname(false);
  }
  else if (roleid == "2"){
    setshowzonename(true);
       setshowzoneid(false);
       setshowcirclename(true);
       setshowcircleid(false);
       setshowssaid(true);
       setshowssaname(false);
  }
  else if (roleid == "3"){
    setshowzonename(true);
    setshowssaname(true);
    setshowzoneid(false);
    setshowcirclename(true);
    setshowcircleid(false);
    setshowssaid(false);
  }
  else if (roleid == "6" || roleid == "4" ){
    setshowzonename(false);
    setshowzoneid(true);
       setshowcirclename(false);
       setshowcircleid(true);
       setshowssaid(true);
       setshowssaname(false);
  }
  else {
    
  }

},[roleid])


 useEffect(() => {
    if (roleid == "1"  ){
  fetch(`${baseurlotp}/ctopup/zonebasedcircles?zoneId=${ZoneId}`, {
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

 },[roleid ])

 useEffect(() => {
  fetch(`${baseurlotp}/ctopup/getCategory`, {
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
}, []);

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
    if (roleid == "6" || roleid == "4"  ) {
      fetch(baseurlotp + '/ctopup/zones')
        .then((response) => response.json())
        .then((data) => {
          console.log('zones' + JSON.stringify(data.data));
          setzones(data.data);
        })
        .catch((err) => {
          console.log(err.message);
        });
    }
  
    else if  (roleid == "2")  {
        fetch(baseurlotp + `/ctopup/ssas?circleId=${CircleId}`, {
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
  }, [roleid]);

 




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
    circle_id: "",
    ssa_id: "",
    report_type:"",
    request_type:"",
    status:"",
    mobile_number: "",
    startdate: "",
    enddate: "",
    category:"",

  });
  const [data, setData] = useState([]);


  const [columns, setColumns] = useState([{}]);

  const changeHandler = e => {
    const { name, value } = e.target;
    if (e.target.value == '') {
      setformData({ ...formdata, [name]: value });

    }

    else {

     const zone_id = e.target.value;
setformData({ ...formdata, [e.target.name]: e.target.value }); // Remove the array brackets
console.log('Passing zone_id: ' + zone_id);

fetch(`${baseurlotp}/ctopup/zonebasedcircles?zoneId=${zone_id}`, {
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
    
        fetch(baseurlotp + `/ctopup/ssas?circleId=${circlename}`, {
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
  const submitHandler = async (e) => {

    setLoading(true);


    var bodydata = '';
    if (roleid == "1") {
      var bodydata = {
        zone_id: ZoneId + '', 
        circle_id: formdata.circle_id + '',
        startdate:formdata.startdate,
        enddate:formdata.enddate,
        mobile_number:formdata.mobile_number,
        ssa_id: formdata.ssa_id + '',
        category:formdata.category + '',
        report_type: formdata.report_type,
        request_type: formdata.request_type,
        status:formdata.status,
    

    }
    }
    else if (roleid == "2") {
      var bodydata = {
        zone_id: ZoneId + '', 
        circle_id: CircleId + '',
        startdate:formdata.startdate,
        enddate:formdata.enddate,
        mobile_number:formdata.mobile_number,
        ssa_id: formdata.ssa_id + '',
        category:formdata.category + '',
        report_type: formdata.report_type,
        request_type: formdata.request_type,
        status:formdata.status,
    

    }
    }
    else if (roleid == "3") {
      var bodydata = {
        zone_id: ZoneId + '', 
        circle_id: CircleId + '',
        startdate:formdata.startdate,
        enddate:formdata.enddate,
        mobile_number:formdata.mobile_number,
        ssa_id: ssaId + '',
        category:formdata.category + '',
        report_type: formdata.report_type,
        request_type: formdata.request_type,
        status:formdata.status,
    

    }
  }
    else {
      var bodydata = {
        zone_id: formdata.zone_id + '', 
        circle_id: formdata.circle_id + '',
        startdate:formdata.startdate,
        enddate:formdata.enddate,
        mobile_number:formdata.mobile_number,
        ssa_id: formdata.ssa_id + '',
        category:formdata.category + '',
        report_type: formdata.report_type + '',
        request_type: formdata.request_type + '',
        status:formdata.status + '',
    

    }

    }

    console.log('bodydate' + JSON.stringify(bodydata));
    setLoading(true);
    setLoading(true);
    console.log(bodydata);

    setLoading(false);
    setLoading(true);
    const response = await fetch(baseurlotp + '/ctopup-reports-api/postpaidSalesReports', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(bodydata)

    });

    const logindata = await response.json();

    console.log("reportdata :" + logindata.data)
    if (logindata.status == 200) {
      alert(logindata.message);
    exportToCSV(logindata.data, 'CBP Sales_Reports.csv');  
    window.location.href = 'Cbpsalesreport';  
    }

    if (logindata.status == 500) {

      window.location.href = 'Pagenotfound';
    }
    else if (logindata.status == 404) {
      alert(logindata.message);
      window.location.href = 'Cbpsalesreport';  
    }
    else {
      const logindataa = setData(logindata.data);
      setLoading(false);
    }


    var doc = document.getElementById("myForm").reset();
    var res = logindata.data;
    console.log(res);
    if (res.length === 0) {
      alert('No data Found')
    }
    var hed = data.length && Object.keys(data[0]);
  }

  function displayVisible() {
    // document.getElementById("display-property").style.display = "block";
        // exportToCSV(data, 'report.csv', selectedCircleName , selectedSsaName );
  }
  const options={ exportButton:true, exportFileName: 'CBP_Sales_Report',exportAllData:true }
  const [show, setShow] = useState(true);
 const option={ exportButton:true, exportFileName: 'Landline_Report',exportAllData:true }

const exportToCSV = (data, fileName, selectedCircleName, selectedSsaName = '') => {
  let headers;

  // Define the headers based on the sale type
  switch (formdata.report_type) {
    case "Detailed":
          headers = [
           "TRANSACTION_ID",
            "ZONE_NAME",
            "CIRCLE_NAME",
            "SSA_NAME",
            "DENOMINATION",
            "SRC_MSISDN",
            "DEALER_AFTER_BAL",
            "DEALER_BEFORE_BAL",
            "DEST_MSISDN",
            "TRANSACTION_DATE",
            "CATEGORY_ID" ,
            "ACCOUNT_NO" 
          ];
          break;

          case "Summary":
        headers = [
          "ZONE_NAME",
            "CIRCLE_NAME",
            "SSA_NAME",
            "DENOMINATION",
            "TOTAL_COMMISSION",
            "TOTAL_COUNT",
            "CATEGORY_ID",
            "TOTAL_TDS"
      ];
          break;

      
          

      default:
          console.error("Invalid report type selected");
          return;
  }

  // Create CSV data
  const csvData = [headers.join(',')];

  data.forEach(item => {
    const row = headers.map(header => {
      if (header === "CIRCLE") {
        return selectedCircleName;
      } else if (header === "SSA") {
        return selectedSsaName;
      } else {
        return item[header] !== undefined ? item[header] : '';
      }
    });
    csvData.push(row.join(','));
  });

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
              <div className='col-lg-14 form-box form_box_cust border rounded shadow-sm p-4'>
                <h4 className="rep-name text-center mb-4">CBP SALES REPORT</h4>
                <div class="form-box form_box_cust">
                  <div class="form-section">
                    <form onSubmit={handleSubmit(submitHandler)} id="myForm">
                      <div className='row mb-3'>
                        <div className='col-lg-4'>
                       {showzoneid && (
                           <div class="form-group   ">
                           <label for="Date" className="lable-cus ">Select Zone</label>
                          
          <select 
                           required 
                           className="form-select"
                           name="zone_id" 
                             value={formdata.zone_id}
                              onChange={changeHandler}>
                             <option value=""> -- Select    -- </option>
 
                             {zones.map((zone) => (
   <option key={zone.id} value={zone.zone_id}>
     {zone.zone_name}
   </option>
 ))}
 
 
 
                           </select>
       
                         </div>
                       )}
                       {showzonename && (
                           <div class="form-group   ">
                           <label for="Date" className="lable-cus ">Select Zone</label>
                          
                           <div class="form-group ">
                      
                          <input type="name" class="form-control"
                           value={zonename} onChange={setmssidn}
                            name='zone' placeholder="zone" />
                        </div>
       
                         </div>
                       )}
                        </div>
                        <div className='col-lg-4'>
                        {showcircleid && (
                          <div class="form-group">
                            <label for="Date" className="lable-cus">Select Circle</label>
                           
                            <select className="form-select"
                         required
                          value={formdata.circle_id} 
                       name="circle_id" onChange={changeCity}>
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
                            <label for="Date" className="lable-cus">Select Circle</label>
                           
                            <input type="name" class="form-control"
                           value={circleName} onChange={changeCity}
                           name='circleName' placeholder="Circle" />
                          </div>
                        )}
                        </div>
                        <div className='col-lg-4'>
                      {showssaid &&(
                          <div class="form-group ">
                            <label for="Date" className="lable-cus">Select SSA</label>
                             
        <select class="form-select" value={formdata.ssa_id} name="ssa_id" onChange={setCity}>
                              <option value=""> -- Select    -- </option>
                              {city.map((cityes) => <option  key={cityes.id} value={cityes.ssaId} >{cityes.ssaName}</option>)}
                            </select>
                          </div>
                          )}


                             {showssaname &&(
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
          />
        </div>
                        {/* <input class="form-control" value={`${format(range[0].startDate, "dd/MM/yyyy")} to ${format(range[0].endDate, "dd/MM/yyyy")}`} onClick={() => setOpen(open => !open)} />
                        <div ref={refOne}>
                          {open &&
                            <DateRangePicker
                              onChange={item => setRange([item.selection])}
                              editableDateInputs={true}
                              moveRangeOnFirstSelection={false}
                              ranges={range}
                              months={1}
                              direction="horizontal"
                              className="calendarElement"
                            />
                          }
                        </div> */}
                      </div>
                      <div className='col-lg-4 '>
                        <label htmlFor="Choose Dealer" className="lable-cus">Report Type</label>
                          <select className='form-select' name='report_type' value={formdata.report_type} onChange={setwalletype1} >
                            <option>Choose Report Type</option>
                            <option value="Summary">Summary </option>
                            <option value="Detailed">Detailed</option>
                            
                          </select>
                        </div>
                  
        
                      </div>
  <div className='row mt-3'>
  <div className='col-lg-4 '>
                        <label htmlFor="Choose Dealer" className="lable-cus"> Request Type </label>
                          <select className='form-select' name='request_type' value={formdata.request_type} onChange={Handlerequest} >
                            <option>Choose Request Type</option>
                            <option value="alldealers"> All Dealers </option>
                            <option value="onedealer">One Dealer</option>
                            
                          </select>
                        </div>
                        <div className='col-lg-4 '>
                        <label htmlFor="Choose Dealer" className="lable-cus"> Status </label>
                          <select className='form-select' name='status' value={formdata.status} onChange={setwalletype1} >
                            <option>Choose Search By</option>
                            <option value="SUCCESS"> SUCCESS</option>
                            <option value="PENDING">PENDING</option>
                            <option value="FAILED">FAILED</option>
                            
                          </select>
                        </div>
                        <div className='col-lg-4 '>
                        <label htmlFor="Choose Dealer" className="lable-cus"> Category Type </label>
                        <select 
  required 
  className="form-select"
  name="category" 
  value={formdata.category}
  onChange={changecategory}>
  
  <option value=""> -- Select -- </option>

  {category.map((item) => (
    <option key={item.id} value={item.category_id}>
      {item.categoryShortName}
    </option>
  ))}
</select>
</div>
                        {showmsisdn && (
                         <div className='col-lg-4 mt-2'>
                         <div class="form-group">
                           <label className='lable-cus'>Msisdn</label>
                           <input input id='msisdn' type="text" 
                           class="form-control" value={formdata.mobile_number} 
                           onChange={setmssidn} name='mobile_number' placeholder="Msisdn" />
                         </div>
                       </div>
                      )}
                       
                  
  </div>
                  
                    
               
  
                   
  
                      <center><button type="submit" name='submit' className="btn btn-primary login-bnt mt-3" onClick={displayVisible}>Submit</button></center>
                    </form>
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

export default Cbpsalesreport