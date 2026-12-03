import React, { useEffect, useRef, useState } from 'react';
import '../App.css'
import { baseurlotp } from '../components/Baseurl';
import format from 'date-fns/format'
import 'react-date-range/dist/styles.css'
import 'react-date-range/dist/theme/default.css'
import { DateRangePicker } from 'react-date-range';
import { useForm } from 'react-hook-form';
import Sidebar from '../components/sidebar/Sidebar';
import MaterialTable from "material-table";
import { ThemeProvider, createTheme } from '@mui/material';



function PaymentReceivedReport() {
  const defaultMaterialTheme = createTheme();
  const [totalamount, settotalamount] = useState('');
  const [totalvalueadded, settotalvalueadded] = useState('');
  const [totalservicetax, settotalservicetax] = useState('');
  const [totalcommission, settotalcommission] = useState('');
  const [totaltds, settotaltds] = useState('');
  const [totalsurcharge, settotalsurcharge] = useState('');
  const [ces, setces] = useState('');
  const [zones, setzones] = useState([]);
  const [region, setregion] = useState([]);
  const [city, setcity] = useState([]);

  let roleid = sessionStorage.getItem('roleid');
  let zonename = sessionStorage.getItem('zonename');
  let regionname = sessionStorage.getItem('regionname');
  let ssaname = sessionStorage.getItem('ssaname');




  console.log('roleid: ' + roleid);
  console.log('zonename: ' + zonename);
  console.log('regionname: ' + regionname);
  console.log('ssaname: ' + ssaname);
  console.log('baseurlotp: ' + baseurlotp);

  useEffect(() => {
    if (roleid == "1") {
      fetch(baseurlotp + '/getZoneAPI?zoneId=0')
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
      fetch(baseurlotp + '/getCircleAPI?zoneId=' + zonename + '')
        .then((response) => response.json())
        .then((data) => {
          console.log('zones' + JSON.stringify(data.data));
          setregion(data.data);
        })
        .catch((err) => {
          console.log(err.message);
        });
    }
    else if (roleid == "3") {
      fetch(baseurlotp + '/getSSAAPI?zoneId=' + zonename + '' + '&circleID=' + regionname + '')
        .then((response) => response.json())
        .then((data) => {
          console.log('zones' + JSON.stringify(data.data));
          setcity(data.data);
        })
        .catch((err) => {
          console.log(err.message);
        });
    }

    else {
      console.log('zones' + JSON.stringify(data.data));

    }
  }, []);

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

  const [msisdnshow, setMsisdnshow] = useState(false);

  const [formdata, setformData] = useState({

    msisdn: '',
    selecttype: '',
    salestype: '',
    citytype: '',    
    walletType: '',
  });
  const [data, setData] = useState([]);
  const { selecttype, salestype, msisdn, citytype, walletType } = formdata;

  const [columns, setColumns] = useState([{}]);

  const changeHandler = e => {
    if (e.target.value == '') {
      setformData({ ...formdata, [e.target.name]: [e.target.value] })

    }

    else {

      const zonename = e.target.value
      setformData({ ...formdata, [e.target.name]: [e.target.value] })
      console.log('Passing zonename' + zonename)
      fetch(baseurlotp + '/getCircleAPI?zoneId=' + zonename, {
        method: 'GET', // or 'PUT'
        headers: {
          'Content-Type': 'application/json',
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
  const changeCity = e => {
    if (e.target.value == '') {
      setformData({ ...formdata, [e.target.name]: [e.target.value] })

    } else {
      const circlename = e.target.value
      const zonename = formdata.salestype;
      console.log('Passing city zonename' + zonename)

      setformData({ ...formdata, [e.target.name]: [e.target.value] })
      console.log('Passing zonename' + zonename)
      if (roleid == "1") {
        fetch(baseurlotp + '/getSSAAPI?zoneId=' + zonename + '&circleID=' + circlename, {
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
      } else if (roleid == "2") {
        fetch(baseurlotp + '/getSSAAPI?zoneId=' + sessionStorage.getItem('zonename') + '&circleID=' + circlename, {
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

      } else {
        fetch(baseurlotp + '/getSSAAPI?zoneId=' + sessionStorage.getItem('zonename') + '&circleID=' + circlename, {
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
  }
  const setCity = e => {
    const city = e.target.value

    setformData({ ...formdata, [e.target.name]: [e.target.value] })

  }

  const setmssidn = e => {
    window.location.reload(false);    
    setformData({ ...formdata, [e.target.name]: [e.target.value] })

  }

  const setwalletype = e => {
    setformData({ ...formdata, [e.target.name]: [e.target.value] })

  }

  const {
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onChange',
  })
  const [loading, setLoading] = useState(false);



  const submitHandler = async (e) => {

    setLoading(true);

    console.log("zoneId=======" + salestype.toString());



    var bodydata = '';
    if (roleid == "1") {
      var bodydata = { "zonename": formdata.salestype + '', "circlename": formdata.selecttype + '', "startDate": format(new Date(range[0].startDate), 'yyyy-MM-dd') + '', "endDate": format(new Date(range[0].endDate), 'yyyy-MM-dd') + '', "authorized_mobileNumber": formdata.msisdn + '', "cityname": formdata.citytype + '', "walletType": formdata.walletType + '' }
    }
    else if (roleid == "2") {
      var bodydata = { "zonename": zonename + '', "circlename": formdata.selecttype + '', "startDate": format(new Date(range[0].startDate), 'yyyy-MM-dd') + '', "endDate": format(new Date(range[0].endDate), 'yyyy-MM-dd') + '', "authorized_mobileNumber": formdata.msisdn + '', "cityname": formdata.citytype + '', "walletType": formdata.walletType + '' }

    }
    else if (roleid == "3") {
      var bodydata = { "zonename": zonename + '', "circlename": regionname + '', "startDate": format(new Date(range[0].startDate), 'yyyy-MM-dd') + '', "endDate": format(new Date(range[0].endDate), 'yyyy-MM-dd') + '', "authorized_mobileNumber": formdata.msisdn + '', "cityname": formdata.citytype + '', "walletType": formdata.walletType + '' }

    }
    else {
      var bodydata = { "zonename": zonename + '', "circlename": regionname + '', "startDate": format(new Date(range[0].startDate), 'yyyy-MM-dd') + '', "endDate": format(new Date(range[0].endDate), 'yyyy-MM-dd') + '', "authorized_mobileNumber": formdata.msisdn + '', "cityname": ssaname + '', "walletType": formdata.walletType + '' }

    }

    console.log('bodydate' + JSON.stringify(bodydata));

    setLoading(true);
    setLoading(true);


    setColumns([


      { field: 'trans_date', title: 'Date' },
      { field: 'cityname', title: 'SSA Name' },
      { field: 'dealer_code', title: 'Franchise Code' },
      { field: 'authorised_mobile_number', title: 'MSISDN' },
      { field: 'full_amount', title: 'Amount Recd In Rs. ID' },
      { field: 'receipt_no', title: ' Receipt No' },
      { field: 'payment_mode', title: 'Payment Mode' },
      { field: 'chec_kdd_num', title: 'DD/Cheque No' },
      { field: 'amount', title: 'Value Added In Rs.' },
      { field: 'service_tax', title: 'Service Tax In Rs' },
      { field: 'dlr_commission', title: 'Discount In Rs.' },
      { field: 'tds', title: 'TDS In Rs.' },
      { field: 'sur_charge', title: 'Surcharge In Rs.' },
      { field: 'ses', title: 'CESS In Rs.' },
      { field: 'face_value', title: 'Face Value In Rs.' },

    ]);

    console.log(bodydata);
    setLoading(false);
    setLoading(true);
    const response = await fetch(baseurlotp + '/getPaymentReceived', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(bodydata)

    });

    const logindata = await response.json();

    console.log('reportdata' + logindata.data)
    console.log('reportdatalist:::' + JSON.stringify(logindata.data[0].listdat))
    if (logindata.status === 500) {
      window.location.href = 'Pagenotfound';
    }
    else if (logindata.status === 404) {
      alert(logindata.data);
      window.location.href = 'PaymentReceivedReport';
    }
    else {

      const logindataa = setData((logindata.data[0].listdat));
      settotalamount(logindata.data[0].total_amount)
      settotalvalueadded(logindata.data[0].total_value_added)
      settotalservicetax(logindata.data[0].total_service_tax)
      settotalcommission(logindata.data[0].total_commission)
      settotaltds(logindata.data[0].total_tds)
      settotalsurcharge(logindata.data[0].total_surcharge)
      setces(logindata.data[0].ces)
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
    document.getElementById("display-property").style.display = "block";
  }
  function displaySub() {
    document.getElementById("display-subvalue").style.display = "block";
  }
  const options={ exportButton:true, exportFileName: 'Payment_Received_Report',exportAllData:true }
  const [show, setShow] = useState(true);


    return (
      <div className={show ? '' : null}  style={{marginTop:"110px",marginLeft:"240px"}}>
        <div className='slide-toggle' onClick={() => setShow(!show)}>
          <Sidebar />
          <div className="row d-flex justify-content-center">
            <div className='col-lg-12 form-box form_box_cust border rounded shadow-sm p-4'>
              <h4 className="rep-name text-center mb-4">PAYMENT RECEIVED REPORT</h4>
              <div class="form-box form_box_cust">

                <div class="form-section">

                  <form onSubmit={handleSubmit(submitHandler)} id="myForm">
                    <div className='row'>
                      <div className='col-lg-4'>
                        <div class="form-group ">
                          <label for="Date" className="lable-cus ">Select Zone</label>
                          <select name="salestype" required class="form-select" value={salestype} onChange={changeHandler}>
                            <option value=""> -- Select    -- </option>

                            {zones.map((zone) => <option value={zone.z_fullName}>{zone.z_fullName}</option>)}


                          </select>
                        </div>
                      </div>
                      <div className='col-lg-4'>
                        <div class="form-group">
                          <label for="Date" className="lable-cus">Select Circle</label>
                          <select class="form-select" value={selecttype} name="selecttype" onChange={changeCity}>
                            <option value=""> -- Select    -- </option>
                            {region.map((regiondata) => <option value={regiondata.r_fullname}>{regiondata.r_fullname}</option>)}                            
                          </select>
                        </div>
                      </div>
                      <div className='col-lg-4'>
                        <div class="form-group">
                          <label for="Date" className="lable-cus">Select SSA</label>
                          <select class="form-select" value={citytype} name="citytype" onChange={setCity}>
                            <option value=""> -- Select    -- </option>
                            {city.map((cityes) => <option value={cityes.c_fullname}>{cityes.c_fullname}</option>)}
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className='row'>
                      <div className='col-lg-4'>
                        <div class="form-group ">
                          <label for="Date" className="lable-cus">Wallet Type</label>
                          <select class="form-select" required value={walletType} name="walletType" onChange={setwalletype}>
                            <option value="">--Select--</option>
                            <option value="3">CBP</option>
                            <option value="1">CTOPUP</option>
                          </select>
                        </div>
                      </div>

                      <div className='col-lg-4 mb-4'>
                        <div class="form-group">
                          <label for="Date" className="lable-cus">Date</label>
                          <input class="form-control" value={`${format(range[0].startDate, "dd/MM/yyyy")} to ${format(range[0].endDate, "dd/MM/yyyy")}`} onClick={() => setOpen(open => !open)} required />
                          <div ref={refOne}>
                           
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

                    <center><button type="submit" name='submit' className="btn btn-primary login-bnt" onClick={() => { displayVisible(); displaySub() }} >Submit</button></center>
                  </form>
                </div>
              </div>


            </div>


       

          </div>


        </div>

      </div>


    )
  }
 







export default PaymentReceivedReport;