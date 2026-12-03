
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


function Stockmanagement() {

  const [showzonename, setshowzonename] = useState(false);
  
  const [showzoneid, setshowzoneid] = useState(false);
  const [showcirclename, setshowcirclename] = useState(false);
  const [showcircleid, setshowcircleid] = useState(false);
  const [showssaid, setshowssaid] = useState(false);
  const [showssaname, setshowssaname] = useState(false);

   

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

 },[roleid])
 


  console.log('baseurl' + baseurlotp);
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
    stock_type: "",
    wallet_type: "",
  
    startdate: "",
    enddate: ""


  });
  const [data, setData] = useState([]);
  const { selecttype, salestype, msisdn, citytype, walletType, category } = formdata;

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
  const [selectedCircleName, setSelectedCircleName] = useState(circleName);
  const [selectedSsaName, setSelectedSsaName] = useState(ssaname);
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
 
  const setwalletype = e => {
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

        ssa_id: formdata.ssa_id + '',
        stock_type: formdata.stock_type + '',
        wallet_type: formdata.wallet_type
    

    }
    }
    else if (roleid == "2") {
      var bodydata = {
        zone_id: ZoneId + '', 
        circle_id: CircleId + '',
        startdate:formdata.startdate,
        enddate:formdata.enddate,
     
        ssa_id: formdata.ssa_id + '',
        stock_type: formdata.stock_type + '',
        wallet_type: formdata.wallet_type
    

    }
    }
    else if (roleid == "3") {
      var bodydata = {
        zone_id: ZoneId + '', 
        circle_id: CircleId + '',
        startdate:formdata.startdate,
        enddate:formdata.enddate,
    
        ssa_id: ssaId + '',
        stock_type: formdata.stock_type + '',
        wallet_type: formdata.wallet_type
    

    }
  }
    else {
      var bodydata = {
        zone_id: formdata.zone_id + '', 
        circle_id: formdata.circle_id + '',
        startdate:formdata.startdate,
        enddate:formdata.enddate,
   
        ssa_id: formdata.ssa_id + '',
        stock_type: formdata.stock_type + '',
        wallet_type: formdata.wallet_type
    

    }

    }

    console.log('bodydate' + JSON.stringify(bodydata));
    setLoading(true);
    setLoading(true);

    if (summary == "Summary" && (bodydata.zonename == "North Zone")) {

      setColumns([

        { field: 'circlename', title: 'Circle Name' },
        { field: 'ssaname', title: 'Ssa Name ' },
        { field: 'description', title: 'Description' },
        { field: 'denomination', title: 'Denomination' },
        { field: 'number_of_sale', title: 'Number Of Sale' },
        { field: 'amt', title: 'Amount' },
        { field: 'status', title: 'Status' },
      ]);
    }

    else if (summary == "Summary" && (bodydata.zonename == "East Zone" || bodydata.zonename == "West Zone")) {

      setColumns([
        { field: 'transaction_type', title: 'Transaction Type' },
        { field: 'circlename', title: 'Circle Name' },
        { field: 'ssaname', title: 'Ssa Name ' },
        { field: 'description', title: 'Description' },
        { field: 'denomination', title: 'Denomination' },
        { field: 'number_of_sale', title: 'Number Of Sale' },
        { field: 'amt', title: 'Amount' },
        { field: 'status', title: 'Status' },
      ]);
    }

    else if (summary == "Summary" && (bodydata.zonename == "South Zone")) {

      setColumns([

        { field: 'circle', title: 'Circle' },
        { field: 'ssa', title: 'Ssa' },
        { field: 'description', title: 'Description' },
        { field: 'status', title: 'Status' },
        { field: 'number_of_sale', title: 'Number Of Sale' },
        { field: 'total_amount', title: 'Total Amount' },
      ]);
    }

    else if (summary == "Detailwise" && (value == "Alldealers" || value == "dealer") && (bodydata.zonename == "North Zone")) {
      setColumns([

        { field: 'dealer_code', title: 'Dealer Code' },
        { field: 'authorised_mobile_number', title: 'Mobile Number' },
        { field: 'timestamp', title: 'Transaction Date' },
        { field: 'description', title: 'DescriptionE' },
        { field: 'denomination', title: 'Denomination' },
        { field: 'number_of_sale', title: 'Number Of Sale' },
        { field: 'amount', title: 'Amount' },
        { field: 'status', title: 'Status' },
      ]);
    }
    else if (summary == "Detailwise" && (value == "Alldealers" || value == "dealer") && (bodydata.zonename == "East Zone" || bodydata.zonename == "West Zone")) {
      setColumns([

        { field: 'transaction_type', title: 'Transaction Type' },
        { field: 'dealer_code', title: 'Dealer Code' },
        { field: 'authorised_mobile_number', title: 'Mobile Number' },
        { field: 'timestamp', title: 'Transaction Date' },
        { field: 'description', title: 'DescriptionE' },
        { field: 'denomination', title: 'Denomination' },
        { field: 'number_of_sale', title: 'Number Of Sale' },
        { field: 'amount', title: 'Amount' },
        { field: 'status', title: 'Status' },
      ]);
    }

    else if (summary == "Detailwise" && (value == "Alldealers" || value == "dealer") && (bodydata.zonename == "South Zone")) {
      setColumns([

        { field: 'timestamp', title: 'Transaction Date' },
        { field: 'transaction_type', title: 'Transaction Type' },
        { field: 'circlename', title: 'Circle' },
        { field: 'ssaname', title: 'Ssa' },
        { field: 'dealertype', title: 'Dealer Type' },
        { field: 'authorised_mobile_number', title: 'Mobile Number' },
        { field: 'number_of_sale', title: 'Number Of Sale' },
        { field: 'amount', title: 'Amount' },
        { field: 'status', title: 'Status' },
      ]);
    }
    else if (summary == "Detailed" && (bodydata.zonename == "North Zone")) {
      setColumns([

        { field: 'zonename', title: 'Zone Name' },
        { field: 'circlename', title: 'Circle Name' },
        { field: 'ssaname', title: 'City Name' },
        { field: 'master_dealer_id', title: 'Master Dealer Id' },
        { field: 'ref_dealer_id', title: 'Reference Dealer Id' },
        { field: 'account_no', title: 'Account Number' },
        { field: 'dealer_code', title: 'Dealer Code' },
        { field: 'dealertype', title: 'Dealer Type' },
        { field: 'mastdlrnum', title: 'Master Dealer Number' },
        { field: 'authorised_mobile_number', title: 'Mobile Number' },
        { field: 'transaction_id', title: 'Transaction Id' },
        { field: 'timestamp', title: 'Transaction Date' },
        { field: 'status', title: 'Status' },
        { field: 'description', title: 'Description' },
        { field: 'amount', title: 'Amount' },
        { field: 'dest_mobile_number', title: 'Destination mobile number' },
        { field: 'master_bal_before', title: 'Master Balance Before' },
        { field: 'master_bal_after', title: 'Master Balance After' },
        { field: 'bal_before', title: 'Bal Before' },
        { field: 'bal_after', title: 'Balance After' },
        { field: 'master_comm_added', title: 'Master Comm Added' },
        { field: 'quantity', title: 'Quantity' },
        { field: 'invoice_no', title: 'Invoice number' },
      ]);
    }
    else if (summary == "Detailed" && (bodydata.zonename == "East Zone" || bodydata.zonename == "West Zone")) {
      setColumns([
        { field: 'transaction_type', title: 'Transaction Type' },
        { field: 'z_fullname', title: 'Zone' },
        { field: 'circle', title: 'Circle ' },
        { field: 'ssa', title: 'Ssa' },
        { field: 'master_dealer_id', title: 'Master Dealer Id' },
        { field: 'ref_dealer_id', title: 'Reference Dealer Id' },
        { field: 'st_acc_no', title: 'Account Number' },
        { field: 'dealer_code', title: 'Dealer Code' },
        { field: 'dealertype', title: 'Dealer Type' },
        { field: 'mastdlrnum', title: 'Master Dealer Number' },
        { field: 'authorised_mobile_number', title: 'Mobile Number' },
        { field: 'transaction_id', title: 'Transaction Id' },
        { field: 'st_trans_date', title: 'Transaction Date' },
        { field: 'status', title: 'Status' },
        { field: 'transtype', title: 'Description' },
        { field: 'amount', title: 'Amount' },
        { field: 'dest_mobile_number', title: 'Destination mobile number' },
        { field: 'master_bal_before', title: 'Master Balance Before' },
        { field: 'master_bal_after', title: 'Master Balance After' },
        { field: 'bal_before', title: 'Bal Before' },
        { field: 'bal_after', title: 'Balance After' },
        { field: 'adjustedamount', title: 'Master Commission Added' },
        { field: 'quantity', title: 'Quantity' },
        { field: 'invoice_no', title: 'Invoice number' },
      ]);
    }

    else if (summary == "Detailed" && (bodydata.zonename == "South Zone")) {
      setColumns([
        { field: 'transaction_type', title: 'Transaction Type' },
        { field: 'z_fullname', title: 'Zone' },
        { field: 'circle', title: 'Circle ' },
        { field: 'ssa', title: 'Ssa' },
        { field: 'master_dealer_id', title: 'Master Dealer Id' },
        { field: 'ref_dealer_id', title: 'Reference Dealer Id' },
        { field: 'st_acc_no', title: 'Account Number' },
        { field: 'dealer_code', title: 'Dealer Code' },
        { field: 'dealertype', title: 'Dealer Type' },
        { field: 'mastdlrnum', title: 'Master Dealer Number' },
        { field: 'authorised_mobile_number', title: 'Mobile Number' },
        { field: 'transaction_id', title: 'Transaction Id' },
        { field: 'st_trans_date', title: 'Transaction Date' },
        { field: 'status', title: 'Status' },
        { field: 'transtype', title: 'Description' },
        { field: 'amount', title: 'Amount' },
        { field: 'dest_mobile_number', title: 'Destination mobile number' },
        { field: 'master_bal_before', title: 'Master Balance Before' },
        { field: 'master_bal_after', title: 'Master Balance After' },
        { field: 'bal_before', title: 'Bal Before' },
        { field: 'bal_after', title: 'Balance After' },
        { field: 'adjustedamount', title: 'Master Commission Added' },
        { field: 'quantity', title: 'Quantity' },
        { field: 'invoice_no', title: 'Invoice number' },
        { field: 'dest_circle', title: 'Destination Circle' },
      ]);
    }

    console.log(bodydata);

    setLoading(false);
    setLoading(true);
    const response = await fetch(baseurlotp + '/ctopup-reports-api/stockmovement', {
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
    
      exportToCSV(logindata.data, 'Sim Management Reports.csv' , selectedCircleName ,selectedSsaName);
       window.location.href = 'Stockmanagement';
    }

    if (logindata.status == 500) {

      window.location.href = 'Pagenotfound';
    }
    else if (logindata.status == 404) {
      alert(logindata.message);
      window.location.href = 'Stockmanagement';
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
    const handle1 = () => {
    window.location.reload("");
  }
  const options={ exportButton:true, exportFileName: 'CBP_Sales_Report',exportAllData:true }
  const [show, setShow] = useState(true);
 const option={ exportButton:true, exportFileName: 'Landline_Report',exportAllData:true }
 const exportToCSV = (data, fileName, selectedCircleName, selectedSSA = '') => {
  let headers;
  // Define the headers based on the sale type
  switch (formdata.stock_type) {
      case "STOCK_MOVEMENT_CANCEL":
          headers = [
              "CIRCLE_NAME", "SSA_NAME",  
               "TRANSACTION_ID",
              "AMOUNT",
              "WALLET_TYPE",
              "DEST_MSISDN",
              "DATE_TIME",
              "SRC_MSISDN",
              "DEST_BALANCE_AFTER",
              "DEST_BALANCE_BEFORE",
              "SRC_BALANCE_AFTER",
              "SRC_BALANCE_BEFORE",
              "TRANSACTION_TYPE"
 
          ];
          break;

      case "STOCK_MOVEMENT":
          headers = [
            "CIRCLE_NAME", "SSA_NAME",
            "TRANSACTION_ID",
            "AMOUNT",
            "WALLET_TYPE",
            "DEST_MSISDN",
            "DATE_TIME",
            "SRC_MSISDN",
            "DEST_BALANCE_AFTER",
            "DEST_BALANCE_BEFORE",
            "SRC_BALANCE_AFTER",
            "SRC_BALANCE_BEFORE",
              "TRANSACTION_TYPE"
          ];
          break;

    
      default:
          console.error("Invalid stock type selected");
          return;
  }

  // Create CSV data
  const csvData = [headers.join(',')];

  data.forEach(item => {
    const row = headers.map(header => {
      if (header === "CIRCLE") {
        return selectedCircleName;
      } else if (header === "SSA") {
        return selectedSSA;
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
        <div className={show ? '' : null} style={{marginTop:"110px",marginLeft:"240px"}}>
  
          <div className='slide-toggle' onClick={() => setShow(!show)}>
  
            <Sidebar />
            <div className="row d-flex justify-content-center">
              <div className='col-lg-12 form-box form_box_cust border rounded shadow-sm p-4'>
                <h4 className="rep-name text-center mb-4">STOCK MANAGEMENT REPORT</h4>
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
                        <label htmlFor="Choose Dealer" className="lable-cus">Stock Type</label>
                          <select className='form-select' name='stock_type'
                          required
                          value={formdata.stock_type} onChange={setwalletype1} >
                            <option>Choose Stock Type</option>
                            <option value="STOCK_MOVEMENT">Stock Moment</option>
                            <option value="STOCK_MOVEMENT_CANCEL">Stock Moment Cancel</option>
                            
                          </select>
                        </div>
                  
        
                      </div>
  <div className='row mt-3'>
  <div className='col-lg-4 '>
                        <label htmlFor="Choose Dealer" className="lable-cus">Wallet Type</label>
                          <select className='form-select' name='wallet_type'
                          required value={formdata.wallet_type} onChange={setwalletype1} >
                            <option>Choose Wallet Type</option>
                            <option value="CTOPUP">Ctopup </option>
                            <option value="CBP">Cbp</option>
                            
                          </select>
                        </div>
  </div>
                  
                    
               
  
                   
  
                        <div className='row m-1 '>
                      <div className='col  mt-3' style={{ marginLeft: "-15px" }}>
                        <button
                          className=' border-0 rounded px-2 py-1 text-white m-1 '
                  style={{ backgroundColor: "#fc692a",fontSize:"0.9rem" }}
                          type="submit"
                         
                        >
                          Submit
                        </button>
                        <button
                          className='border-0 rounded px-2 py-1 text-white m-1 '
                          style={{ fontSize: '0.9rem', marginLeft: "-20px",backgroundColor: "#fc692a" }}
                          type="button"
                      onClick={handle1}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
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

export default Stockmanagement